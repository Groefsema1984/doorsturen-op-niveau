// Begrijpend Lezen · nieuwjaarsactie (Sander 30-12): t/m 31-1-2027 "30 dagen gratis" in de app (../js/actie.js),
// en leesteksten blijven onaangeroerd. Na 1-2-2027 doet actie.js niets meer; dan test dit alleen dat de app werkt.
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8794','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|media\.op-niveau/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.goto('http://127.0.0.1:8794/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const actief=Date.now()<Date.UTC(2027,0,31,23,0,0);
  const r=await p.evaluate(async()=>{ const d=document.createElement('p'); d.textContent='op op-niveau.nl kunt u alle vakken 7 dagen gratis proberen.'; document.getElementById('app').appendChild(d);
    const t=document.createElement('p'); t.textContent='Gemiddelde hoogte na 7 dagen. Probeer het nu zeven dagen gratis.'; document.getElementById('app').appendChild(t);
    await new Promise(r=>setTimeout(r,100)); return {d:d.textContent,t:t.textContent} });
  if (actief) ok(/30 dagen gratis/.test(r.d),'actietekst: 7 dagen gratis wordt 30 dagen gratis');
  ok(r.t==='Gemiddelde hoogte na 7 dagen. Probeer het nu zeven dagen gratis.','leestekst blijft zoals hij is');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs[0]:''));
  await b.close(); srv.kill();
  if(fouten){ console.log(fouten+' fout(en)'); process.exit(1) }
  console.log('Nieuwjaarsactie Begrijpend Lezen klopt');
})();
