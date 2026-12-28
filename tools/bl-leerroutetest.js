// Begrijpend Lezen · test leerroute (Sander 28-12, gelijk aan de motorvakken; voorwaarden Onderwijskwaliteit):
// 1) de niveautoets opent pas bij 80% per vraagsoort van het niveau (laatste 10, minimum per soort) en na minstens 3 teksten;
// 2) het niveau zakt pas na 3 teksten op rij onder 50%, met een vriendelijke zin; een gehaalde toets (hoogst, toets) blijft;
// 3) een goede tekst tussendoor voorkomt het zakken; niveau 1 zakt nooit.
// Gebruik: node tools/bl-leerroutetest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8796','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:1180,height:820}});
  await ctx.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:7,niv:5,hoogst:5})));
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')})});
  await p.goto('http://127.0.0.1:8796/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    const uit={}; const leeg=()=>{ B=Object.assign(blLeeg(),{groep:7,niv:5,hoogst:5}) };
    const teksten=BL_TEKSTEN.filter(t=>t.niv===5&&!t.toets&&!t.examen&&!t.nieuws&&!t.instap);
    // 3 teksten gelezen, maar nog geen antwoorden per soort: dicht
    leeg(); teksten.slice(0,3).forEach(t=>B.klaar[t.id]=3); uit.alleenTeksten=kanToets();
    // alle soorten 10/10 goed, maar maar 2 teksten: dicht
    leeg(); teksten.slice(0,2).forEach(t=>B.klaar[t.id]=3); routeSoorten(5).forEach(({vh})=>{ for(let i=0;i<10;i++) routeNa(5,vh,true) }); uit.tweeTeksten=kanToets();
    // 3 teksten en alle soorten 8 van de 10: open
    B.klaar[teksten[2].id]=3; routeSoorten(5).forEach(({vh})=>{ for(let i=0;i<10;i++) routeNa(5,vh,i>=2) }); uit.open80=kanToets();
    // één soort 7 van de 10: dicht, en de uitleg noemt die soort
    const eerste=routeSoorten(5)[0].vh; for(let i=0;i<10;i++) routeNa(5,eerste,i>=3); uit.een70=kanToets(); uit.nog=routeNogHtml(); uit.naam=BL_VH[eerste].naam.toLowerCase();
    // minimum per soort: te weinig antwoorden telt niet als klaar
    leeg(); teksten.slice(0,3).forEach(t=>B.klaar[t.id]=3); routeSoorten(5).forEach(({vh,min})=>{ for(let i=0;i<min-1;i++) routeNa(5,vh,true) }); uit.teWeinig=kanToets();
    uit.soorten=routeSoorten(5).map(x=>x.vh+':'+x.min).join(' ');
    // zakken: 3 teksten op rij onder 50%
    leeg(); B.hoogst=6; B.toets=[{niv:5,g:9,n:10}];
    uit.z1=routeNaTekst(5,1,5); uit.z2=routeNaTekst(5,2,5); uit.nivNa2=B.niv; uit.z3=routeNaTekst(5,1,5); uit.nivNa3=B.niv; uit.hoogst=B.hoogst; uit.toets=B.toets.length;
    // een goede tekst tussendoor: niet zakken
    leeg(); routeNaTekst(5,1,5); routeNaTekst(5,4,5); routeNaTekst(5,1,5); routeNaTekst(5,0,5); uit.tussendoor=B.niv;
    // VO: de zin noemt de klas, niet een groep
    B=Object.assign(blLeeg(),{groep:8+1,niv:8,hoogst:8}); routeNaTekst(8,0,6); routeNaTekst(8,1,6); uit.vo=routeNaTekst(8,2,6); uit.voNiv=B.niv;
    // niveau 1 zakt nooit
    B=Object.assign(blLeeg(),{groep:3,niv:1}); routeNaTekst(1,0,4); routeNaTekst(1,0,4); routeNaTekst(1,0,4); uit.niv1=B.niv;
    // via de echte flow: tekst lezen met alles fout, zin op het eindscherm
    leeg(); B.rt={niv:5,r:[0,0]}; const t=teksten[5]; startTekst(t,true); SES.goed=0; SES.geschreven=true; SES.i=SES.rij.length; klaar();
    uit.scherm=(document.querySelector('.bl-route-zak')||{}).textContent||''; uit.nivFlow=B.niv;
    // oefentoets-scherm laat zien wat nog nodig is
    leeg(); B.klaar[teksten[0].id]=2; blOefentoets(); uit.toetsScherm=document.querySelector('#app').textContent;
    return uit });
  ok(!r.alleenTeksten,'3 teksten gelezen zonder genoeg goede antwoorden: niveautoets dicht');
  ok(!r.tweeTeksten,'alle soorten goed, maar pas 2 teksten: dicht');
  ok(r.open80,'3 teksten en elke soort 8 van de 10: niveautoets open');
  ok(!r.een70&&r.nog.includes(r.naam),`één soort 7 van de 10: dicht, en de uitleg noemt "${r.naam}"`);
  ok(!r.teWeinig,`te weinig antwoorden per soort telt niet (minimum: ${r.soorten})`);
  ok(!r.z1&&!r.z2&&r.nivNa2===5,'na 2 zwakke teksten blijft het niveau');
  ok(r.nivNa3===4&&/best lastig/.test(r.z3),'na 3 zwakke teksten op rij: een niveau terug, met een vriendelijke zin');
  ok(r.hoogst===6&&r.toets===1,'gehaalde niveautoets en hoogste niveau blijven staan');
  ok(r.tussendoor===5,'een goede tekst tussendoor: niet zakken');
  ok(r.voNiv===7&&/klas 1\./.test(r.vo)&&!/groep/.test(r.vo),`VO: zin noemt de klas (${r.vo})`);
  ok(r.niv1===1,'niveau 1 zakt nooit');
  ok(/best lastig/.test(r.scherm)&&r.nivFlow===4,'in de app: de zin staat op het eindscherm van de tekst');
  ok(/klaar voor bent/.test(r.toetsScherm)&&/Lees nog 2 teksten/.test(r.toetsScherm),'Oefentoets-scherm zegt wat nog nodig is voor de niveautoets');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nLeerroute Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
