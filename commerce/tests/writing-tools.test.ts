import test from 'node:test';
import assert from 'node:assert/strict';
import { WRITING_TOOLS } from '../../lib/writing-tools';
import { QUESTIONS, QUESTION_OTHER_CATEGORIES, QUESTION_PRESETS, TROPES, drawItems, restoreWorksheet, worksheetText } from '../../lib/writing-collections';
import { callKie, generationPrompt, normalizeInput } from '../src/server/text-generation';

test('six distinct writing pages have complete original copy and valid related routes', () => {
  assert.equal(WRITING_TOOLS.length, 6);
  assert.equal(new Set(WRITING_TOOLS.map(tool => tool.path)).size, 6);
  const ids: Set<string> = new Set(WRITING_TOOLS.map(tool => tool.id));
  for (const tool of WRITING_TOOLS) {
    assert.ok(tool.description.length >= 120);
    assert.equal(tool.faqs.length, 3);
    assert.equal(tool.sections.length, 3);
    assert.ok(tool.related.every(id => ids.has(id) && id !== tool.id));
    assert.ok(tool.sections.map(section => section.body).join(' ').split(/\s+/).length >= 150);
    assert.ok(!/[\u2013\u2014]/.test(JSON.stringify(tool)));
  }
});

test('free banks have unique original items and ten items per category', () => {
  const questionCategories = [...QUESTION_PRESETS, ...QUESTION_OTHER_CATEGORIES].map(([category]) => category);
  assert.equal(QUESTIONS.length, 60);
  assert.deepEqual(new Set(QUESTIONS.map(item => item.category)), new Set(questionCategories));
  assert.equal(TROPES.length, 30);
  for (const bank of [QUESTIONS, TROPES]) {
    assert.equal(new Set(bank.map(item => item.text)).size, bank.length);
    for (const category of new Set(bank.map(item => item.category))) {
      const items = bank.filter(item => item.category === category);
      assert.equal(items.length, 10);
      const first = drawItems(items, 5, [], () => 0.5);
      const next = drawItems(items, 5, first.map(item => item.id), () => 0.25);
      assert.equal(new Set(first.map(item => item.id)).size, 5);
      assert.equal(new Set([...first, ...next].map(item => item.id)).size, 10);
    }
  }
  assert.deepEqual(drawItems([], 5), []);
});

test('worksheet restoration bounds untrusted values and exports actual notes', () => {
  const sheet = restoreWorksheet({ name: 'Mira', anchor: 4, detail: 'x'.repeat(900), scene: '<script>no execution</script>', other: 'not exported' });
  assert.equal(sheet.name, 'Mira'); assert.equal(sheet.anchor, ''); assert.equal(sheet.detail.length, 800);
  assert.equal(Object.keys(sheet).length, 6);
  assert.match(worksheetText(sheet, false), /What the source shows/);
  assert.match(worksheetText(sheet, true), /What they want/);
  assert.match(worksheetText(sheet, true), /Mira/);
  assert.ok(!worksheetText(sheet, true).includes('not exported'));
});

test('AI tools have distinct prompts and keep existing default request hashes intact', () => {
  const original = normalizeInput({ characterName: 'Mira' });
  assert.deepEqual(normalizeInput({ characterName: 'Mira', kind: 'headcanon' }), original);
  const pair = { characterName: 'Mira', secondCharacter: 'Jo', mode: 'relationship' };
  assert.match(generationPrompt(normalizeInput({ ...pair, kind: 'scenario' })), /location, a disruption, and an unresolved choice/);
  assert.match(generationPrompt(normalizeInput({ ...pair, kind: 'dialogue' })), /ORIGINAL fictional dialogue snippets/);
  assert.match(generationPrompt(normalizeInput({ ...pair, kind: 'plot' })), /goal, an obstacle, a turning point, and a possible ending/);
  for (const bad of [{ ...pair, kind: 'unsupported' }, { ...pair, kind: ['plot'] }, { characterName: 'Mira', kind: 'dialogue' }, { characterName: 'Mira', mode: ['oc'] }]) assert.throws(() => normalizeInput(bad));
});

