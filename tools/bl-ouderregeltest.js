// Begrijpend Lezen · regel voor ouders onder de uitslag van de gratis instaptoets (Sander 30-12, zoals opnOuderRegel in Rekenen).
// App: alleen koppelen, geen aanmeldlink (Apple 3.1.1(a)). Browser 31-12 t/m 31-1: kader 30 dagen gratis met link. Daarna: 7 dagen.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
async function kijk(b, tijd, app){
  const c=await b.newContext(app?{userAgent:'Mozilla/5.0 OpNiveauApp/1.0'}:{}); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.clock.setFixedTime(new Date(tijd)); await p.route(/supabase|google|media\.op-niveau/,r=>r.abort());
  await p.goto('http://127.0.0.1:8796/begrijpend-lezen/index.html'); await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{ blTestDicht(); const k=document.querySelector('.bl-klaar'); return {tekst:k.innerText, link:(k.querySelector('a[href*="aanmelden"]')||{}).href||'', kader:!!k.querySelector('.bl-ouderactie'), code:!!document.getElementById('blHebCode')} });
  r.errs=errs; await c.close(); return r;
}
(async()=>{
  const srv=spawn('python3',['-m','http.server','8796','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch();
  const a=await kijk(b,'2027-01-10T12:00:00+01:00',true);
  ok(/heeft u al een account\?/.test(a.tekst)&&/Ik heb een koppelcode/.test(a.tekst),'app: koppelregel met Ik heb een koppelcode');
  ok(!a.link&&!/gratis/.test(a.tekst.replace('gratis instaptoets','')),'app: geen aanmeldlink en geen gratis-aanbod');
  const w=await kijk(b,'2027-01-10T12:00:00+01:00',false);
  ok(w.kader&&/nu 30 dagen gratis/.test(w.tekst),'browser in januari: kader 30 dagen gratis');
  ok(/\/account\.html\?aanmelden=1&van=instaptoets$/.test(w.link),'browser in januari: link naar aanmelden met van=instaptoets');
  const v=await kijk(b,'2026-12-30T12:00:00+01:00',false);
  ok(!v.kader&&/7 dagen gratis|30 dagen gratis/.test(v.tekst),'browser 30-12: nog de gewone regel');
  const n=await kijk(b,'2027-02-01T12:00:00+01:00',false);
  ok(!n.kader&&/7 dagen gratis/.test(n.tekst),'browser februari: weer 7 dagen gratis');
  ok([a,w,v,n].every(x=>x.code&&!x.errs.length),'koppelknop overal, geen scriptfouten');
  await b.close(); srv.kill();
  if(fouten){ console.log(fouten+' fout(en)'); process.exit(1) }
  console.log('Regel voor ouders Begrijpend Lezen klopt');
})();
