import { test } from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../app/api/contact/route.js';

test('contact validates, limits abuse, and sends only to Dekan', async () => {
  const originalFetch = global.fetch;
  const previousKey = process.env.SENDGRID_API_KEY;
  const previousSender = process.env.SENDGRID_FROM_EMAIL;
  process.env.SENDGRID_API_KEY = 'test-key';
  process.env.SENDGRID_FROM_EMAIL = 'sender@example.org';
  let calls = [];
  global.fetch = async (url, options) => { calls.push(JSON.parse(options.body)); return new Response(null, {status:202}); };
  const valid = {name:'Visitor', email:'visitor@example.org', message:'A local project', website:''};
  const request = (body, ip='one', origin='http://localhost:4178') => new Request('http://localhost:4178/api/contact', {method:'POST', headers:{'content-type':'application/json', origin, 'x-forwarded-for':ip}, body:JSON.stringify(body)});
  try {
    assert.equal((await POST(request(valid, 'one', 'https://other.example'))).status,403);
    assert.equal((await POST(request({...valid,email:'invalid'}))).status,400);
    assert.equal((await POST(request({...valid,message:'x'.repeat(25000)}))).status,413);
    assert.equal((await POST(request({...valid,website:'bot'}))).status,200);
    assert.equal(calls.length,0);
    assert.equal((await POST(request({...valid,to:'other@example.org'}))).status,200);
    assert.deepEqual(calls[0].personalizations,[{to:[{email:'dekan@raidguild.org'}]}]);
    assert.equal(calls[0].reply_to.email,valid.email);
    for(let i=0;i<4;i++) assert.equal((await POST(request(valid))).status,200);
    assert.equal((await POST(request(valid))).status,429);
    global.fetch = async () => new Response(null,{status:500});
    assert.equal((await POST(request(valid,'two'))).status,502);
    delete process.env.SENDGRID_API_KEY;
    assert.equal((await POST(request(valid,'three'))).status,503);
  } finally {
    global.fetch = originalFetch;
    if (previousKey === undefined) delete process.env.SENDGRID_API_KEY; else process.env.SENDGRID_API_KEY = previousKey;
    if (previousSender === undefined) delete process.env.SENDGRID_FROM_EMAIL; else process.env.SENDGRID_FROM_EMAIL = previousSender;
  }
});
