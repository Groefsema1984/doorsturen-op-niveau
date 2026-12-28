// Begrijpend Lezen · koppelen wacht nooit eindeloos (melding 28-12: leeg scherm bij de Slimme Start). Antwoordt de server niet,
// dan stopt de vraag na 8 seconden en ziet het kind het koppelscherm met "Probeer opnieuw". Die knop koppelt met
// dezelfde sleutel van het startscherm. Gebruik: node tools/bl-koppeltijdtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8798','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:1000}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/google|unsplash|uitleg\/films/,r=>r.abort());
  let server='stil', vragen=0;
  await p.route(/functions\/v1\//,async r=>{ vragen++; if(server==='stil') return;   // nooit antwoorden
    r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id:'gz-test',code:'ABCD-EFGH',toegang:{ok:true}})}) });
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.goto('http://127.0.0.1:8798/begrijpend-lezen/index.html#opnk=0123abcd-0000.abcdefghijklmnopqrstuvwx'); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>/Even geduld/.test(document.body.textContent)),'eerst: "Even geduld" terwijl de server niet antwoordt');
  await p.waitForTimeout(8500);
  const s=await p.evaluate(()=>({geduld:/Even geduld/.test(document.body.textContent), fout:(document.getElementById('blKoppelFout')||{}).textContent||'', zicht:!!(document.getElementById('blKoppelFout')||{}).offsetParent, opnieuw:!!document.getElementById('blOpnieuw')}));
  ok(!s.geduld&&s.zicht&&/te lang/.test(s.fout),'na 8 seconden: koppelscherm met "duurde te lang"');
  ok(s.opnieuw,'knop "Probeer opnieuw" staat erbij');
  server='ok'; const voor=vragen; await p.click('#blOpnieuw'); await p.waitForTimeout(1500);
  ok(vragen>voor&&await p.evaluate(()=>!!(B.gezin&&B.gezin.id==='gz-test')),'Probeer opnieuw koppelt met dezelfde sleutel');
  ok(await p.evaluate(()=>!/Even geduld|Koppel Begrijpend Lezen/.test(document.body.textContent)),'daarna verder in Begrijpend Lezen');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
  await b.close(); srv.kill();
  if(fouten){ console.log(fouten+' fout(en)'); process.exit(1) }
  console.log('Begrijpend Lezen: koppelen wacht nooit eindeloos');
})();
