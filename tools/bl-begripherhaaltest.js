// Begrijpend Lezen · browsertest: zwakke examenbegrippen komen terug in het herhalen (verbeterronde 14-12, stap 2).
// Gebruik: node tools/bl-begripherhaaltest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8793','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:9,niv:7,hoogst:7,klaar:{},vh:{},micro:{},dagen:[],toets:[]})));
  await p.goto('http://127.0.0.1:8793/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
  const r=await p.evaluate(async()=>{
    const uit={}; uit.vo=typeof BL_VO!=='undefined'&&BL_EXAMEN.length>0;
    // oefenexamen met alles fout: zwakke begrippen krijgen een herhaalmoment over 2 dagen
    const ex=examenTeksten().filter(t=>t.examen===examenTeksten()[0].examen);
    const rij=ex.flatMap(t=>t.vragen.map(q=>({tekst:t,q})));
    examenUitslag({examen:ex[0].examen,rij,res:rij.map(()=>false),goed:0,mis:[]});
    uit.zwak=(B.zwak||[]).slice(); const id=uit.zwak[0]; uit.due=(B.bg[id].due-Date.now())/864e5;
    uit.nuNiet=teHerhalenBegrip().length===0;
    // twee dagen later: in het herhalen
    Object.keys(B.bg).forEach(k=>B.bg[k].due=Date.now()-1000); B.vh={}; blBewaar();
    thuis(); uit.knop=(document.getElementById('blHerhaal')||{}).textContent||'';
    startHerhaal(); uit.items=SES.rij.filter(x=>x.begrip).map(x=>x.begrip); uit.max2=uit.items.length<=2;
    let drie=false; for(let i=2;i<SES.rij.length;i++) if([0,1,2].every(d=>isKeuze(SES.rij[i-d].q.vorm))) drie=true; uit.drie=drie;
    if(!uit.items.length) return uit;
    const k=SES.rij.findIndex(x=>x.begrip===uit.items[0]); SES.i=k; volgende(); uit.kop=document.querySelector('.k-cat').textContent;
    const eerste=SES.item.q; SES.poging=1; afronden(true,eerste.vh,'<div class="k-fb goed">goed</div>');
    const b1=B.bg[uit.items[0]]; uit.stap1=b1.stap; uit.due1=(b1.due-Date.now())/864e5;
    // nog een keer goed: niet meer zwak; en de tweede keer een andere vraag
    Object.keys(B.bg).forEach(k=>B.bg[k].due=Date.now()+864e5); B.bg[uit.items[0]].due=Date.now()-1000; B.vh={};
    startHerhaal(); const k2=SES.rij.findIndex(x=>x.begrip===uit.items[0]); uit.andere=SES.rij[k2].q!==eerste; SES.i=k2; volgende(); SES.poging=1; afronden(true,SES.item.q.vh,'<div class="k-fb goed">goed</div>');
    uit.weg=!(B.zwak||[]).includes(uit.items[0]);
    // fout in het herhalen: terug naar het begin
    const id2=(B.zwak||[])[0]; if(id2){ Object.keys(B.bg).forEach(k=>B.bg[k].due=Date.now()+864e5); B.bg[id2].due=Date.now()-1000; B.bg[id2].stap=1; startHerhaal(); const k3=SES.rij.findIndex(x=>x.begrip===id2); SES.i=k3; volgende(); SES.poging=2; afronden(false,SES.item.q.vh,'<div class="k-fb fout">fout</div>'); uit.fout=B.bg[id2].stap===0&&B.zwak.includes(id2) } else uit.fout=true;
    return uit;
  });
  ok(r.vo,'VO-inhoud geladen');
  ok(r.zwak.length>0&&r.due>1.9&&r.due<2.1,'oefenexamen fout: zwakke begrippen komen over 2 dagen terug ('+r.zwak.join(',')+')');
  ok(r.nuNiet,'niet meteen al in het herhalen');
  ok(/Herhalen/.test(r.knop)&&/onderde/.test(r.knop),'beginscherm: knop Herhalen telt de begrippen mee ('+r.knop.trim().slice(0,40)+')');
  ok(r.items.length>0&&r.max2,'herhaalronde bevat hoogstens 2 zwakke begrippen ('+r.items.join(',')+')');
  ok(!r.drie,'geen 3 keuzevragen achter elkaar');
  ok(/Examenbegrip/.test(r.kop),'vraag toont het examenbegrip ('+r.kop+')');
  ok(r.stap1===1&&r.due1>6.9&&r.due1<7.1,'goed in het herhalen: volgende keer over 7 dagen');
  ok(r.andere,'de volgende keer een andere vraag');
  ok(r.weg,'twee keer goed: het begrip is niet meer zwak');
  ok(r.fout,'fout in het herhalen: terug naar het begin, blijft zwak');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nZwakke begrippen in herhalen werken'); process.exit(fouten?1:0);
})();
