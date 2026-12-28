// Begrijpend Lezen · browsertest: open vraag na elke VO-tekst (kwaliteitsronde 28-12). Na de vragen bij een tekst vanaf niveau 7
// schrijft de leerling de kern in eigen woorden; de gratis app-check kijkt na op kernwoorden. Telt niet mee, niets wordt bewaard.
// Groep 3-8 houdt het oude schrijfscherm. Gebruik: node tools/bl-openvotest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8799','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  for(const [naam,vp] of [['iPad liggend',{width:1180,height:820}],['laptop',{width:1366,height:768}],['telefoon',{width:390,height:844}]]){
    const ctx=await b.newContext({viewport:vp});
    await ctx.addInitScript(()=>{ if(!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl',JSON.stringify({groep:13,niv:10,hoogst:10})) });
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.route(/supabase|google|unsplash/,r=>r.abort());
    await p.route('**/bl-gezin.js*', async r => { const res = await r.fetch(); await r.fulfill({ response: res, body: (await res.text()).replace('BL_DICHT = true', 'BL_DICHT = false') }) });
    await p.goto('http://127.0.0.1:8799/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
    for(const id of ['h10-mw-4','lit-10-1','n8-br-2']){
      const r=await p.evaluate(id=>{ const t=BL_TEKSTEN.find(x=>x.id===id); B.groep=13; B.niv=t.niv;
        startTekst(t,true); SES.i=SES.rij.length; klaar(); const vak=document.querySelector('#app textarea');
        const kaart=vak&&vak.closest('.bl-vraagvak'); const a=vak&&vak.getBoundingClientRect(), c=kaart&&kaart.getBoundingClientRect();
        const uit={ open:!!document.querySelector('[data-zc-na]'), vraag:(document.querySelector('#blV')||{}).textContent||'', binnen:!!a&&a.right<=c.right+0.5&&a.left>=c.left-0.5 };
        vak.value='Ik weet het niet.'; vak.dispatchEvent(new Event('input',{bubbles:true})); document.querySelector('[data-zc-na]').click();
        uit.zwak=document.querySelector('.zcadvies').textContent; uit.eigen=!document.querySelector('#blEigen').hidden;
        vak.value=t.sam; document.querySelector('[data-zc-na]').click(); uit.goed=document.querySelector('.zcadvies').textContent;
        uit.bewaard=JSON.stringify(B).includes(t.sam.slice(0,30)) || Object.keys(localStorage).some(k=>String(localStorage.getItem(k)).includes(t.sam.slice(0,30)));
        document.querySelector('#blSchrijfKlaar').click(); uit.klaar=!!document.querySelector('.bl-klaar'); return uit },id);
      ok(r.open&&r.binnen,`${naam}, ${id}: open vraag met app-check, tekstvak binnen het kader ("${r.vraag.slice(0,45)}…")`);
      ok(r.eigen,`${naam}, ${id}: na nakijken staat er dat eigen woorden ook goed zijn`);
      ok(/nog niet|meer/.test(r.zwak)&&!/Sterk/.test(r.zwak),`${naam}, ${id}: een kaal antwoord krijgt tips, geen "Sterk!"`);
      ok(!/nog niet/.test(r.goed),`${naam}, ${id}: het voorbeeldantwoord haalt de app-check`);
      ok(!r.bewaard&&r.klaar,`${naam}, ${id}: antwoord niet bewaard, daarna het resultaat`);
    }
    const po=await p.evaluate(()=>{ const t=BL_TEKSTEN.find(x=>x.niv===4&&!x.toets&&x.sam); B.niv=4; B.groep=6; startTekst(t,true); SES.i=SES.rij.length; klaar(); return !!document.querySelector('#blSchrijf')&&!document.querySelector('[data-zc-na]') });
    ok(po,`${naam}: groep 6 houdt het gewone schrijfscherm`);
    await ctx.close();
  }
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nOpen vraag na VO-teksten werkt'); process.exit(fouten?1:0);
})();
