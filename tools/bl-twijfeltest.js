// Begrijpend Lezen · browsertest Zeker en Twijfel (Sander 28-12: overal "Twijfel", geen "Gok"; de stem leest de uitleg voor).
// Opent de inschatvraag bij een tekst en kijkt: knoppen "! Zeker" en "? Twijfel", de zin "Weet je het niet zeker? Kies dan Twijfel.",
// een knop Lees voor, groep 4 hoort de uitleg vanzelf (groep 3 krijgt de inschatvraag niet), en de telling B.kal werkt met Twijfel. Nergens staat "Gok" op het scherm.
// Gebruik: node tools/bl-twijfeltest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path'), fs=require('fs');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
// 1. In de code van de app staat geen knop of tekst met "Gok" meer (de leesteksten zelf mogen over gokken gaan).
for(const f of fs.readdirSync(path.join(__dirname,'..','begrijpend-lezen')).filter(f=>/^bl.*\.js$/.test(f)&&!/^bl-teksten/.test(f))){
  const s=fs.readFileSync(path.join(__dirname,'..','begrijpend-lezen',f),'utf8');
  ok(!/>[^<]*\bGok\b|id="blGok"|'gok'/.test(s),`${f}: geen Gok-knop of Gok-waarde`);
}
(async()=>{
  const srv=spawn('python3',['-m','http.server','8797','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  for(const [groep,niv] of [[4,2],[7,5],[13,10]]){
    const ctx=await b.newContext({viewport:{width:1180,height:820}});
    await ctx.addInitScript(([g,n])=>{ localStorage.setItem('opn-bl',JSON.stringify({groep:g,niv:n,hoogst:n})) },[groep,niv]);
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.route(/supabase|google|unsplash/,r=>r.abort());
    await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
    await p.goto('http://127.0.0.1:8797/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
    const r=await p.evaluate(([groep,niv])=>{
      let gelezen=[]; window.leesVoor=async st=>{ gelezen=gelezen.concat(st) };
      B=Object.assign(blLeeg(),{groep,niv});
      const t=BL_TEKSTEN.find(x=>!x.toets&&!x.examen&&x.niv===niv&&x.vragen.some(q=>isKeuze(q.vorm)));
      startTekst(t,true); if(typeof leesEerst==='function'&&document.querySelector('#blGelezen')) document.querySelector('#blGelezen').click();
      // zet de sessie op de inschatvraag: eerste keuzevraag
      if(SES.kalI<0) return {geen:true}; SES.i=SES.kalI; SES.kal=null; toonVraag(SES.rij[SES.i], false);
      const knop=document.querySelector('#blAntw .k-optie'); if(!knop) return {geen:true};
      knop.click(); if(document.querySelector('#blBevestig')) document.querySelector('#blBevestig').click();
      const box=document.querySelector('.bl-zeker'); if(!box) return {geenbox:true};
      const uit={ zeker:(document.querySelector('#blZeker')||{}).textContent||'', twijfel:(document.querySelector('#blTwijfel')||{}).textContent||'',
        uitleg:box.textContent.includes('Weet je het niet zeker? Kies dan ? Twijfel.'), voor:!!document.querySelector('#blZekerVoor'),
        gok:/\bgok\b/i.test(box.textContent), vanzelf:gelezen.length>0 };
      gelezen=[]; document.querySelector('#blZekerVoor').click(); uit.knopLeest=gelezen.join(' ');
      const voor=JSON.stringify(B.kal||{}); document.querySelector('#blTwijfel').click(); uit.kal=JSON.stringify(B.kal||{}); uit.kalVoor=voor;
      return uit },[groep,niv]);
    const naam=`groep ${groep}`;
    if(r.geen||r.geenbox){ ok(false,`${naam}: inschatvraag niet gevonden`); await ctx.close(); continue }
    ok(/!\s*Zeker/.test(r.zeker)&&/\?\s*Twijfel/.test(r.twijfel),`${naam}: knoppen "! Zeker" en "? Twijfel" (${r.zeker.trim()} / ${r.twijfel.trim()})`);
    ok(r.uitleg,`${naam}: uitleg "Weet je het niet zeker? Kies dan ? Twijfel." staat erbij`);
    ok(!r.gok,`${naam}: geen "gok" in de inschatvraag`);
    ok(r.voor&&/Kies dan Twijfel/.test(r.knopLeest),`${naam}: Lees voor leest de uitleg met Twijfel voor`);
    ok(niv<=2?r.vanzelf:!r.vanzelf,`${naam}: ${niv<=2?'uitleg klinkt vanzelf':'uitleg alleen op verzoek'}`);
    ok(r.kal!==r.kalVoor&&/"g[gf]"/.test(r.kal),`${naam}: Twijfel telt mee in het zelf inschatten (${r.kal})`);
    await ctx.close();
  }
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nZeker en Twijfel in Begrijpend Lezen werken'); process.exit(fouten?1:0);
})();
