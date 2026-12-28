// Begrijpend Lezen · Slimme Start-blok van 10 minuten (Sander 25-12), zoals in de andere vakken: is een tekst of herhaling
// klaar en loopt de tijd nog, dan één knop Verder lezen (na herhalen een nieuwe tekst), geen weg naar het overzicht of andere
// vakken, wel Stoppen. Is de tijd om, dan één knop naar deel 2 (verder=1) of terug met slimklaar=1 (weekvinkje).
// Zonder Slimme Start verandert er niets. Gebruik: node tools/bl-slimbloktest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
(async()=>{
  const srv=spawn('python3',['-m','http.server','8797','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:900,height:1000}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
  await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
  await p.addInitScript(()=>{ if(!localStorage.getItem('opn-bl')) localStorage.setItem('opn-bl',JSON.stringify({v:1,groep:5,niv:3,hoogst:3,klaar:{},vh:{},micro:{},dagen:[],toets:[]})) });
  await p.goto('http://127.0.0.1:8797/begrijpend-lezen/index.html?schil=1&slim=10&deel=herhaal&volgend=Rekenen'); await p.waitForTimeout(1500);
  // een tekst of herhaling meteen afmaken (de vragen zelf slaan we over)
  await p.evaluate(()=>{ window.RONDE=(m)=>{ if(m==='herhaal'){ SES={modus:'herhaal',rij:[{q:{vorm:'mc'}},{q:{vorm:'mc'}}],i:2,goed:2,vormen:[],extra:null} }
      else { const t=BL_TEKSTEN.find(x=>!x.toets&&!x.instap&&x.niv===3&&B.klaar[x.id]==null); startTekst(t,true); SES.geschreven=true; SES.i=SES.rij.length; SES.goed=2 }
      volgende(); const k=document.getElementById('opnSlimVerder'), a=k&&k.querySelector('a');
      return { knop:!!k, tekst:k?k.textContent:'', href:a?a.getAttribute('href'):'', thuis:!!(document.getElementById('blThuis')||{}).offsetParent } } });
  let r=await p.evaluate(()=>RONDE('herhaal'));
  ok(r.knop&&/Verder lezen/.test(r.tekst)&&/nieuwe tekst/.test(r.tekst),'herhaling klaar, tijd over: knop "Verder lezen" met een nieuwe tekst');
  ok(!r.thuis,'tijdens het blok geen knop naar het overzicht');
  ok(await p.evaluate(()=>{ const s=[...document.querySelectorAll('#opnSlimVerder button')].find(x=>x.textContent==='Stoppen'); return !!s&&!!s.offsetParent }),'kleine knop Stoppen staat erbij');
  await p.evaluate(()=>document.querySelector('#opnSlimVerder button').click()); await p.waitForTimeout(200);
  ok(await p.evaluate(()=>!!document.querySelector('#blNaarVragen, #blVkVerder')),'verder: een nieuwe tekst om te lezen');
  r=await p.evaluate(()=>RONDE('tekst'));
  ok(r.knop&&/Goed bezig/.test(r.tekst)&&!r.thuis,'na een tekst gaat het gewoon door tot de tijd om is');
  ok(await p.evaluate(()=>!!document.querySelector('[data-kies]')),'zelf de volgende tekst kiezen mag wel');
  // B1: zelf kiezen na de tijd start geen nieuwe tekst (keuring 16)
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()-1)); document.querySelector('[data-kies]').click();
    const kd=document.querySelectorAll('#opnSlimVerder'); return !document.querySelector('#blNaarVragen, #blVkVerder')&&kd.length===1&&/deel 2/.test(kd[0].textContent) }),'zelf kiezen na de tijd: geen nieuwe tekst, maar de knop naar deel 2');
  ok(await p.evaluate(()=>{ document.querySelector('[data-kies]').click(); return document.querySelectorAll('#opnSlimVerder').length===1&&!document.querySelector('#blNaarVragen, #blVkVerder') }),'nog een keer kiezen: nog steeds één kader, geen tekst');
  // B2: minder dan 3 minuten over en niets te herhalen: geen nieuwe hele tekst, meteen de knop naar deel 2
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+120000)); document.getElementById('opnSlimVerder').remove(); blSlimNaRonde({modus:'tekst'});
    const lang=t=>(t.al||[]).flat().join(' ').split(/\s+/).length+15*(t.vragen||[]).length, open=BL_TEKSTEN.filter(t=>!t.toets&&!t.instap&&t.niv===B.niv&&B.klaar[t.id]==null), min=Math.min(...open.map(lang));
    const her=teHerhalen().length; let gestart=null; const o=startTekst; startTekst=(t,d)=>{ gestart=t; return o(t,d) };
    document.querySelector('#opnSlimVerder button').click(); startTekst=o;
    return her===0&&!!gestart&&lang(gestart)===min&&lang(gestart)<lang(blVolgendeTekst()||gestart)+1 }),'nog 2 minuten over: de kortste open tekst, zodat het blok tot de 10 minuten doorloopt');
  r=await p.evaluate(()=>RONDE('tekst'));
  // B3: Alle vakken in de kop stopt het blok (anders later een vinkje zonder blok)
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+600000)); sessionStorage.setItem('opn-slim-deel','herhaal'); blAppKop(); const a=document.querySelector('.app-kop a'); if(!a||!a.onclick) return false;
    a.onclick(); const leeg=!sessionStorage.getItem('opn-slim-tot')&&!sessionStorage.getItem('opn-slim-deel'); sessionStorage.setItem('opn-slim-tot',String(Date.now()+600000)); sessionStorage.setItem('opn-slim-deel','herhaal'); sessionStorage.setItem('opn-slim-volgend','Rekenen'); return leeg }),'Alle vakken in de kop wist de Slimme Start');
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+30000)); document.getElementById('opnSlimVerder').remove(); blSlimNaRonde({modus:'tekst'}); return /Nog even/.test(document.getElementById('opnSlimVerder').textContent) }),'onder een minuut: "Nog even" in plaats van "Nog 1 min"');
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()-1)); document.querySelector('#opnSlimVerder button').click(); const k=document.getElementById('opnSlimVerder'); return !!document.querySelector('.bl-klaar')&&!!k&&!!k.querySelector('a') }),'Verder lezen na de tijd: geen nieuwe tekst, maar de knop naar deel 2');
  await p.evaluate(()=>sessionStorage.setItem('opn-slim-tot',String(Date.now()-1000)));
  r=await p.evaluate(()=>RONDE('tekst'));
  ok(r.knop&&/deel 2: Rekenen/.test(r.tekst)&&/verder=1/.test(r.href),'tijd om: grote knop door naar deel 2');
  await p.evaluate(()=>sessionStorage.removeItem('opn-slim-volgend'));
  r=await p.evaluate(()=>RONDE('tekst'));
  ok(r.knop&&/klaar/.test(r.tekst)&&/slimklaar=1/.test(r.href)&&!/verder=1/.test(r.href),'laatste deel klaar: terug met slimklaar=1 (weekvinkje)');
  await p.evaluate(()=>['opn-slim-tot','opn-slim-deel','opn-slim-volgend'].forEach(k=>sessionStorage.removeItem(k)));
  r=await p.evaluate(()=>RONDE('herhaal'));
  ok(!r.knop&&r.thuis,'zonder Slimme Start: einde zoals altijd');
  ok(await p.evaluate(()=>{ sessionStorage.setItem('opn-slim-tot',String(Date.now()+300000)); blSlimBalk(); const k=document.getElementById('opnSlim'); return !!k&&!k.hidden&&getComputedStyle(k).position!=='fixed'&&k.previousElementSibling===document.querySelector('.app-kop') }),'klokje als strook onder de kop, niet zwevend: dekt geen antwoord af (melding 25-12)');
  // Zelf gekozen onderwerp (Sander 28-12, alle vakken): verder lezen blijft bij het onderwerp dat het kind koos
  ok(await p.evaluate(()=>{ const B0=B; B=Object.assign(blLeeg(),{groep:5,niv:3,hoogst:3});
    const rij=BL_TEKSTEN.filter(t=>!t.toets&&!t.instap&&!t.nieuws&&t.niv===3), themas=[...new Set(rij.map(t=>t.thema))];
    const [a,c]=themas, inA=rij.filter(t=>t.thema===a), inC=rij.filter(t=>t.thema===c);
    B.klaar[inA[0].id]=3; B.klaar[inC[0].id]=3;   // twee onderwerpen begonnen; het kind las net een tekst uit onderwerp c
    const zelf=blVolgendeTekst({modus:'tekst',tekst:inC[0]}), zonder=blVolgendeTekst(); B=B0;
    return !!zelf&&zelf.thema===c&&!!zonder&&zonder.thema===a }),'verder lezen blijft bij het zelf gekozen onderwerp (zonder keuze: het eerste begonnen onderwerp)');
  // ?vg= naar het startscherm: 6e veld = aantal antwoorden (de verdeling van de Slimme Start stuurt pas bij na 20, doorsturen 281)
  ok(await p.evaluate(()=>{ const v0=B.vh; B.vh={'a':{g:3,t:5},'b':{g:10,t:17}}; const u=blStartUrl(); B.vh=v0; const m=u.match(/vg=([^&]*)/); const f=m?decodeURIComponent(m[1]).split('~'):[];
    return f[0]==='lezen'&&f.length===6&&f[5]==='22' }),'startscherm krijgt het aantal antwoorden als 6e veld van vg');
  ok(!errs.length,'geen scriptfouten'+(errs.length?': '+errs.slice(0,2).join(' | '):''));
  await b.close(); srv.kill(); console.log(fouten?fouten+' fout(en)':'Begrijpend Lezen: Slimme Start-blok gaat door tot de tijd om is'); process.exit(fouten?1:0);
})();
