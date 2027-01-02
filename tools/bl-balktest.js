// Begrijpend Lezen · browsertest balk bovenin (Sander 25-12): Dashboard · Niveaus · Foutenbank · Oefentoets · Ouders · Account,
// zoals in de andere vakken, zonder Planning en Docent. De instaptoets staat als eerste kaart onder Niveaus, en bovenaan
// het Dashboard zolang hij nog niet gedaan is. Gebruik: node tools/bl-balktest.js [--foto map] (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
const foto=process.argv.includes('--foto')?process.argv[process.argv.indexOf('--foto')+1]:'';
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8794','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:1000}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.goto('http://127.0.0.1:8794/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const schiet=async n=>{ if(foto) await p.screenshot({path:path.join(foto,n+'.png'),fullPage:false}) };
  // nieuw kind in groep 5, instaptoets nog niet gedaan
  await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:3}); blBewaar(); thuis() });
  const r1=await p.evaluate(()=>({knoppen:[...document.querySelectorAll('.bl-balk button')].map(x=>x.textContent),aan:(document.querySelector('.bl-balk .aan')||{}).textContent,
    instapBoven:!!document.querySelector('#blInstapKaart'),eerste:document.querySelector('#app').firstElementChild.className}));
  ok(r1.knoppen.join('|')==='Dashboard|Niveaus|Foutenbank|Oefentoets|Ouders|Account','balk: '+r1.knoppen.join(' · '));
  ok(r1.aan==='Dashboard'&&r1.eerste==='bl-balk','Dashboard is actief en de balk staat bovenaan');
  ok(r1.instapBoven,'instaptoets bovenaan het Dashboard zolang hij nog niet gedaan is'); await schiet('dashboard');
  // elk tabblad opent zijn scherm, met de balk erboven
  for(const [k,kop] of [['niveaus','Niveaus'],['fouten','Wat nog niet lukte'],['toets','Oefentoets'],['ouders','Ouders'],['account','Account']]){
    await p.click(`.bl-balk [data-balk="${k}"]`);
    const r=await p.evaluate(()=>({h1:(document.querySelector('#app h1')||{}).textContent,aan:(document.querySelector('.bl-balk .aan')||{}).textContent}));
    ok(r.h1===kop,`${k}: scherm "${r.h1}", actief "${r.aan}"`); await schiet(k);
  }
  await p.click('.bl-balk [data-balk="niveaus"]');
  const r2=await p.evaluate(()=>{ const m=document.querySelector('#app'); const kaart=m.querySelector('#blInstapKaart'); const eerste=[...m.children].find(x=>!x.matches('.bl-balk,.bl-kop'));
    return {kaart:!!kaart,eerste:eerste===kaart,tekst:kaart?kaart.textContent:'',nu:(m.querySelector('.bl-nivrij.nu b')||{}).textContent} });
  ok(r2.kaart&&r2.eerste,'Niveaus: instaptoets is de eerste kaart');
  ok(r2.nu==='Groep 5','Niveaus: het huidige niveau is gemarkeerd ('+r2.nu+')');
  await p.click('#blInstapKaart'); const r3=await p.evaluate(()=>({modus:SES&&SES.modus,instap:!!(SES&&SES.instap)}));
  ok(r3.modus==='toets'&&r3.instap,'kaart start de instaptoets');
  // na de instaptoets: niet meer bovenaan het Dashboard, wel "opnieuw" onder Niveaus
  await p.evaluate(()=>{ B.instap={d:'2026-12-25',g:5,niv:3}; blBewaar(); thuis() });
  const r4=await p.evaluate(()=>!!document.querySelector('#blInstapKaart')); ok(!r4,'gedaan: niet meer bovenaan het Dashboard');
  await p.click('.bl-balk [data-balk="niveaus"]'); const r5=await p.evaluate(()=>(document.querySelector('#blInstapKaart')||{}).textContent||'');
  ok(/opnieuw/.test(r5),'gedaan: onder Niveaus "Doe de instaptoets opnieuw"');
  // opnieuw: alleen omhoog (keuring 16): alles fout op de instaptoets laat niveau 5 staan
  const r6=await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:5,hoogst:5,instap:{d:'2026-12-01',g:5,niv:5}}); blNiveaus(); document.getElementById('blInstapKaart').click();
    SES.goed=0; instapVerder(SES); return B.niv });
  ok(r6===5,'instaptoets opnieuw met alles fout: niveau blijft 5 ('+r6+')');
  // hoogst 0: niets verdiend (hoogst 3 in groep 5 = verdiend in groep 4, dat zakt niet meer, controle 31 ronde 2)
  const r7=await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:0}); blBewaar(); blInstapStart(); SES.goed=0; instapVerder(SES); return B.niv });
  ok(r7===2,'eerste instaptoets met alles fout: wel een niveau lager ('+r7+')');
  // met account: geen "opnieuw" onder Niveaus, en ook een eerste instaptoets laat het niveau niet zakken
  const r8=await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:5,hoogst:5,instap:{d:'2026-12-01',t:Date.now()-5*864e5,g:5,niv:5},gezin:{id:'k',code:'c',naam:''}}); blNiveaus();
    const kaart=!!document.getElementById('blInstapKaart'), tekst=document.body.textContent.includes('één keer per maand opnieuw');
    B=Object.assign(blLeeg(),{groep:5,niv:4,hoogst:0,gezin:{id:'k',code:'c',naam:''}}); blInstapStart(); SES.goed=0; instapVerder(SES);
    const eerste=B.niv;
    // eerste keer, maar al een hoger niveau verdiend (hoogst): daar nooit onder
    B=Object.assign(blLeeg(),{groep:5,niv:4,hoogst:4,gezin:{id:'k',code:'c',naam:''}}); blInstapStart(); SES.goed=0; instapVerder(SES);
    const verdiend=B.niv;
    // opnieuw (instaptoets al eens gedaan, omhoog toegestaan): met account zakt het niveau niet
    B=Object.assign(blLeeg(),{groep:5,niv:4,hoogst:4,instap:{d:'2026-11-01',t:Date.now()-40*864e5,g:5,niv:4},gezin:{id:'k',code:'c',naam:''}}); blInstapStart(); SES.goed=0; instapVerder(SES);
    return {kaart,tekst,niv:B.niv,eerste,verdiend,zin:document.body.textContent} });
  ok(!r8.kaart&&r8.tekst,'account, instaptoets deze maand al gedaan: geen "opnieuw", wel de datum waarop het weer kan');
  ok(r8.eerste===2,'account, eerste instaptoets met alles fout: lager beginnen, net als zonder account (keuze Sander 1-1-2027) ('+r8.eerste+')');
  ok(r8.niv===4,'account, instaptoets opnieuw met alles fout: niveau 4 blijft ('+r8.niv+')');
  ok(r8.verdiend===4,'account, eerste instaptoets maar al niveau 4 verdiend: blijft 4 ('+r8.verdiend+')');
  ok(!r8.zin.includes('passen precies')&&r8.zin.includes('nog best lastig'),'account, alles fout: geen "passen precies bij jou", wel een eerlijke zin (kwaliteitscontrole 1-1-2027)');
  // controle 31 ronde 2: na een nieuwe groep precies op de grens (hoogst = niveau van de nieuwe groep) niet zakken
  const rg=await p.evaluate(()=>{ const gz={id:'k',code:'c',naam:''}, uit={};
    B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4,instap:{d:'2026-09-01',t:Date.now()-120*864e5,g:5,niv:4},gezin:gz}); uit.open=blInstapOpen(); blInstapStart(); SES.goed=0; instapVerder(SES); uit.grens=B.niv; uit.zinGrens=document.body.textContent;
    B=Object.assign(blLeeg(),{groep:6,niv:3,hoogst:4,instap:{d:'2026-09-01',t:Date.now()-120*864e5,g:5,niv:4},gezin:gz}); blInstapStart(); SES.goed=0; instapVerder(SES); uit.terug=B.niv; uit.zinTerug=document.body.textContent;
    B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:0,gezin:gz}); blInstapStart(); SES.goed=0; instapVerder(SES); uit.echt=B.niv;
    return uit });
  ok(rg.open&&rg.grens===4,'nieuwe groep, al niveau 4 verdiend (= groep 6): eerste instaptoets alles fout blijft 4 ('+rg.grens+')');
  ok(rg.zinGrens.includes('Je blijft bij'),'grens: de zin zegt "Je blijft bij"');
  ok(rg.terug===4&&rg.zinTerug.includes('want dat niveau had je al gehaald')&&!rg.zinTerug.includes('Je blijft bij'),'eerst gezakt, verdiend niveau 4: terug naar 4 met een eerlijke zin ('+rg.terug+')');
  ok(rg.echt===3,'echte eerste instaptoets (niets verdiend) in groep 6, alles fout: mag lager, niveau 3 ('+rg.echt+')');
  // oudervenster zonder account
  const r9=await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3}); blAccount(); const knop=!!document.getElementById('blVraagOuder');
    document.getElementById('blVraagOuder').click(); const kop=document.querySelector('#app h1').textContent;
    document.querySelector('[data-g="7"]').click(); const g7=[B.groep,B.niv,document.querySelector('#app h1').textContent];
    blOuderGroep(); document.querySelector('[data-g="10"]').click(); const stZicht=!document.getElementById('blStKeuze').hidden; document.querySelector('[data-st="havo"]').click();
    const k2=[B.groep,B.st];
    B.gezin={id:'k',code:'c',naam:''}; blAccount(); const knopAcc=!!document.getElementById('blVraagOuder');
    return {knop,kop,g7,stZicht,k2,knopAcc} });
  ok(r9.knop&&r9.kop==='In welke groep zit uw kind?','zonder account: "Klopt dit niet? Vraag je ouder" opent het oudervenster');
  ok(r9.g7[0]===7&&r9.g7[1]===5&&r9.g7[2]==='Account','ouder kiest groep 7: groep 7, niveau 5, terug naar Account ('+r9.g7+')');
  ok(r9.stZicht&&r9.k2[0]===10&&r9.k2[1]==='havo','ouder kiest klas 2: daarna vmbo, havo of vwo ('+r9.k2+')');
  ok(!r9.knopAcc,'met account: geen oudervenster in de app (de ouder past het aan in het ouderaccount)');
  await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,instap:{d:'2026-12-25',g:5,niv:3}}); thuis() });
  // overgeslagen telt als niet gedaan
  await p.evaluate(()=>{ B.instap={d:'2026-12-25',g:5,niv:3,overgeslagen:true}; thuis() }); ok(await p.evaluate(()=>!!document.querySelector('#blInstapKaart')),'overgeslagen: weer bovenaan het Dashboard');
  // Foutenbank: herhalen staat klaar
  await p.evaluate(()=>{ B.vh.signaal={g:1,t:3,stap:0,due:Date.now()-1000}; blFouten() });
  ok(await p.evaluate(()=>!!document.querySelector('#blHerhaal')&&document.body.textContent.includes(BL_VH.signaal.naam)),'Foutenbank: herhalen met de vaardigheid die terugkomt');
  // Oefentoets bij havo: oefenexamens
  await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:13,niv:10,instap:{g:13,niv:10}}); blBewaar() });
  await p.evaluate(()=>typeof blLaadVo==='function'&&blLaadVo()); await p.waitForTimeout(800);
  await p.evaluate(()=>blOefentoets()); ok(await p.evaluate(()=>!!document.querySelector('#blExamen')),'Oefentoets havo: oefenexamen staat erin'); await schiet('oefentoets-havo');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nBalk Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
