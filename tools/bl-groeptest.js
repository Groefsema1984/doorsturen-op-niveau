// Begrijpend Lezen · browsertest groep en niveau (Sander 25-12).
// Het kind kiest de groep één keer; elk nieuw schooljaar (vanaf 1 augustus) gaat die vanzelf een groep hoger.
// Met ouder- of schoolaccount geldt de groep van de server, ook na koppelen met een nieuwere staat op de server (keuring 16 BL233-2).
// Het niveau gaat mee, maar nooit lager dan wat het kind al haalde. Gebruik: node tools/bl-groeptest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8793','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.goto('http://127.0.0.1:8793/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(async()=>{
    const o={}, tekst=()=>(document.getElementById('blGroepVast')||{}).textContent||'';
    // Account: nergens een knop om zelf de groep te wijzigen
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3}); blAccount(); o.losKnop=!!document.getElementById('blGroep'); o.losTekst=tekst();
    B.gezin={id:'x',code:'y',naam:''}; blAccount(); o.ouderKnop=!!document.getElementById('blGroep'); o.ouderTekst=tekst();
    B.gezin={id:'x',code:'y',naam:'',via:'school'}; blAccount(); o.schoolTekst=tekst();
    B.gezin={id:'x',code:'y',naam:'',toegang:{ok:false,status:'ontkoppeld'}}; blAccount(); o.losGekoppeld=tekst();
    thuis(); o.thuisKnop=!!document.getElementById('blGroep');
    // groep van de server: hoger, lager, gelijk, ongeldig
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gezin:{id:'x',code:'y',naam:''}});
    o.hoger=blGroepVanServer('groep 6'); o.g6=[B.groep,B.niv];
    B.hoogst=4; blGroepVanServer('groep 4'); o.g4=[B.groep,B.niv];
    B.niv=5; o.zelfde=blGroepVanServer('groep 4'); o.zelfdeNiv=B.niv;
    o.leeg=blGroepVanServer(''); o.onzin=blGroepVanServer('Thuis');
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,upd:5,gezin:{id:'x',code:'y',naam:''}});
    blGzNeemOver({upd:1,klas:'groep 7'}); o.staat=[B.groep,B.niv];
    B=Object.assign(blLeeg(),{groep:5,niv:3,gezin:{id:'x',code:'y',via:'school'}});
    o.schoolVo=blGroepVanServer('klas 1 vwo',true); o.school6=blGroepVanServer('6',true)&&B.groep===6;
    // koppelen, schoolcode en synchroniseren met een nep-server; de staat op de server is nieuwer en heeft nog de oude groep
    const echt=blGzPost; let antwoord=null; blGzPost=async()=>antwoord;
    const oud={v:1,groep:5,niv:3,hoogst:3,upd:Date.now()+60000,klaar:{},vh:{},micro:{}};
    B=Object.assign(blLeeg(),{groep:0}); antwoord={id:'k1',code:'c1',naam:'',klas:'groep 7',staat:oud};
    await blKoppel('ABCD-EFGH'); o.koppel=[B.groep,B.niv];
    B=Object.assign(blLeeg(),{groep:0}); antwoord={id:'k2',code:'c2',naam:'12',klas:'groep 7',school:'X',staat:oud};
    await blSchoolInloggen('SCHOOL1'); o.schoolLogin=[B.groep,B.niv];
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gezin:{id:'k1',code:'c1',naam:''}}); antwoord={toegang:{ok:true},klas:'groep 6',staat:null};
    _blGzBezig=false; await blGzSync(); o.sync=[B.groep,B.niv];
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gezin:{id:'k1',code:'c1',naam:''}}); antwoord={toegang:{ok:true},staat:Object.assign({},oud,{klas:'groep 8'})};
    _blGzBezig=false; await blGzSync(); o.syncStaat=[B.groep,B.niv];
    blGzPost=echt;
    // nieuw schooljaar: vanaf 1 augustus vanzelf een groep hoger (zonder account)
    const d=(j,m,dag)=>new Date(j,m-1,dag,12);
    o.jaar=[blSchooljaar(d(2027,7,31)),blSchooljaar(d(2027,8,1))];
    B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3,gj:2026});
    o.juli=blNieuwSchooljaar(d(2027,7,31)); o.juliG=B.groep;
    o.aug=blNieuwSchooljaar(d(2027,8,1)); o.augG=[B.groep,B.niv,B.gj];
    o.tweede=blNieuwSchooljaar(d(2027,9,1)); o.tweedeG=B.groep;
    B=Object.assign(blLeeg(),{groep:5,niv:6,hoogst:6,gj:2026}); blNieuwSchooljaar(d(2027,8,1)); o.hoogNiv=[B.groep,B.niv];
    B=Object.assign(blLeeg(),{groep:6,niv:4,gj:2024}); blNieuwSchooljaar(d(2027,8,1)); o.drieJaar=[B.groep,B.gj];
    B.st='havo'; blNieuwSchooljaar(d(2027,9,1)); o.naKeuze=[B.groep,B.gj];
    B=Object.assign(blLeeg(),{groep:8,niv:6,gj:2026}); localStorage.setItem('opn-groep-niveau','vwo'); blNieuwSchooljaar(d(2027,8,1)); o.startscherm=[B.groep,B.st||'']; localStorage.removeItem('opn-groep-niveau');
    B=Object.assign(blLeeg(),{groep:11,niv:9,gj:2026,st:'vwo'}); blNieuwSchooljaar(d(2027,8,1)); o.klas3vwo=B.groep;
    B=Object.assign(blLeeg(),{groep:10,niv:8,gj:2026,st:'vmbo'}); blNieuwSchooljaar(d(2029,8,1)); o.vmboEind=B.groep;
    B=Object.assign(blLeeg(),{groep:5,niv:3,gezin:{id:'x',code:'y'}}); blGroepVanServer('klas 1 havo'); o.serverSt=[B.groep,B.st];
    B=Object.assign(blLeeg(),{groep:11,niv:9,gj:2026}); blNieuwSchooljaar(d(2027,8,1)); o.klas3=B.groep;
    B=Object.assign(blLeeg(),{groep:13,niv:10,gj:2026}); blNieuwSchooljaar(d(2027,8,1)); o.havo=B.groep;
    B=Object.assign(blLeeg(),{groep:5,niv:3}); blNieuwSchooljaar(d(2027,8,1)); o.zonderGj=[B.groep,B.gj];
    B=Object.assign(blLeeg(),{groep:5,niv:3,gj:2026,gezin:{id:'k1',code:'c1',naam:''}}); blNieuwSchooljaar(d(2027,8,1)); o.gekoppeld=B.groep;
    return o;
  });
  ok(!r.losKnop&&!r.ouderKnop&&!r.thuisKnop,'nergens een knop om zelf de groep te wijzigen');
  ok(/vanzelf een groep hoger/.test(r.losTekst),'zonder account: "'+r.losTekst+'"');
  ok(r.ouderTekst==='Je ouder kiest je groep.','ouderaccount: "'+r.ouderTekst+'"');
  ok(r.schoolTekst==='Je school kiest je groep.','schoolaccount: "'+r.schoolTekst+'"');
  ok(!/ouder kiest/.test(r.losGekoppeld),'ontkoppeld: geen "Je ouder kiest je groep." ('+r.losGekoppeld+')');
  ok(r.hoger&&r.g6[0]===6&&r.g6[1]===4,'server groep 6: groep 6, niveau 4 ('+r.g6+')');
  ok(r.g4[0]===4&&r.g4[1]===4,'server groep 4: niveau blijft 4, wat het kind al haalde ('+r.g4+')');
  ok(!r.zelfde&&r.zelfdeNiv===5,'zelfde groep: niveau uit de niveautoets blijft staan');
  ok(!r.leeg&&!r.onzin,'lege of onbekende groep verandert niets');
  ok(r.staat[0]===7&&r.staat[1]===5,'klas in de staat van de server wordt overgenomen ('+r.staat+')');
  ok(!r.schoolVo&&r.school6,'school: alleen groep 3 t/m 8');
  ok(r.koppel[0]===7&&r.koppel[1]===5,'koppelen met een nieuwere serverstaat: groep 7 wint ('+r.koppel+')');
  ok(r.schoolLogin[0]===7&&r.schoolLogin[1]===5,'schoolcode met een nieuwere serverstaat: groep 7 wint ('+r.schoolLogin+')');
  ok(r.sync[0]===6&&r.sync[1]===4,'synchroniseren: klas uit het antwoord wordt overgenomen ('+r.sync+')');
  ok(r.syncStaat[0]===8,'synchroniseren: klas uit de teruggestuurde staat wordt overgenomen ('+r.syncStaat+')');
  ok(r.jaar[0]===2026&&r.jaar[1]===2027,'schooljaar wisselt op 1 augustus');
  ok(!r.juli&&r.juliG===5,'31 juli: nog dezelfde groep');
  ok(r.aug&&r.augG[0]===6&&r.augG[1]===4&&r.augG[2]===2027,'1 augustus: groep 6, niveau 4 ('+r.augG+')');
  ok(!r.tweede&&r.tweedeG===6,'later in hetzelfde schooljaar: niet nog eens omhoog');
  ok(r.hoogNiv[0]===6&&r.hoogNiv[1]===6,'niveau boven de groep blijft staan ('+r.hoogNiv+')');
  ok(r.drieJaar[0]===8&&r.drieJaar[1]===2026,'drie schooljaren later zonder keuze vmbo/havo/vwo: groep 8 wacht ('+r.drieJaar+')');
  ok(r.naKeuze[0]===9,'na de keuze havo: meteen klas 1 ('+r.naKeuze+')');
  ok(r.startscherm[0]===9,'keuze van het startscherm (opn-groep-niveau): groep 8 wordt klas 1 ('+r.startscherm+')');
  ok(r.klas3===11,'klas 3 zonder schooltype: blijft staan ('+r.klas3+')');
  ok(r.klas3vwo===15,'klas 3 vwo wordt vwo 4 ('+r.klas3vwo+')');
  ok(r.vmboEind===12,'vmbo loopt door tot klas 4 en blijft daar ('+r.vmboEind+')');
  ok(r.serverSt[0]===9&&r.serverSt[1]==='havo','klas 1 havo van de server: klas 1, schooltype havo ('+r.serverSt+')');
  ok(r.havo===14,'havo 4 wordt havo 5 ('+r.havo+')');
  ok(r.zonderGj[0]===5&&r.zonderGj[1]===2027,'oude stand zonder schooljaar: alleen het schooljaar onthouden ('+r.zonderGj+')');
  ok(r.gekoppeld===5,'gekoppeld: de server bepaalt de groep, BL schuift niet zelf');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nGroep en niveau Begrijpend Lezen werken'); process.exit(fouten?1:0);
})();
