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
  const r7=await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3}); blBewaar(); blInstapStart(); SES.goed=0; instapVerder(SES); return B.niv });
  ok(r7===2,'eerste instaptoets met alles fout: wel een niveau lager ('+r7+')');
  await p.evaluate(()=>{ B.instap={d:'2026-12-25',g:5,niv:3}; thuis() });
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
