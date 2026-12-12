import type { DatabaseSync } from './db-types';

// Look up only the order opened in this tab, scoped to the authenticated account.
// Old accounts may not have billing tables until their first checkout.
export function confirmedPack(db: DatabaseSync, userId: string, orderId: string | null) {
  if (!orderId || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(orderId)) return;
  if (!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='revenue_events'").get()) return;
  const row = db.prepare(`SELECT r.id AS transaction_id, r.amount_cents, r.currency, g.amount AS credits
    FROM revenue_events r
    JOIN orders o ON o.id=r.order_id AND o.user_id=r.user_id
    JOIN billing_payments p ON p.id=r.payment_key AND p.user_id=r.user_id
    JOIN grants g ON g.id=p.grant_id AND g.user_id=r.user_id
    WHERE r.user_id=? AND r.order_id=? AND r.kind='purchase' AND r.refunded=0
      AND r.product='pack' AND p.state='succeeded' AND o.mode='live' AND o.status='paid'
      AND o.product='pack' AND r.currency='USD' AND r.amount_cents=990 AND g.amount=100
      AND r.ga_status='not_eligible'
    LIMIT 1`).get(userId, orderId);
  if (!row) return;
  // A server-side GA delivery, queued or sent, must not also be emitted in the browser.
  return { orderId, transactionId: String(row.transaction_id), amountCents: Number(row.amount_cents),
    currency: String(row.currency), credits: Number(row.credits) };
}
