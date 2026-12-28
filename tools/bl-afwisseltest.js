// Begrijpend Lezen · browsertest: ook met een "vergelijkbare opgave" ertussen nooit drie keuzevragen achter elkaar
// (ronde 28-12: waar/niet waar, mc, extra mc, mc). Loopt alle teksten langs: bij elke vraag een fout, dan de extra opgave
// erbij, en controleert de vormen rond die plek. Gebruik: node tools/bl-afwisseltest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8797','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const ctx=await b.newContext(); const errs=[];
  await ctx.addInitScript(()=>{ if(!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl',JSON.stringify({groep:16,niv:12,hoogst:12})) });
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.goto('http://127.0.0.1:8797/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{ let n=0; const mis=[];
    for(const t of BL_TEKSTEN.filter(x=>!x.toets&&!x.examen)) for(const niv of [t.niv]){ B.niv=niv;
      const v=t.vragen.map(q=>q.vorm);
      for(let i=0;i<v.length;i++) for(let k=0;k<5;k++){ const m=kiesMicro(t.vragen[i].vh,v.slice(0,i+1),t.id,v.slice(i+1)); n++;
        const rij=v.slice(0,i+1).concat([m.q.vorm],v.slice(i+1));
        for(let j=2;j<rij.length;j++) if(isKeuze(rij[j])&&isKeuze(rij[j-1])&&isKeuze(rij[j-2])){ if(BL_MICRO.some(x=>x.vh===t.vragen[i].vh&&!isKeuze(x.q.vorm))) mis.push(t.id+' vraag '+(i+1)+': '+rij.join(',')); break } } }
    return {n,mis:[...new Set(mis)]} });
  ok(r.n>1000&&!r.mis.length,`${r.n} keer een vergelijkbare opgave gekozen, nooit drie keuzevragen op rij${r.mis.length?' · '+r.mis.slice(0,5).join(' | ')+' ('+r.mis.length+')':''}`);
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nAfwisseling met vergelijkbare opgaven klopt'); process.exit(fouten?1:0);
})();
