// Begrijpend Lezen · test foutenanalyse voor het ouderaccount (verzoek 13, voorwaarden 19, 1-1-2027):
// 1) bij een eerste foute poging gaat er een event mee met alleen eid, t, domein, type, niveau, misc en zeker;
// 2) domein is een letter (W, O, A, K), type en misc komen uit een vaste lijst; nooit tekst uit de vraag of het antwoord;
// 3) zonder koppeling gaat er niets mee; na 'verwerkt' van de server is de wachtrij leeg; de tweede poging telt niet opnieuw.
// Gebruik: node tools/bl-foutlogtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8792','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:1180,height:820}});
  await ctx.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:7,niv:5,hoogst:5})));
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')})});
  await p.goto('http://127.0.0.1:8792/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(async()=>{
    const uit={}, verzonden=[]; localStorage.removeItem('opn-bl-ev');
    blGzPost=async d=>{ verzonden.push(JSON.parse(JSON.stringify(d))); return { verwerkt:(d.events||[]).map(e=>e.eid) } };
    const tekst=BL_TEKSTEN.find(t=>t.niv===5&&!t.toets&&t.vragen.some(q=>q.vorm==='mc'&&q.o.some(o=>o.f==='deel')));
    const qi=tekst.vragen.findIndex(q=>q.vorm==='mc'&&q.o.some(o=>o.f==='deel')), q=tekst.vragen[qi], k=q.o.findIndex(o=>o.f==='deel');
    const speel=()=>{ startTekst(tekst,true); SES.kalI=-1; SES.i=qi; SES.item=SES.rij.find(x=>x.q===q); SES.poging=0; SES.klaar=false; SES.isExtra=false;
      const knop=document.createElement('button'); knop.className='k-optie'; antwoord(knop,k); const knop2=document.createElement('button'); knop2.className='k-optie'; if(!SES.klaar) antwoord(knop2,k); };
    // zonder koppeling: niets
    B.gezin=null; speel(); uit.zonder=blEvLees().length;
    // met koppeling
    B.gezin={id:'test-id',code:'test-code'}; speel(); const l=blEvLees(); uit.n=l.length; uit.e=l[0];
    // wn: 'staat' gekozen terwijl het er wel staat
    const tw=BL_TEKSTEN.find(t=>t.niv===5&&!t.toets&&t.vragen.some(q=>q.vorm==='wn'&&q.ok!=='staat'));
    const wq=tw.vragen.find(q=>q.vorm==='wn'&&q.ok!=='staat'); startTekst(tw,true); SES.kalI=-1; SES.i=tw.vragen.indexOf(wq); SES.item=SES.rij.find(x=>x.q===wq); SES.poging=0; SES.klaar=false; SES.isExtra=false;
    antwoord(document.createElement('button'),'staat'); uit.wn=blEvLees().slice(-1)[0];
    uit.vraagTekst=[q.v,...q.o.map(o=>o.t),q.uitleg,q.hint,wq.v,tekst.titel];
    await blGzSync(); uit.verzonden=verzonden.length?verzonden[verzonden.length-1].events:null; uit.naSync=blEvLees().length;
    uit.lijstType=Object.values(BL_FOUT_TYPE); uit.lijstMisc=Object.values(BL_FOUT_MISC);
    B.gezin=null; return uit; });
  ok(r.zonder===0,'zonder koppeling gaat er niets mee');
  ok(r.n===1,'één event bij de eerste foute poging, niet bij de tweede ('+r.n+')');
  const e=r.e||{};
  ok(Object.keys(e).every(k=>['eid','t','domein','type','niveau','misc','zeker'].includes(k)),'alleen toegestane velden: '+Object.keys(e).join(','));
  ok(e.t==='fout'&&['W','O','A','K'].includes(e.domein)&&r.lijstType.includes(e.type),'domein is een letter en type uit de vaste lijst ('+e.domein+', '+e.type+')');
  ok(e.misc==='Lette op een detail in plaats van de hoofdzaak','denkfout uit de vaste lijst: '+e.misc);
  ok(r.wn&&r.wn.misc==='Dacht dat het er niet stond'&&r.lijstMisc.includes(r.wn.misc),'waar/niet waar: denkfout uit de vaste lijst');
  const alles=JSON.stringify([r.e,r.wn]); ok(!r.vraagTekst.some(t=>t&&t.length>8&&alles.includes(t)),'geen tekst uit de vraag, de keuzes of het antwoord');
  ok(Array.isArray(r.verzonden)&&r.verzonden.length===2,'events gaan mee met sync2');
  ok(r.naSync===0,'na verwerkt is de wachtrij leeg');
  ok(!errs.length,'geen fouten op de pagina '+errs.join(' | '));
  await b.close(); srv.kill();
  console.log(fouten?fouten+' fout(en)':'Foutenanalyse Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
