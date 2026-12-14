// Begrijpend Lezen · browsertest frustratie-noodrem (platformadvies 12-12, V5) en dossier x.lg.
// Ook de vergelijkbare opgave fout: deze deelvaardigheid niet nog eens in deze ronde, over 2 dagen terug, en eerst een
// korte tekst met een deelvaardigheid die het kind al goed kan. Gebruik: node tools/bl-noodremtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8791','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.goto('http://127.0.0.1:8791/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4}); B.vh.signaal={g:9,t:10,stap:3,due:0};
    const tekst=BL_TEKSTEN.find(t=>!t.toets&&t.niv===4&&t.vragen.some(q=>q.vh!=='signaal'&&isKeuze(q.vorm)));
    startTekst(tekst,true);
    const i=SES.rij.findIndex(x=>x.q.vh!=='signaal'); SES.i=i; volgende(); const vh=SES.item.q.vh;
    SES.poging=2; afronden(false,vh,'<div class="k-fb fout">fout</div>');
    const extra=!!document.getElementById('blExtra'), eerst=!document.querySelector('.bl-noodrem');
    document.getElementById('blExtra').click(); const isExtra=SES.isExtra;
    SES.poging=2; afronden(false,vh,'<div class="k-fb fout">fout</div>');
    const rem=document.querySelector('.bl-noodrem'), succes=document.getElementById('blSucces'), geenExtra=!document.getElementById('blExtra');
    const due=B.vh[vh].due-Date.now();
    if(succes) succes.click(); const succesVh=SES.item&&(SES.item.q.vh||SES.item.tekst.vh), succesKop=document.body.textContent.includes('Vergelijkbare opgave');
    // volgende vraag met dezelfde deelvaardigheid fout: geen vergelijkbare opgave meer in deze ronde
    SES.isExtra=false; SES.item={tekst,q:{vh,vorm:'mc'}}; SES.poging=2; afronden(false,vh,'<div class="k-fb fout">fout</div>'); const nogExtra=!!document.getElementById('blExtra');
    return {extra,eerst,isExtra,rem:rem?rem.textContent:'',succes:!!succes,geenExtra,due,succesVh,succesKop,nogExtra,lg:blDossierVak()};
  });
  ok(r.extra&&r.eerst,'eerste fout: wel een vergelijkbare opgave, nog geen noodrem');
  ok(r.isExtra&&/Even iets anders/.test(r.rem),'vergelijkbare opgave ook fout: noodrem-tekst');
  ok(r.succes&&r.geenExtra,'knop "Een korte tekst die je al kunt", geen nieuwe vergelijkbare opgave');
  ok(r.due>1.9*864e5&&r.due<2.1*864e5,'deze deelvaardigheid komt over 2 dagen terug');
  ok(r.succesVh==='signaal'&&r.succesKop,'succestekst komt uit de sterkste deelvaardigheid ('+r.succesVh+','+r.succesKop+')');
  ok(!r.nogExtra,'in deze ronde geen vergelijkbare opgave meer voor die deelvaardigheid');
  ok(r.lg&&r.lg.x&&typeof r.lg.x.lg==='number','dossier stuurt x.lg (gelezen teksten)');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nNoodrem Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
