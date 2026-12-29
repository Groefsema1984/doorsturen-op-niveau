// Begrijpend Lezen · browsertest uitlegfilmpjes (bl-films.js). Met een nagemaakte films.json en koppeling.json,
// zodat de test niet van de echte filmpjes afhangt. Gebruik: node tools/bl-filmtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
const FILMS=[{id:'b5-verwijswoorden',vak:'lezen',groep:5,titel:'Verwijswoorden'},{id:'b6-signaalwoorden',vak:'lezen',groep:6,titel:'Signaalwoorden'},
  {id:'b8-tekstdoel',vak:'lezen',groep:8,titel:'Tekstdoel'},{id:'g3-splitsen',vak:'rekenen',groep:3,titel:'Splitsen'}];
const KOP={lezen:{'b5-verwijswoorden':['niv3.verwijzen','niv4.verwijzen'],'b6-signaalwoorden':['niv3.signaal','niv4.signaal'],'b8-tekstdoel':['examen.tekstdoel']},rekenen:{'g3-splitsen':['G01.splitsen']}};
(async()=>{
  const srv=spawn('python3',['-m','http.server','8792','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[], extern=[]; p.on('pageerror',e=>errs.push(e.message));
  p.on('request',r=>{ if(!r.url().startsWith('http://127.0.0.1')&&!r.url().startsWith('https://media.op-niveau.nl/')) extern.push(r.url()) });
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/uitleg\/films\/films\.json/,r=>r.fulfill({contentType:'application/json',body:JSON.stringify(FILMS)}));
  await p.route(/uitleg\/films\/koppeling\.json/,r=>r.fulfill({contentType:'application/json',body:JSON.stringify(KOP)}));
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.goto('http://127.0.0.1:8792/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  const r=await p.evaluate(async()=>{
    localStorage.removeItem('opn-films-begrijpend-lezen');
    B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4}); blBewaar(); thuis(); await new Promise(r=>setTimeout(r,300));
    const knop=document.getElementById('blFilms'), knopTekst=knop?knop.textContent:'';
    const tekst=BL_TEKSTEN.find(t=>!t.toets&&t.niv===4&&t.vragen.filter(q=>q.vh==='signaal').length>=2)||BL_TEKSTEN.find(t=>!t.toets&&t.niv===4&&t.vragen.some(q=>q.vh==='signaal'));
    startTekst(tekst,true);
    const i=SES.rij.findIndex(x=>x.q.vh==='signaal'); SES.i=i; volgende();
    SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    const na1=!!document.querySelector('.bl-filmkaart');
    document.getElementById('blExtra').click();
    SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    const kaart=document.querySelector('.bl-filmkaart'), kaartTekst=kaart?kaart.textContent:'', noodrem=!!document.querySelector('.bl-noodrem');
    // tweede keer vandaag: geen kaartje
    startTekst(tekst,true); SES.i=i; volgende();
    SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>'); SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    const nogEens=!!document.querySelector('.bl-filmkaart');
    // opnieuw na een dag: wel, en "Probeer er nu zelf een" opent de vergelijkbare opgave
    filmLocalZet(x=>{ x.a={} });
    startTekst(tekst,true); SES.i=i; volgende();
    SES.poging=1; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    SES.i=i; volgende(); SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    const k2=document.querySelector('.bl-filmkaart:last-child'), vid=k2&&k2.querySelector('video.bl-filmvideo[poster]'), geenKnopVooraf=!!vid&&!k2.querySelector('.bl-filmna:not([hidden])');
    const src=vid?vid.querySelector('source').getAttribute('src'):'', vtt=vid?vid.querySelector('track').getAttribute('src'):'';
    if(vid) vid.dispatchEvent(new Event('play'));
    const probeer=k2&&k2.querySelector('.bl-filmna:not([hidden]) button'); if(probeer) probeer.click();
    const naProbeer=geenKnopVooraf&&!document.getElementById('blFilmLaag')&&SES.isExtra;
    // bibliotheek
    thuis(); document.getElementById('blFilms').click();
    const bieb=document.body.textContent, tegels=document.querySelectorAll('.bl-filmtegel video[data-uitleg]').length, eersteRij=document.querySelector('.bl-filmrij video[data-uitleg]').dataset.uitleg;
    const open=!!document.querySelector('.bl-filmtegel video[poster]'), dicht=!document.getElementById('blFilmLaag');
    const opslag=Object.keys(localStorage).filter(k=>/film/.test(k));
    return {knop:!!knop,knopTekst,na1,kaartTekst,noodrem,nogEens,src,vtt,naProbeer,bieb:/Kijk hoe het werkt/.test(bieb),tegels,eersteRij,open,dicht,opslag};
  });
  ok(r.knop&&/Uitlegfilmpjes/.test(r.knopTekst),'knop Uitlegfilmpjes op het beginscherm');
  ok(!r.na1,'na 1 fout nog geen kaartje');
  ok(/Uitlegfilmpje/.test(r.kaartTekst)&&/Signaalwoorden/.test(r.kaartTekst)&&/verbanden/.test(r.kaartTekst),'na 2 fouten op hetzelfde leerdoel: kaartje met één zin uitleg en de juiste film');
  ok(r.noodrem,'de noodrem werkt nog naast het kaartje');
  ok(!r.nogEens,'hoogstens 1x per dag per leerdoel');
  ok(r.src==='https://media.op-niveau.nl/uitleg/films/lezen/b6-signaalwoorden.mp4'&&/\.vtt$/.test(r.vtt),'filmpje meteen als beeld in het kaartje, met ondertitels van media.op-niveau.nl/uitleg/films ('+r.src+')');
  ok(r.naProbeer,'na afspelen verschijnt "Probeer er nu zelf een" en opent de vergelijkbare opgave');
  ok(r.bieb&&r.tegels===3&&r.eersteRij==='b6-signaalwoorden','bibliotheek: alleen BL-films, eigen niveau (groep 6) bovenaan');
  ok(r.open&&r.dicht,'bibliotheek: filmpjes meteen als beeld, geen venster');
  ok(r.opslag.length===1&&r.opslag[0]==='opn-films-begrijpend-lezen','alleen localStorage opn-films-begrijpend-lezen');
  ok(!extern.length,'niets naar buiten (behalve onze eigen media-site) '+extern.join(' '));
  // zonder films (nog niet live of offline): geen knop en geen fouten
  const p2=await b.newPage(); p2.on('pageerror',e=>errs.push(e.message));
  await p2.route(/supabase|google|unsplash/,r=>r.abort()); await p2.route(/uitleg\/films\//,r=>r.fulfill({status:404,body:''}));
  await p2.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p2.goto('http://127.0.0.1:8792/begrijpend-lezen/index.html'); await p2.waitForTimeout(1000);
  const geen=await p2.evaluate(async()=>{ B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4}); thuis(); await new Promise(r=>setTimeout(r,300)); return !document.getElementById('blFilms')&&FILMS===false });
  ok(geen,'zonder films: geen knop, geen kaartje');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nUitlegfilmpjes Begrijpend Lezen werken'); process.exit(fouten?1:0);
})();
