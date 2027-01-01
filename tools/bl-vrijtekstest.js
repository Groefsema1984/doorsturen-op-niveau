// Begrijpend Lezen · wat het kind zelf typt gaat nooit naar de voorleesstem (thread 19, 1-1-2027; gelijk aan Rekenen tools/vrijtekstest.js).
// De opnames van de stemserver zijn openbaar. De test typt een eigen zin in het tekstvak (zelf een vraag schrijven en de open
// examenvraag), drukt op elke voorleesknop en kijkt of die zin ooit in een verzoek aan de stemserver staat. Ook een vaste zin uit
// de leestekst die het kind overtypt, blijft gewoon voorgelezen worden (vaste opname, gaat niet naar de server).
// Gebruik: node tools/bl-vrijtekstest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
const GEHEIM='Mijn poes Saffie woont in de Lindelaan';
(async()=>{
  const srv=spawn('python3',['-m','http.server','8797','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; const naarStem=[];
  p.on('pageerror',e=>errs.push(e.message));
  // Playwright: de laatst geregistreerde route wint, dus eerst alles blokkeren en dan de stemserver opvangen
  await p.route(/supabase|google|unsplash/,r=>r.abort());
  await p.route(/functions\/v1\/stem|stem2?\.op-niveau\.nl/,r=>{ naarStem.push(r.request().postData()||r.request().url()); r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}) });
  await p.goto('http://127.0.0.1:8797/begrijpend-lezen/index.html'); await p.waitForTimeout(1200);
  // 1. zelf een vraag schrijven (groep 6)
  await p.evaluate(()=>{ B=Object.assign(blLeeg(),{groep:6,niv:4,schrijf:0}); const t=BL_TEKSTEN.find(x=>!x.toets&&x.niv===4); startTekst(t,true); SES.geschreven=false; schrijf() });
  const heeftVrij=await p.evaluate(()=>!!document.querySelector('#blSchrijf.vrij'));
  ok(heeftVrij,'het tekstvak voor een eigen vraag heeft class="vrij"');
  await p.fill('#blSchrijf',GEHEIM+'?');
  const zinnen=await p.evaluate(g=>{ const uit=blZonderVrij(['Lees de tekst goed.',g+'?','Dat is '+g.toLowerCase()+'.']); return uit },GEHEIM);
  ok(zinnen.length===1&&zinnen[0]==='Lees de tekst goed.','de rem haalt elke zin met het getypte weg en laat de rest staan');
  await p.click('#blSchrijfKlaar').catch(()=>{}); await p.waitForTimeout(200);
  for(const id of ['#blVoorTekst','#blVoorVraag']) if(await p.$(id)){ await p.click(id); await p.waitForTimeout(400) }
  // 2. open examenvraag (klas 1), via de gedeelde zelfcheck
  await p.evaluate(()=>blLaadVo()); await p.evaluate(()=>{ aoedeStop(); B=Object.assign(blLeeg(),{groep:9,niv:7}); const t=(typeof BL_TEKSTEN!=='undefined'?BL_TEKSTEN:[]).find(x=>x.samKern&&x.sam); if(t) schrijfOpen(t,()=>{}) });
  const ta=await p.$('textarea[id^="zc-"]');
  if(ta){ await ta.fill(GEHEIM+'. Dat vind ik de kern.'); await p.click('[data-zc-na]').catch(()=>{}); await p.waitForTimeout(200);
    for(const id of ['#blVoorTekst','#blVoorVraag']) if(await p.$(id)){ await p.click(id); await p.waitForTimeout(400) } }
  ok(!!ta,'open vraag met tekstvak gevonden');
  // 3. direct leesVoor met het getypte erin: mag niet naar de server
  await p.evaluate(g=>{ aoedeStop(); leesVoor(['Hier staat een vaste zin.', g+'.']) },GEHEIM); await p.waitForTimeout(600);
  const lek=naarStem.filter(x=>String(x).toLowerCase().includes('saffie'));
  ok(naarStem.length>0,`de stemserver kreeg wel vaste zinnen (${naarStem.length} verzoeken)`);
  ok(!lek.length,'geen enkel verzoek aan de stemserver bevat wat het kind typte'+(lek.length?' · '+lek[0]:''));
  // 3b. een zin die letterlijk in de huidige leestekst staat en die het kind overtypt, blijft voorgelezen (keuring 16)
  const tekstZin=await p.evaluate(()=>{ const t=BL_TEKSTEN.find(x=>!x.toets&&x.niv===4); BL_VRIJ_TEKST=t; const z=t.al.flat().find(x=>x.split(' ').length>=5);
    document.querySelector('textarea').value=z; return { z, blijft: blZonderVrij([z]).length, geheim: blZonderVrij([z, 'Mijn eigen geheim is dat ik graag zwem.']).length } });
  ok(tekstZin.blijft===1,'een overgetypte zin uit de leestekst blijft voorgelezen: '+tekstZin.z);
  const aanh=await p.evaluate(()=>{ const t=BL_TEKSTEN.find(x=>!x.toets&&x.al&&x.al.flat().some(z=>/"[^"]{3,}"/.test(z)&&z.length>20)); if(!t) return null; BL_VRIJ_TEKST=t;
    const z=t.al.flat().find(z=>/"[^"]{3,}"/.test(z)&&z.length>20); document.querySelector('textarea').value=z; return { z, blijft: blZonderVrij([z]).length } });
  ok(aanh&&aanh.blijft===1,'ook een overgetypte tekstzin met aanhalingstekens blijft voorgelezen'+(aanh?': '+aanh.z:''));
  const leeg=await p.evaluate(()=>{ app('<p>leeg</p>'); const v=BL_VRIJ_TEKST; document.body.insertAdjacentHTML('beforeend','<textarea class="vrij"></textarea>'); return v });
  ok(leeg===null,'een nieuw scherm zet de bekende tekst weer op leeg');
  await p.evaluate(()=>{ document.querySelector('textarea').value='Mijn eigen geheim is dat ik graag zwem'; });
  const weg=await p.evaluate(()=>blZonderVrij(['Mijn eigen geheim is dat ik graag zwem.']).length);
  ok(weg===0,'een eigen zin van het kind blijft weg, ook met een leestekst erbij');
  // 4. overgetypte zin uit de leestekst met vaste opname blijft voorgelezen
  const blijft=await p.evaluate(()=>{ const eigen=()=>true; document.querySelector('textarea').value='Hier staat een vaste zin.'; return blZonderVrij(['Hier staat een vaste zin.'],eigen).length });
  ok(blijft===1,'een zin met vaste opname blijft staan, ook als het kind hem overtypt');
  ok(!errs.length,'geen JavaScript-fouten '+errs.join(' | '));
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nGetypte tekst gaat nooit naar de voorleesstem'); process.exit(fouten?1:0);
})();
