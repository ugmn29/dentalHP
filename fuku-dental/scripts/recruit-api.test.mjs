import { test, afterEach } from 'node:test';
import { strict as assert } from 'node:assert';
import { onRequest } from '../../functions/api/recruit.js';

const env = { RECRUIT_WEB_APP:'https://script.google.com/macros/s/test/exec' };
const sample = { id:crypto.randomUUID(), job:'dh', intent:'apply', name:'テスト', email:'test@example.invalid', message:'見学', consent:true, website:'' };
const original = globalThis.fetch;
afterEach(()=>{ globalThis.fetch=original; });
function post(data=sample, origin='https://fshika.com', host='https://fshika.com', config=env) {
  const request = new Request(host+'/api/recruit', {method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(data)});
  return onRequest({request,env:config});
}

test('reject invalid data, foreign sites and preview before contacting the recipient', async () => {
  let calls = 0;
  globalThis.fetch = async () => {calls++; throw Error();};
  for (const change of [{job:'other'},{id:'bad'},{intent:'other'},{consent:false},{name:' '},{name:'a\nB'},
    {website:'spam'},{message:'a'.repeat(801)},{email:'a@a.co,b@b.co'},{email:'a@a.co\nBcc: example'},{extra:'a'.repeat(9000)}]) {
    assert.equal((await post({...sample,...change})).status,400);
  }
  assert.equal((await post(sample,'https://example.invalid')).status,403);
  assert.equal((await post(sample,'https://example.invalid','https://example.invalid')).status,403);
  assert.equal((await post(sample,undefined,undefined,{})).status,503);
  assert.equal(calls,0);
});

test('an upstream error, unexpected redirect, quota or mismatched ID cannot count as a receipt', async () => {
  for (const response of [new Response('bad'), Response.json({accepted:true,id:'bad'}),
    Response.redirect('https://example.invalid'),Response.json({busy:true}), Response.json({accepted:false})]) {
    globalThis.fetch = async () => response;
    assert.equal((await (await post()).json()).accepted,false);
  }
  globalThis.fetch=async()=>{throw Error();};
  assert.equal((await post()).status,503);
});

test('only an acknowledged receipt is returned, with neither applicant data nor the address', async () => {
  const calls = [];
  globalThis.fetch=async(url,options)=>{
    calls.push([url,options]);
    if (calls.length===1) return Response.redirect('https://script.googleusercontent.com/macros/echo?test');
    return Response.json({id:sample.id,accepted:true});
  };
  const r=await post({...sample,to:'other@example.invalid'});
  assert.deepEqual(await r.json(),{accepted:true,id:sample.id,job:'dh',intent:'apply'});
  assert.equal(r.headers.get('cache-control'),'no-store');
  assert.equal(calls[0][0],env.RECRUIT_WEB_APP);
  assert.equal(calls[0][1].body.includes('other@example.invalid'),false);
  assert.equal(calls[1][1].body,undefined);
});
