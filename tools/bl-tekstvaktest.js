// Begrijpend Lezen · browsertest: tekstvakken blijven binnen hun kader (Sander 27-12, iPad liggend en telefoon).
// Opent de schermen met een tekstvak (zelf een vraag of zin schrijven, koppelcode, schoolcode) en meet of het vak
// rechts niet buiten zijn kaart steekt. Gebruik: node tools/bl-tekstvaktest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8795','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  for(const [naam,vp] of [['iPad liggend',{width:1180,height:820}],['telefoon',{width:390,height:844}]]){
    const p=await b.newPage({viewport:vp}); p.on('pageerror',e=>errs.push(e.message));
    await p.route(/supabase|google|unsplash/,r=>r.abort());
    await p.goto('http://127.0.0.1:8795/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
    const schermen={
      'zelf een vraag schrijven':()=>{ B=Object.assign(blLeeg(),{groep:6,niv:4,schrijf:0}); const t=BL_TEKSTEN.find(x=>!x.toets&&x.niv===4); startTekst(t,true); SES.geschreven=false; schrijf() },
      'koppelcode':()=>{ B=Object.assign(blLeeg(),{groep:6,niv:4}); blGzKoppelScherm('') },
      'schoolcode':()=>{ B=Object.assign(blLeeg(),{groep:6,niv:4}); blSchoolScherm() },
    };
    for(const [s,f] of Object.entries(schermen)){
      const r=await p.evaluate(f=>{ eval('('+f+')')(); const uit=[];
        document.querySelectorAll('#app textarea,#app input:not([type=checkbox]):not([type=radio])').forEach(el=>{ if(!el.offsetParent) return;
          const k=el.closest('.k-kaart,.bl-zelf,.bl-schrijfkaart,section,div'); const a=el.getBoundingClientRect(), c=(k||document.body).getBoundingClientRect();
          if(a.right>c.right+0.5||a.left<c.left-0.5) uit.push((el.id||el.className)+' '+Math.round(a.right-c.right)+'px') });
        return {n:document.querySelectorAll('#app textarea,#app input:not([type=checkbox]):not([type=radio])').length,uit} },f.toString());
      ok(r.n>0&&!r.uit.length,`${naam}, ${s}: ${r.n} tekstvak(ken) binnen het kader${r.uit.length?' · buiten: '+r.uit.join(', '):''}`);
    }
    await p.close();
  }
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nTekstvakken Begrijpend Lezen blijven binnen hun kader'); process.exit(fouten?1:0);
})();
