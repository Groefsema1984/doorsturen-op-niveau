// Begrijpend Lezen · browsertest: de knop "Ik heb de tekst gelezen" is te klikken (ronde 28-12: op laptop en iPad liggend
// schoof het meelopende tekstvak over de knop). Opent lange teksten op meerdere schermen, scrolt naar de knop en
// controleert dat de knop bovenop ligt en een klik bij de vragen komt. Ook het vragenscherm: de keuzes zijn te klikken.
// Gebruik: node tools/bl-leesknoptest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
const SCHERMEN=[['laptop 1366x768',{width:1366,height:768}],['laptop 1280x720',{width:1280,height:720}],['1024x768',{width:1024,height:768}],
  ['desktop 1920x1080',{width:1920,height:1080}],['iPad liggend 1180x820',{width:1180,height:820}],['iPad staand 820x1180',{width:820,height:1180}],['telefoon 390x844',{width:390,height:844}]];
(async()=>{
  const srv=spawn('python3',['-m','http.server','8796','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  for(const [naam,vp] of SCHERMEN){
    const ctx=await b.newContext({viewport:vp});
    await ctx.addInitScript(()=>{ if(!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl',JSON.stringify({groep:16,niv:12,hoogst:12})) });
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.route(/supabase|google|unsplash/,r=>r.abort());
    await p.goto('http://127.0.0.1:8796/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
    for(const niv of [6,10,12]){
      const id=await p.evaluate(n=>{ const ts=BL_TEKSTEN.filter(x=>!x.toets&&!x.examen&&x.niv===n);
        const t=ts.sort((a,c)=>c.al.flat().join(' ').length-a.al.flat().join(' ').length)[0]; leesEerst(t); return t.id },niv);
      const knop=p.locator('#blNaarVragen'); await knop.scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
      const boven=await p.evaluate(()=>{ const k=document.getElementById('blNaarVragen'); const r=k.getBoundingClientRect();
        const el=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2); return !!el&&(el===k||k.contains(el)) });
      let naarVragen=false; try{ await knop.click({timeout:2000}); await p.waitForTimeout(200); naarVragen=await p.evaluate(()=>!document.getElementById('blNaarVragen')&&!!document.querySelector('.bl-lees')) }catch(e){}
      ok(boven&&naarVragen,`${naam}, niveau ${niv} (${id}): knop ligt bovenop en brengt je bij de vragen`);
      if(naarVragen){
        const opt=await p.evaluate(()=>{ const o=document.querySelector('#blAntw button,#blAntw .k-optie,.bl-lees [data-z],.bl-lees button'); if(!o) return 'geen';
          o.scrollIntoView({block:'center'}); const r=o.getBoundingClientRect(); const el=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2); return el===o||o.contains(el)?'ok':'bedekt' });
        ok(opt!=='bedekt',`${naam}, niveau ${niv}: eerste antwoordknop is niet bedekt (${opt})`);
      }
    }
    await ctx.close();
  }
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nKnop "Ik heb de tekst gelezen" werkt op elk scherm'); process.exit(fouten?1:0);
})();
