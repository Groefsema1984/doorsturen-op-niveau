// Begrijpend Lezen · instaptoets opnieuw (Sander 28-12, gelijk in alle vakken; regel van thread 20, zoals instapMag in Rekenen):
// met een account één keer per maand; ging het niveau de vorige keer omhoog, dan mag het meteen weer; een ouder kan het eerder
// toestaan (B.instapVrij van de server); zonder account altijd; met een account zakt het niveau nooit.
// Gebruik: node tools/bl-instapopnieuwtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8799','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:1000}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.goto('http://127.0.0.1:8799/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const D=864e5, gz={id:'k',code:'c',naam:''};
  const zie=async st=>p.evaluate(st=>{ B=Object.assign(blLeeg(),st); blNiveaus(); return {kaart:!!document.getElementById('blInstapKaart'),wacht:document.body.textContent.includes('één keer per maand opnieuw'),mag:blInstapMag().mag} },st);
  let r=await zie({groep:5,niv:5,hoogst:5,instap:{d:'x',t:Date.now()-5*D,g:5,niv:5}});
  ok(r.kaart&&r.mag,'zonder account: altijd opnieuw');
  r=await zie({groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:'x',t:Date.now()-5*D,g:5,niv:5}});
  ok(!r.kaart&&r.wacht&&!r.mag,'account, 5 dagen geleden: nog niet, met de datum');
  r=await zie({groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:'x',t:Date.now()-31*D,g:5,niv:5}});
  ok(r.kaart&&r.mag,'account, 31 dagen geleden: weer opnieuw');
  ok(await p.evaluate(()=>/nooit omlaag.*over een maand/.test((document.getElementById('blInstapKaart')||{}).textContent||'')),'account: kaart legt uit dat het niveau nooit zakt en wanneer het weer kan');
  r=await zie({groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:new Date(Date.now()-40*D).toISOString().slice(0,10),g:5,niv:5}});
  ok(r.mag,'oude uitslag zonder tijdstip: telt vanaf de datum');
  r=await zie({groep:5,niv:6,hoogst:6,gezin:gz,instap:{d:'x',t:Date.now()-2*D,g:5,niv:6,omhoog:true}});
  ok(r.kaart&&r.mag,'account, vorige keer omhoog: meteen weer');
  r=await zie({groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:'x',t:Date.now()-5*D,g:5,niv:5},instapVrij:Date.now()-D});
  ok(r.kaart&&r.mag,'ouder stond het toe na de laatste toets: meteen weer');
  r=await zie({groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:'x',t:Date.now()-5*D,g:5,niv:5},instapVrij:Date.now()-9*D});
  ok(!r.mag,'toestemming van vóór de laatste toets telt niet');
  // omhoog wordt bewaard; niet omhoog = een maand wachten; met account nooit zakken
  const u=await p.evaluate(()=>{ const gz={id:'k',code:'c',naam:''}, uit=[];
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gezin:gz,instap:{d:'x',t:Date.now()-40*864e5,g:5,niv:3}}); blInstapStart(); for(let k=0;k<3&&SES&&SES.instap&&B.instap.t<Date.now()-864e5;k++){ SES.goed=SES.rij.length; instapVerder(SES) }   // fase a en b alles goed
    uit.push([B.niv,!!B.instap.omhoog,blInstapMag().mag]);
    B=Object.assign(blLeeg(),{groep:5,niv:5,hoogst:5,gezin:gz,instap:{d:'x',t:Date.now()-40*864e5,g:5,niv:5}}); blInstapStart(); SES.goed=0; instapVerder(SES);
    uit.push([B.niv,!!B.instap.omhoog,blInstapMag().mag]); return uit });
  ok(u[0][0]>3&&u[0][1]&&u[0][2],'herhaalde instaptoets met hoger niveau: omhoog bewaard, mag meteen weer ('+u[0]+')');
  ok(u[1][0]===5&&!u[1][1]&&!u[1][2],'alles fout met account: niveau blijft 5, volgende keer over een maand ('+u[1]+')');
  // instapVrij van de server blijft bij samenvoegen
  ok(await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:5,niv:5,upd:Date.now()}); blGzNeemOver({upd:1,instapVrij:12345}); return B.instapVrij===12345 }),'toestemming van de ouder (server) blijft bij samenvoegen');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
  await b.close(); srv.kill();
  if(fouten){ console.log(fouten+' fout(en)'); process.exit(1) }
  console.log('Begrijpend Lezen: instaptoets opnieuw zoals in alle vakken');
})();
