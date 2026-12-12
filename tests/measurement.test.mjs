import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import ts from 'typescript';
import vm from 'node:vm';
const src = ts.transpileModule(readFileSync(new URL('../lib/measurement.ts',import.meta.url),'utf8'), {
  compilerOptions: {target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},
}).outputText;
function mount() {
  const api = {}, data = new Map();
  const storage = {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const location = new URL('https://headcanongenerator.run/es?character=PrivateName');
  const window = {localStorage: storage, location, dataLayer:[]};
  const document = {referrer:'https://example.org/foo?email=PrivateName',documentElement:{lang:'es'}};
  vm.runInNewContext(src,{exports:api,location,window,document,localStorage:storage,sessionStorage:storage,URL});
  return {api,location,commands:window.dataLayer, events:window.dataLayer,allow:v=>storage.setItem('headcanon-analytics-consent-v2',v)};
}
const orderId='121301b7-b5aa-48fa-8fd6-8b87770a3869';
const transactionId='d130896d-8a9b-40a3-8ea1-f7760ed2813b';
const proof={orderId,transactionId,amountCents:990,credits:100,currency:'USD'};
test('analytics honors consent and excludes input, referrer query and private shares',()=>{
  const {api,location,events,allow}=mount();
  api.measure('generator_view');allow('declined');api.measure('png_export');
  allow('accepted');api.measure('free_generate_success');
  location.pathname='/share/private';api.measure('ai_generate_success');
  assert.deepEqual(events.map(x=>x[0]),['js','config','event']);
  assert.equal(events[2][1],'free_generate_success');
  assert.equal(events[2][2].page_location,'https://headcanongenerator.run/es');
  assert.ok(!JSON.stringify(events).includes('PrivateName'));
});
test('balance, return query and mismatched proof never report revenue; grant and purchase each fire once',()=>{
  const {api,events,allow}=mount();allow('accepted');
  assert.equal(api.confirmCheckout(proof),false);
  api.rememberCheckout(orderId);
  for(const x of [undefined,{balance:100},{...proof,orderId:transactionId},{...proof,credits:5},{...proof,currency:'EUR'}])assert.equal(api.confirmCheckout(x),false);
  assert.equal(events.length,0);
  assert.equal(api.confirmCheckout(proof),true);
  api.confirmCheckout(proof);api.rememberCheckout(orderId);api.confirmCheckout(proof);
  assert.deepEqual(events.filter(x=>x[0]==='event').map(x=>x[1]),['purchase','credits_granted']);
  assert.equal(events[2][2].value,9.9);
  assert.equal(events[2][2].transaction_id,transactionId);
});
test('both checkout and return require consent',()=>{
  for(const granted of [true,false]){
    const {api,events,allow}=mount();
    allow(granted?'accepted':'declined');api.rememberCheckout(orderId);
    allow(granted?'declined':'accepted');api.confirmCheckout(proof);
    assert.equal(events.length,0);
  }
});

test('first visible generator is configured before its event even when the tag loads late',()=>{
  const {api,commands,allow}=mount();
  assert.equal(api.initializeMeasurement(),false);
  assert.equal(commands.length,0);
  allow('accepted');
  api.measure('generator_view');
  api.initializeMeasurement();
  api.measure('free_generate_success');
  assert.deepEqual(commands.map(c=>c[0]),['js','config','event','event']);
  assert.equal(commands[1][1],'G-L1SQ5EQQ4Q');
  assert.equal(commands[2][1],'generator_view');
  assert.equal(commands[3][1],'free_generate_success');
  assert.equal(commands[1][2].page_location,'https://headcanongenerator.run/es');
  assert.ok(!JSON.stringify(commands).includes('PrivateName'));
});
