// Begrijpend Lezen · toetsbalk (Sander 28-12, keuze A): tijdens de niveautoets, instaptoets en oefenexamens zijn de streepjes
// bovenin alleen "gemaakt", in het blauw van het logo (#18337F; BL heeft geen nachtmodus). Goed en fout komen pas bij de uitslag.
// Bij gewoon oefenen blijven groen en rood. Gebruik: node tools/bl-toetsbalktest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8794','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const uit={};
  for(const schema of ['light','dark']){
    const ctx=await b.newContext({viewport:{width:390,height:800},colorScheme:schema});
    await ctx.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:7,niv:5,hoogst:5})));
    const p=await ctx.newPage(); await p.route(/supabase|google|unsplash/,r=>r.abort());
    await p.route(/bl-gezin\.js/,async r=>{const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')})});
    await p.goto('http://127.0.0.1:8794/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
    uit[schema]=await p.evaluate(()=>{ const r={};
      const meet=()=>{ const ii=[...document.querySelectorAll('.bl-stippen i')].slice(0,2); return { kl:ii.map(i=>i.className), titels:ii.map(i=>i.title), kleur:getComputedStyle(ii[0]).backgroundColor } };
      // toets
      const t=BL_TEKSTEN.find(x=>x.toets===5); if(t){ startTekst(t,true); SES.modus='toets'; SES.res=[true,false]; SES.i=2; toonVraag(SES.rij[2]||SES.rij[SES.rij.length-1],false); SES.res=[true,false]; toonVraag(SES.rij[2]||SES.rij[SES.rij.length-1],false); r.toets=meet() }
      // oefenen
      const o=BL_TEKSTEN.find(x=>x.niv===5&&!x.toets&&x.vragen.length>=3); startTekst(o,true); SES.res=[true,false]; SES.i=2; toonVraag(SES.rij[2],false); SES.res=[true,false]; toonVraag(SES.rij[2],false); r.oefen=meet();
      return r });
    await ctx.close();
  }
  const L=uit.light, D=uit.dark;
  ok(L.toets&&L.toets.kl.join()==='m,m',`toets: goed en fout zien er hetzelfde uit (${L.toets&&L.toets.kl})`);
  ok(L.toets&&L.toets.titels.every(x=>x==='gemaakt'),'toets: alleen "gemaakt", geen goed of fout');
  ok(L.toets&&L.toets.kleur==='rgb(24, 51, 127)',`toets: blauw van het logo (${L.toets&&L.toets.kleur})`);
  // Begrijpend Lezen staat altijd in licht (data-thema="licht"); de lichtere nachtkleur staat klaar voor als dat verandert.
  ok(D.toets&&D.toets.kleur===L.toets.kleur,`toets: ook met een donker systeem hetzelfde blauw, want BL is altijd licht (${D.toets&&D.toets.kleur})`);
  ok(L.oefen.kl.join()==='g,f','oefenen: groen en rood blijven ('+L.oefen.kl+')');
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nToetsbalk Begrijpend Lezen klopt'); process.exit(fouten?1:0);
})();
