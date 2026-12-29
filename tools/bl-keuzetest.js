// Begrijpend Lezen · browsertest: zelf kiezen wat je hierna leest (uit drie onderwerpen) en de boekentip bij de vrije leestekst
// (adviesrapport 22-12, punt 4). De keuze en de tip worden niet bewaard.
// Gebruik: node tools/bl-keuzetest.js [schermafbeelding.png] (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8796','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:1000}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.addInitScript(()=>{ if(!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:5,niv:3,hoogst:3,klaar:{},vh:{},micro:{},dagen:[],toets:[]})) });
  await p.goto('http://127.0.0.1:8796/begrijpend-lezen/index.html'); await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{
    const uit={};
    const reeks=th=>BL_TEKSTEN.filter(x=>!x.toets&&!x.instap&&x.thema===th&&x.niv===3).sort((a,b)=>a.nr-b.nr);
    const th=BL_THEMAS.find(t=>reeks(t.id).length>=2).id, [t1,t2]=reeks(th);
    const rond=t=>{ startTekst(t,true); SES.geschreven=true; SES.i=SES.rij.length; SES.goed=SES.rij.length; volgende() };   // goed gelezen: anders zakt het niveau (leerroute 28-12)
    const knoppen=()=>[...document.querySelectorAll('[data-kies]')].map(k=>({id:k.dataset.kies,tekst:k.textContent,th:BL_TEKSTEN.find(x=>x.id===k.dataset.kies).thema}));
    const sleutels=()=>Object.keys(JSON.parse(localStorage.getItem('opn-bl'))).filter(k=>k!=='vk').sort().join(',');   // vk = voorkennis gelezen, bestond al
    rond(t1); const k1=knoppen(); uit.drie=k1.length===3; uit.eersteVerder=k1[0]&&k1[0].id===t2.id&&/Verder/.test(k1[0].tekst);
    uit.andereThemas=k1.slice(1).every(k=>k.th!==th)&&new Set(k1.map(k=>k.th)).size===3;
    uit.ongelezen=k1.every(k=>JSON.parse(localStorage.getItem('opn-bl')).klaar[k.id]==null);
    const voor=sleutels(); const keus=k1[2]; document.querySelector(`[data-kies="${keus.id}"]`).click();
    const vk=document.querySelector('#blVkVerder'); if(vk) vk.click(); const lb=document.querySelector('#blLeesKlaar, #blStartVragen'); uit.start=(SES&&SES.tekst&&SES.tekst.id===keus.id)||document.body.textContent.includes(BL_TEKSTEN.find(x=>x.id===keus.id).titel); uit.nietsBewaard=sleutels()===voor&&!localStorage.getItem('opn-bl').includes('kies');
    // laatste tekst van een onderwerp: drie andere onderwerpen
    reeks(th).slice(0,-1).forEach(t=>rond(t)); rond(reeks(th).slice(-1)[0]); const k2=knoppen();
    uit.laatste=k2.length===3&&k2.every(k=>k.th!==th)&&!k2.some(k=>/Verder/.test(k.tekst));
    // kennisreeks: na een tekst over water wijzen links naar Topo en Geschiedenis (groep 5), met alleen de groep erbij
    const kv=()=>[...document.querySelectorAll('.bl-kennislink')].map(a=>a.getAttribute('href'));
    const voorK=localStorage.getItem('opn-bl'); rond(reeks('water')[0]); const kw=kv();
    uit.kennis=kw.length===2&&kw.some(h=>h==='https://topoopniveau.nl/?groep=5')&&kw.some(h=>h==='https://geschiedenisopniveau.nl/?groep=5');
    rond(reeks('verhalen')[0]); uit.kennisNiet=kv().length===0;
    uit.kennisBereik=BL_TEKSTEN.filter(t=>!t.toets&&!t.instap).every(t=>kennisVakken(t).every(v=>/^https:\/\/([a-z]+opniveau\.nl|op-niveau\.nl\/[a-z-]+)\/\?groep=\d+$/.test(v.url)));
    { const g0=B.groep; B.groep=15; const kb=kennisVakken({thema:'rechtsstaat',niv:10}); B.groep=17; const k6=kennisVakken({thema:'recht',niv:12}); B.groep=g0;
      uit.kennisKlas=kb.length===1&&/op-niveau\.nl\/burgerschap\/\?groep=12$/.test(kb[0].url)&&k6.length===1&&/groep=14$/.test(k6[0].url) }
    uit.kennisNietBewaard=!/topoopniveau|kennis/.test(localStorage.getItem('opn-bl'));
    // nieuws van de maand: kaart bovenaan voor de eigen leesband, na de houdbaarheidsdatum weg (datum hier vastgezet, zodat de test niet verloopt)
    const nws=BL_TEKSTEN.filter(t=>t.nieuws); nws.forEach(t=>t.tot='2999-12-31'); thuis();
    const nk=document.querySelector('#blNieuws'), eigen=nws.find(t=>t.band.includes(3));
    uit.nieuws=!!nk&&!!eigen&&nk.textContent.includes(eigen.titel); if(nk) nk.click(); uit.nieuwsStart=(SES&&SES.tekst&&SES.tekst.id===eigen.id)||!!document.querySelector('#blLeesKlaar, #blStartVragen, .bl-tekst');
    SES=null; nws.forEach(t=>t.tot='2000-01-01'); thuis(); uit.nieuwsWeg=!document.querySelector('#blNieuws')&&!BL_TEKSTEN.some(t=>t.nieuws);
    thuis(); const cl=document.querySelector('.bl-clib'); uit.clib=!!cl&&/groep 5 passen ongeveer bij CLIB 5\./.test(cl.textContent)&&/indicatie/.test(cl.textContent);
    uit.clibReeks=[1,2,6,7,12].map(clibNiveau).join('|')==='CLIB Start en 3|CLIB 4|CLIB 8|CLIB Plus|CLIB Plus';
    // vrije leestekst met boekentip uit de eigen groep (groep 5 = midden)
    vrijeTekst(); const tip=document.querySelector('.bl-boektip'); uit.tip=!!tip;
    uit.tipBand=!!tip&&BL_BOEKEN.midden.some(([t])=>tip.textContent.includes(t));
    const voorTip=localStorage.getItem('opn-bl'); document.querySelector('#blMeerBoeken').click();
    uit.lijst=!!document.querySelector('.bl-boeken'); uit.tipNietBewaard=!/Boekentip|bl-boektip/.test(voorTip);
    return uit;
  });
  ok(r.drie,'na een tekst staan er drie keuzes');
  ok(r.eersteVerder,'is het onderwerp niet af, dan is de volgende tekst de eerste keuze');
  ok(r.andereThemas,'de andere twee keuzes zijn andere onderwerpen, alle drie verschillend');
  ok(r.ongelezen,'alleen teksten die het kind nog niet las');
  ok(r.start,'een keuze start die tekst');
  ok(r.nietsBewaard,'de keuze zelf wordt niet bewaard');
  ok(r.laatste,'na de laatste tekst van een onderwerp: drie andere onderwerpen');
  ok(r.kennis,'na een tekst over water: links naar Topo en Geschiedenis met de groep');
  ok(r.kennisNiet,'bij een verhaal geen link naar een ander vak');
  ok(r.kennisBereik,'alle links gaan naar een vaksite van Op Niveau, met alleen de groep erbij');
  ok(r.kennisKlas,'havo/vwo-bovenbouw gaat als leerjaar naar het vak (vwo 4 = klas 4 = 12, vwo 6 = 14)');
  ok(r.kennisNietBewaard,'de links worden niet bewaard');
  ok(r.nieuws,'nieuws van de maand staat bovenaan voor de eigen leesband');
  ok(r.nieuwsStart,'de nieuwskaart start de nieuwstekst');
  ok(r.nieuwsWeg,'na de houdbaarheidsdatum is de nieuwstekst weg');
  ok(r.clib&&r.clibReeks,'het overzicht noemt voor ouders het CLIB-niveau als indicatie');
  ok(r.tip&&r.tipBand,'bij de vrije leestekst staat een boekentip voor de eigen groep');
  ok(r.lijst,'"Meer boekentips" opent de lijst');
  ok(r.tipNietBewaard,'de boekentip wordt niet bewaard');
  ok(!errs.length,'geen fouten in de pagina '+errs.join(' | '));
  if(process.argv[2]) await p.screenshot({path:process.argv[2]});
  await b.close(); srv.kill();
  console.log(fouten?`\n${fouten} fout(en)`:'\nZelf kiezen, kennislinks, nieuws, CLIB en boekentip Begrijpend Lezen werken'); process.exit(fouten?1:0);
})();