test('a pre-output 503 retries once with the same input; billed or partial output never retries', async () => {
  const originalFetch = globalThis.fetch;
  const previousKey = process.env.KIE_API_KEY;
  process.env.KIE_API_KEY = 'synthetic-retry-test-key';
  const input = normalizeInput({ characterName: 'Mara', kind: 'plot' });
  const ideas = Array.from({ length: 5 }, (_, index) => `Mara returns parcel ${index + 1} before the rain. Jo helps her find the right address.`);
  const bodies: string[] = [];
  try {
    globalThis.fetch = async (_url, init) => {
      bodies.push(String(init?.body));
      return bodies.length === 1 ? Response.json({ code: 503, msg: 'Service Unavailable' }) : Response.json({ choices: [{ message: { content: JSON.stringify({ headcanons: ideas }) }, finish_reason: 'stop' }], credits_consumed: 0.1 });
    };
    assert.deepEqual((await callKie(input)).headcanons, ideas);
    assert.equal(bodies.length, 2); assert.equal(bodies[0], bodies[1]);
    for (const data of [
      { code: 503, msg: 'Busy', credits_consumed: 0.1 },
      { code: 503, msg: 'Busy', usage: { completion_tokens: 10 } },
    ]) {
      let calls = 0;
      globalThis.fetch = async () => { calls++; return Response.json(data); };
      await assert.rejects(callKie(input)); assert.equal(calls, 1);
    }
    let calls = 0;
    globalThis.fetch = async () => {
      calls++;
      return new Response('data: {"choices":[{"delta":{"content":"partial"}}]}\n\ndata: {"code":503,"msg":"Busy"}\n\n', { headers: { 'Content-Type': 'text/event-stream' } });
    };
    await assert.rejects(callKie(input)); assert.equal(calls, 1);
    calls = 0;
    globalThis.fetch = async () => { calls++; return Response.json({ code: 503, msg: 'Busy' }); };
    await assert.rejects(callKie(input), /temporarily busy/); assert.equal(calls, 2);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousKey === undefined) Reflect.deleteProperty(process.env, 'KIE_API_KEY'); else process.env.KIE_API_KEY = previousKey;
  }
});

test('the configured DeepSeek model uses its documented protocol and bounded JSON output', async () => {
  const originalFetch = globalThis.fetch;
  const previousKey = process.env.KIE_API_KEY;
  const previousModel = process.env.KIE_MODEL;
  process.env.KIE_API_KEY = 'synthetic-deepseek-test-key';
  process.env.KIE_MODEL = 'deepseek-v4-1-flash';
  const ideas = Array.from({ length: 5 }, (_, index) => `Mara returns parcel ${index + 1} before the rain. Jo helps her find the right address.`);
  try {
    globalThis.fetch = async (url, init) => {
      assert.equal(url, 'https://api.kie.ai/openai/v1/responses');
      const body = JSON.parse(String(init?.body));
      assert.equal(body.model, 'deepseek-v4-1-flash'); assert.equal(body.text.format.schema.properties.headcanons.items.maxLength, 800);
      assert.equal(body.stream, false); assert.equal(body.reasoning.effort, 'none');
      assert.equal(typeof body.input, 'string'); assert.equal(body.max_output_tokens, undefined);
      return Response.json({ output: [{ type: 'reasoning', summary: [{ type: 'summary_text', text: 'not user output' }] }, { type: 'message', content: [{ type: 'output_text', text: JSON.stringify({ headcanons: ideas }) }] }], status: 'completed', usage: { input_tokens: 250, output_tokens: 450 }, credits_consumed: 0.02 });
    };
    const result = await callKie(normalizeInput({ characterName: 'Mara' }));
    assert.deepEqual(result.headcanons, ideas); assert.equal(result.inputTokens, 250); assert.equal(result.outputTokens, 450);
    assert.equal(result.providerCredits, 0.02);
    process.env.KIE_MODEL = 'not-allowed';
    await assert.rejects(callKie(normalizeInput({ characterName: 'Mara' })), /configured model/);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousKey === undefined) Reflect.deleteProperty(process.env, 'KIE_API_KEY'); else process.env.KIE_API_KEY = previousKey;
    if (previousModel === undefined) Reflect.deleteProperty(process.env, 'KIE_MODEL'); else process.env.KIE_MODEL = previousModel;
  }
});
