// Begrijpend Lezen · browsertest: thema Verhalen en gedichten en het gesprekskaartje voor thuis (adviesrapport 22-12).
// Het kaartje staat na een verhaal, vraagt niets in te vullen en bewaart niets.
// Gebruik: node tools/bl-praattest.js [schermafbeelding.png] (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8794','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:3,niv:1,hoogst:1,klaar:{},vh:{},micro:{},dagen:[],toets:[]})));
  await p.goto('http://127.0.0.1:8794/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{
    const uit={}; uit.thema=BL_THEMAS.some(t=>t.id==='verhalen');
    const t=BL_TEKSTEN.find(x=>x.id==='lit-1-1'); uit.praatVeld=BL_TEKSTEN.filter(x=>x.thema==='verhalen').every(x=>x.praat);
    const voor=JSON.stringify(localStorage);
    startTekst(t,true); SES.geschreven=true; SES.i=SES.rij.length; SES.goed=3; volgende();
    const k=document.querySelector('.bl-praat'); uit.kaart=!!k; uit.tekst=k?k.textContent:'';
    uit.geenInvoer=!document.querySelector('.bl-klaar input, .bl-klaar textarea');
    const na=JSON.parse(localStorage.getItem('opn-bl')); uit.bewaard=JSON.stringify(na).includes(t.praat)||JSON.stringify(localStorage).includes(t.praat);
    // geen kaartje na een gewone tekst zonder praat
    const g=BL_TEKSTEN.find(x=>x.niv===1&&!x.toets&&!x.praat); startTekst(g,true); SES.geschreven=true; SES.i=SES.rij.length; volgende(); uit.nietBijGewoon=!document.querySelector('.bl-praat');
    startTekst(t,true); SES.geschreven=true; SES.i=SES.rij.length; SES.goed=3; volgende();
    return uit;
  });
  ok(r.thema,'thema Verhalen en gedichten bestaat');
  ok(r.praatVeld,'elke tekst in het thema heeft een gespreksvraag');
  ok(r.kaart&&/Praat erover/.test(r.tekst)&&/nieuw kind/.test(r.tekst),'gesprekskaartje staat na het verhaal');
  ok(r.geenInvoer,'het kaartje vraagt niets in te vullen');
  ok(!r.bewaard,'de gespreksvraag wordt nergens bewaard');
  ok(r.nietBijGewoon,'geen kaartje bij een tekst zonder gespreksvraag');
  ok(!errs.length,'geen fouten in de pagina '+errs.join(' | '));
  if(process.argv[2]) await p.screenshot({path:process.argv[2]});
  await b.close(); srv.kill();
  console.log(fouten?`\n${fouten} fout(en)`:'\nGesprekskaartje Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
