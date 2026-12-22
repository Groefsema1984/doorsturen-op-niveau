// Begrijpend Lezen · browsertest: volledig oefenexamen op examenlengte (adviesrapport 22-12, Top 5 punt 2).
// Per schooltype één examen met lange teksten. De klok is een keuze: standaard uit, en altijd uit in de dyslexiemodus.
// Gebruik: node tools/bl-langexamtest.js [schermafbeelding.png] (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(v,t)=>{ if(!v){ fouten++; console.log('✗ '+t) } else console.log('✓ '+t) };
const profiel=(groep,niv,extra)=>JSON.stringify(Object.assign({v:1,groep,niv,hoogst:niv,klaar:{},vh:{},micro:{},dagen:[],toets:[]},extra||{}));
(async()=>{
  const srv=spawn('python3',['-m','http.server','8795','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch(); const errs=[];
  const open=async(pr)=>{ const p=await b.newPage({viewport:{width:900,height:900}}); p.on('pageerror',e=>errs.push(e.message));
    await p.route(/supabase|google|unsplash|uitleg\/films/,r=>r.abort());
    await p.route(/bl-gezin\.js/,async r=>{ const res=await r.fetch(); r.fulfill({response:res,body:(await res.text()).replace('BL_DICHT = true','BL_DICHT = false')}) });
    await p.addInitScript(x=>localStorage.setItem('opn-bl',x),pr);
    await p.goto('http://127.0.0.1:8795/begrijpend-lezen/index.html'); await p.waitForTimeout(1500); return p };
  // vmbo klas 3, zonder dyslexiemodus
  let p=await open(profiel(11,9));
  let r=await p.evaluate(async()=>{
    const uit={}; thuis(); const k=document.querySelector('#blLangExamen'); uit.knop=!!k&&/vmbo/.test(k.textContent);
    uit.losVanKort=!examenTeksten().some(t=>t.lang); uit.lang=langTeksten().length;
    uit.woorden=langTeksten().every(t=>{const n=t.al.flat().join(' ').split(/\s+/).length;return n>=700&&n<=1200});
    k.click(); const v=document.querySelector('#blKlokAan'); uit.klokUit=!!v&&!v.checked&&!v.disabled;
    v.checked=true; document.querySelector('#blStart').click(); await new Promise(r=>setTimeout(r,1200));
    const kl=document.querySelector('#blKlok'); uit.klok=kl?kl.textContent:''; uit.kop=document.querySelector('.k-vraagkop').textContent;
    const n=SES.rij.length; SES.res=new Array(n).fill(true); SES.goed=n; SES.i=n; volgende();
    uit.uitslag=document.querySelector('.bl-klaar h1').textContent; uit.nr=(B.examen||[]).slice(-1)[0].nr;
    // zonder klok: geen klok in beeld
    thuis(); document.querySelector('#blLangExamen').click(); document.querySelector('#blStart').click(); uit.zonder=!document.querySelector('#blKlok');
    return uit });
  ok(r.knop,'knop Volledig oefenexamen vmbo staat op het overzicht');
  ok(r.losVanKort,'het gewone oefenexamen blijft apart (geen lange teksten erin)');
  ok(r.lang>=3&&r.woorden,`${r.lang} teksten van 700-1.200 woorden`);
  ok(r.klokUit,'de klok staat standaard uit');
  ok(/^Nog (60:00|59:5\d)$/.test(r.klok),'de klok loopt als het kind hem aanzet: '+r.klok);
  ok(/Volledig oefenexamen/.test(r.kop),'de vraagkop noemt het volledige oefenexamen');
  ok(/Volledig oefenexamen klaar/.test(r.uitslag)&&r.nr===5,'uitslag van het volledige examen wordt getoond en bewaard');
  ok(r.zonder,'zonder vinkje geen klok');
  if(process.argv[2]) await p.screenshot({path:process.argv[2]});
  // dyslexiemodus: klok altijd uit
  p=await open(profiel(11,9,{leessteun:true}));
  r=await p.evaluate(()=>{ thuis(); document.querySelector('#blLangExamen').click(); const v=document.querySelector('#blKlokAan');
    const uit={uit:!!v&&v.disabled&&!v.checked, tekst:/dyslexiemodus staat de klok altijd uit/.test(document.body.textContent)};
    v.checked=true; document.querySelector('#blStart').click(); uit.geenKlok=!document.querySelector('#blKlok'); return uit });
  ok(r.uit&&r.tekst,'in de dyslexiemodus kan de klok niet aan');
  ok(r.geenKlok,'ook als het vinkje toch gezet wordt, loopt er geen klok');
  // havo en vwo: eigen examen als het er is
  for (const [g,niv,naam] of [[13,10,'havo'],[16,11,'vwo']]) {
    p=await open(profiel(g,niv));
    r=await p.evaluate(()=>{ thuis(); const k=document.querySelector('#blLangExamen'); return {k:k?k.textContent:'', n:langTeksten().length, niv:langNiv()} });
    ok(r.n===0?!r.k:new RegExp(naam).test(r.k),`${naam}: ${r.n?'eigen volledig examen op niveau '+r.niv:'nog geen volledig examen, dus geen knop'}`);
  }
  ok(!errs.length,'geen fouten in de pagina '+errs.join(' | '));
  await b.close(); srv.kill();
  console.log(fouten?`\n${fouten} fout(en)`:'\nVolledig oefenexamen Begrijpend Lezen werkt'); process.exit(fouten?1:0);
})();
