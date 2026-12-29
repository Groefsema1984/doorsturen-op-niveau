// Begrijpend Lezen · filmpjes terug in de app (Sander 29-12, "Ja, alle drie"): kijkvraag na het filmpje, bij een fout
// "Kijk terug vanaf m:ss", en in het herhalen het filmpje als hulp achter een knop (1x per dag per leerdoel).
// Met een nagemaakte films.json en koppeling.json. Gebruik: node tools/bl-kijkvraagtest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
const FILMS=[{id:'b6-signaalwoorden',vak:'lezen',groep:6,titel:'Signaalwoorden',vragen:['Welk signaalwoord geeft een reden?|want|maar|daarna|22|Want geeft een reden.','kapot|zonder|genoeg']}];
const KOP={lezen:{'b6-signaalwoorden':['niv3.signaal','niv4.signaal']}};
(async()=>{
  const srv=spawn('python3',['-m','http.server','8793','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/uitleg\/films\/films\.json/,r=>r.fulfill({contentType:'application/json',body:JSON.stringify(FILMS)}));
  await p.route(/uitleg\/films\/koppeling\.json/,r=>r.fulfill({contentType:'application/json',body:JSON.stringify(KOP)}));
  await p.route(/uitleg\/films\/lezen\//,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.goto('http://127.0.0.1:8793/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>kvVragen(FILMS.perId['b6-signaalwoorden']).length===1),'kapotte vraagregel wordt overgeslagen, goede wordt gelezen');
  // kijkvraag na het uitkijken (bibliotheek-tegel)
  const r=await p.evaluate(async()=>{ localStorage.removeItem('opn-films-begrijpend-lezen'); B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4}); blBewaar(); filmBibliotheek();
    const v=document.querySelector('video[data-uitleg="b6-signaalwoorden"]'); v.dispatchEvent(new Event('ended'));
    const blok=v.parentNode.querySelector('.bl-kijkvraag'), opties=blok?[...blok.querySelectorAll('.bl-kvoptie')]:[];
    const vraag=blok?blok.querySelector('.bl-kvvraag').textContent:'';
    const fout=opties.find(o=>!/want/.test(o.textContent)); fout.click();
    const fb=blok.querySelector('.bl-kvfb').textContent, terug=blok.querySelector('#blKvTerug');
    const goedGemarkeerd=opties.some(o=>/want/.test(o.textContent)&&o.classList.contains('goed')), dicht=opties.every(o=>o.disabled);
    v.dispatchEvent(new Event('ended')); const een=v.parentNode.querySelectorAll('.bl-kijkvraag').length;
    return {vraag,n:opties.length,fb,terug:terug?terug.textContent:'',goedGemarkeerd,dicht,een} });
  ok(r.vraag==='Welk signaalwoord geeft een reden?'&&r.n===3,'na het filmpje: kijkvraag met 3 keuzes');
  ok(/Het goede antwoord is: want/.test(r.fb)&&r.goedGemarkeerd&&r.dicht,'fout: goede antwoord en uitleg, keuzes dicht');
  ok(r.terug==='Kijk terug vanaf 0:22','fout: knop "Kijk terug vanaf 0:22"');
  ok(r.een===1,'nog een keer uitgekeken: geen tweede kijkvraag eronder');
  // in het venster (filmOpen) ook, en "Probeer er nu zelf een" pas na het antwoord (keuring 16)
  const w=await p.evaluate(()=>{ const x=document.createElement('button'); x.id='blExtra'; x.hidden=true; document.body.appendChild(x);
    filmOpen('b6-signaalwoorden',true); const zie=()=>{ const k=document.getElementById('blFilmProbeer'); return !!k&&k.offsetParent!==null };
    const v=document.querySelector('#blFilmLaag video'); v.dispatchEvent(new Event('play')); const voorAf=zie();
    v.dispatchEvent(new Event('ended')); const vraag=!!document.querySelector('#blFilmLaag .bl-kijkvraag'), naAf=zie();
    document.querySelector('#blFilmLaag .bl-kvoptie').click(); const naAntw=zie(); filmSluit(); x.remove(); return {voorAf,vraag,naAf,naAntw} });
  ok(w.vraag,'ook in het filmvenster een kijkvraag');
  ok(!w.voorAf&&!w.naAf,'venster: geen "Probeer er nu zelf een" voor de kijkvraag beantwoord is');
  ok(w.naAntw,'venster: "Probeer er nu zelf een" na het antwoord');
  // kaartje in de pagina: .bl-filmna ook pas na het antwoord
  const k=await p.evaluate(()=>{ const d=document.createElement('div'); d.innerHTML=filmVideo(FILMS.perId['b6-signaalwoorden'])+'<p class="bl-filmna" hidden><button>Probeer</button></p>'; document.getElementById('app').appendChild(d);
    const v=d.querySelector('video'), na=d.querySelector('.bl-filmna'); v.dispatchEvent(new Event('play')); const naPlay=!na.hidden;
    v.dispatchEvent(new Event('ended')); const naEind=!na.hidden; d.querySelector('.bl-kvoptie').click(); const naAntw=!na.hidden; d.remove(); return {naPlay,naEind,naAntw} });
  ok(!k.naPlay&&!k.naEind&&k.naAntw,'kaartje: "Probeer er nu zelf een" pas na het antwoord');
  // herhalen: fout = filmpje als hulp achter een knop, 1x per dag
  const h=await p.evaluate(()=>{ localStorage.removeItem('opn-films-begrijpend-lezen'); B=Object.assign(blLeeg(),{groep:6,niv:4,hoogst:4}); blBewaar();
    const m=BL_MICRO.find(x=>x.vh==='signaal'&&x.niv===4); SES={modus:'herhaal',rij:[{tekst:m,q:m.q,micro:true}],i:0,goed:0,vormen:[],extra:null}; volgende();
    const voor=!!document.querySelector('.bl-filmhulp, .bl-filmkaart'); SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    const knop=document.getElementById('blFilmHulp'), beeldDicht=knop&&knop.closest('.bl-filmhulp').querySelector('.bl-filmbeeld').hidden;
    if(knop) knop.click(); const beeldOpen=!document.querySelector('.bl-filmhulp .bl-filmbeeld').hidden;
    SES={modus:'herhaal',rij:[{tekst:m,q:m.q,micro:true}],i:0,goed:0,vormen:[],extra:null}; volgende(); SES.poging=2; afronden(false,'signaal','<div class="k-fb fout">fout</div>');
    return {voor,knop:!!knop,beeldDicht,beeldOpen,tweede:!!document.getElementById('blFilmHulp')} });
  ok(!h.voor,'herhalen: eerst zonder filmpje');
  ok(h.knop&&h.beeldDicht,'herhaalvraag fout: knop "Bekijk het filmpje", filmpje nog dicht');
  ok(h.beeldOpen,'knop opent het filmpje');
  ok(!h.tweede,'zelfde leerdoel dezelfde dag: niet nog een keer');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
  await b.close(); srv.kill();
  if(fouten){ console.log(fouten+' fout(en)'); process.exit(1) }
  console.log('Begrijpend Lezen: kijkvraag en filmpje als hulp werken');
})();
