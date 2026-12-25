// Begrijpend Lezen · browsertest groep en niveau (Sander 25-12): net als bij Rekenen.
// Zonder account kiest het kind zelf een andere groep. Met ouder- of schoolaccount niet: dan geldt de groep van de ouder
// of de school, ook als die later verandert. Het niveau gaat mee, maar nooit lager dan wat het kind al haalde.
// Gebruik: node tools/bl-groeptest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8793','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.goto('http://127.0.0.1:8793/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(()=>{
    const o={};
    // zonder account: knop Andere groep (onder Account)
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3}); blAccount();
    o.losKnop=!!document.getElementById('blGroep'); o.losVast=!!document.getElementById('blGroepVast');
    // ouderaccount: geen knop, wel uitleg
    B.gezin={id:'x',code:'y',naam:''}; blAccount();
    o.ouderKnop=!!document.getElementById('blGroep'); o.ouderTekst=(document.getElementById('blGroepVast')||{}).textContent||'';
    // schoolaccount
    B.gezin={id:'x',code:'y',naam:'',via:'school'}; blAccount();
    o.schoolTekst=(document.getElementById('blGroepVast')||{}).textContent||'';
    // ouder zet groep hoger: groep en niveau gaan mee
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gezin:{id:'x',code:'y',naam:''}});
    o.hoger=blGroepVanServer('groep 6'); o.g6=[B.groep,B.niv];
    // ouder zet groep lager: niveau niet onder wat het kind haalde
    B.hoogst=4; blGroepVanServer('groep 4'); o.g4=[B.groep,B.niv];
    // zelfde groep: niets verandert (ook niet een niveau dat het kind met de niveautoets haalde)
    B.niv=5; o.zelfde=blGroepVanServer('groep 4'); o.zelfdeNiv=B.niv;
    // ongeldige of lege groep: niets
    o.leeg=blGroepVanServer(''); o.onzin=blGroepVanServer('Thuis');
    // groep uit de staat van de server (synchroniseren)
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,upd:5,gezin:{id:'x',code:'y',naam:''}});
    blGzNeemOver({upd:1,klas:'groep 7'}); o.sync=[B.groep,B.niv,!!B.gezin];
    // school: alleen groep 3 t/m 8
    B=Object.assign(blLeeg(),{groep:5,niv:3,gezin:{id:'x',code:'y',via:'school'}});
    o.schoolVo=blGroepVanServer('klas 1 vwo',true); o.school6=blGroepVanServer('6',true)&&B.groep===6;
    return o;
  });
  ok(r.losKnop&&!r.losVast,'zonder account: knop Andere groep');
  ok(!r.ouderKnop&&/ouder/.test(r.ouderTekst),'ouderaccount: geen knop, wel "'+r.ouderTekst+'"');
  ok(/school/.test(r.schoolTekst),'schoolaccount: "'+r.schoolTekst+'"');
  ok(r.hoger&&r.g6[0]===6&&r.g6[1]===4,'ouder zet groep 6: groep 6, niveau 4 ('+r.g6+')');
  ok(r.g4[0]===4&&r.g4[1]===4,'ouder zet groep 4: niveau blijft 4, wat het kind al haalde ('+r.g4+')');
  ok(!r.zelfde&&r.zelfdeNiv===5,'zelfde groep: niveau uit de niveautoets blijft staan');
  ok(!r.leeg&&!r.onzin,'lege of onbekende groep verandert niets');
  ok(r.sync[0]===7&&r.sync[1]===5&&r.sync[2],'groep van de server bij synchroniseren wordt overgenomen ('+r.sync+')');
  ok(!r.schoolVo&&r.school6,'school: alleen groep 3 t/m 8');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nGroep en niveau Begrijpend Lezen werken'); process.exit(fouten?1:0);
})();
