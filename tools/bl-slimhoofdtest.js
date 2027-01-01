// Begrijpend Lezen · test hoofdgedachte vaker in Slimme Start (Sander 1-1, referentiesets advies 16 punt 4):
// 1) in een lopende Slimme Start in groep 7-8 zit hoofdzaak en opbouw (structuur) in elke herhaalronde, zolang het onder 80% is;
// 2) niet buiten Slimme Start, niet in groep 6, niet vanaf 80%;
// 3) die extra vraag telt als gewone vraag: het herhaalritme van structuur schuift niet op.
// Gebruik: node tools/bl-slimhoofdtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8793','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:1180,height:820}});
  await ctx.addInitScript(()=>localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:7,niv:5,hoogst:5})));
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')})});
  await p.goto('http://127.0.0.1:8793/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    const uit={}; const slim=aan=>sessionStorage.setItem('opn-slim-tot',String(aan?Date.now()+600000:0));
    const zet=(groep,pct)=>{ B=Object.assign(blLeeg(),{groep,niv:groep-2,hoogst:groep-2});
      // woord is te herhalen; structuur heeft een score maar is niet aan de beurt
      B.vh.woord={g:1,t:4,stap:0,due:nu()-1}; B.vh.structuur=pct>=80?{g:10,t:10,stap:3,due:nu()+9e9}:{g:2,t:6,stap:1,due:nu()+9e9}; };
    const ronde=()=>{ startHerhaal(); return SES.rij.map(x=>x.q.vh||x.tekst.vh) };
    slim(true); zet(7,30); const a=ronde(); uit.g7=a.includes('structuur'); uit.g7extra=SES.rij.some(x=>x.extraHoofd);
    // antwoord op de extra vraag: ritme blijft gelijk
    const i=SES.rij.findIndex(x=>x.extraHoofd); const stapVoor=B.vh.structuur.stap, dueVoor=B.vh.structuur.due;
    SES.i=i; SES.item=SES.rij[i]; vhNaVraag('structuur',true); uit.ritmeGelijk=B.vh.structuur.stap===stapVoor&&B.vh.structuur.due===dueVoor;
    slim(true); zet(8,30); uit.g8=ronde().includes('structuur');
    slim(true); zet(6,30); uit.g6=ronde().includes('structuur');
    slim(true); zet(7,90); uit.beheerst=ronde().includes('structuur');
    slim(false); zet(7,30); uit.buiten=ronde().includes('structuur');
    slim(true); zet(7,30); B.vh.structuur.due=nu()-1; const d=ronde(); uit.alAanBeurt=d.filter(v=>v==='structuur').length===1&&!SES.rij.some(x=>x.extraHoofd);
    slim(false); return uit; });
  ok(r.g7&&r.g7extra,'groep 7 in Slimme Start: structuur extra in de herhaalronde');
  ok(r.ritmeGelijk,'extra vraag schuift het herhaalritme niet op');
  ok(r.g8,'groep 8 ook');
  ok(!r.g6,'groep 6: niets extra');
  ok(!r.beheerst,'vanaf 80%: niets extra');
  ok(!r.buiten,'buiten Slimme Start: niets extra');
  ok(r.alAanBeurt,'al aan de beurt: één keer, geen dubbele');
  ok(!errs.length,'geen fouten op de pagina '+errs.join(' | '));
  await b.close(); srv.kill();
  console.log(fouten?fouten+' fout(en)':'Hoofdgedachte vaker in Slimme Start groep 7-8 werkt'); process.exit(fouten?1:0);
})();
