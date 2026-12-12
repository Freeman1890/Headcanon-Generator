import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { confirmedPack } from '../src/server/pack-receipt';

test('only a confirmed, unrefunded purchase with the current account and grant can produce a browser receipt', () => {
  const db = new DatabaseSync(':memory:');
  const id = '0cc4d193-7642-443c-9dfc-3679e0b40e03';
  assert.equal(confirmedPack(db, 'u', id), undefined);
  db.exec(`
    CREATE TABLE revenue_events(id, user_id, order_id, kind, product, amount_cents, currency, payment_key, refunded, ga_status);
    CREATE TABLE orders(id, user_id, product, mode, status);
    CREATE TABLE billing_payments(id, user_id, grant_id, state);
    CREATE TABLE grants(id, user_id, amount);
    INSERT INTO revenue_events VALUES ('receipt', 'u', '${id}', 'purchase', 'pack', 990, 'USD', 'p', 0, 'not_eligible');
    INSERT INTO orders VALUES ('${id}','u','pack','live','paid');
    INSERT INTO billing_payments VALUES ('p','u','g','succeeded');`);
  assert.equal(confirmedPack(db,'u',id),undefined);
  db.exec("INSERT INTO grants VALUES ('g','u',100)");
  assert.deepEqual(confirmedPack(db,'u',id),{orderId:id,transactionId:'receipt',amountCents:990,currency:'USD',credits:100});
  assert.equal(confirmedPack(db,'other',id),undefined);
  assert.equal(confirmedPack(db,'u','invalid'),undefined);
  for (const q of ["orders SET mode='preview'", "orders SET status='pending'", "revenue_events SET refunded=1",
    "billing_payments SET state='failed'", "grants SET user_id='other'", "grants SET amount=99",
    "revenue_events SET ga_status='queued'", "revenue_events SET ga_status='sent'"]) {
    db.exec('BEGIN; UPDATE '+q);
    assert.equal(confirmedPack(db,'u',id),undefined,q);
    db.exec('ROLLBACK');
  }
  db.close();
});
