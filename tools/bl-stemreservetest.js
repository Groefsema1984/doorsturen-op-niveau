// Begrijpend Lezen · voorlezen als stem.op-niveau.nl of stem2.op-niveau.nl niet laadt (thread 20, 1-1-2027; gelijk aan Rekenen
// tools/stemreservetest.js): dan dezelfde opname van Supabase (veld reserve van de server). Lukt ook dat niet, dan stil met een
// melding. Nooit de computerstem (vaste regel Sander). Gebruik: node tools/bl-stemreservetest.js (start zelf een server)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const path=require('path');
let fouten=0; const ok=(c,m)=>{ console.log((c?'✓ ':'✗ ')+m); if(!c) fouten++ };
function wav(ms=200){ const n=Math.round(8000*ms/1000), b=Buffer.alloc(44+n); b.write('RIFF',0); b.writeUInt32LE(36+n,4); b.write('WAVE',8);
  b.write('fmt ',12); b.writeUInt32LE(16,16); b.writeUInt16LE(1,20); b.writeUInt16LE(1,22); b.writeUInt32LE(8000,24); b.writeUInt32LE(8000,28);
  b.writeUInt16LE(1,32); b.writeUInt16LE(8,34); b.write('data',36); b.writeUInt32LE(n,40); b.fill(128,44); return b }
const GELUID=wav(), RES='https://pgdnappzbdlukhtjpkhk.supabase.co/storage/v1/object/public/stem/nl/';
(async()=>{
  const srv=spawn('python3',['-m','http.server','8799','--bind','127.0.0.1'],{cwd:path.join(__dirname,'..'),stdio:'ignore'}); await new Promise(r=>setTimeout(r,800));
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
  async function proef(reserveWerkt){
    const p=await b.newPage(), gevraagd=[], errs=[]; p.on('pageerror',e=>errs.push(e.message));
    // de laatst geregistreerde route wint: eerst de rest blokkeren
    await p.route(/google|unsplash/,r=>r.abort());
    await p.route('**/functions/v1/**',r=>{ const d=JSON.parse(r.request().postData()||'{}'); if(!d.t) return r.fulfill({json:{ok:true}});
      const k='1'+'a'.repeat(31); r.fulfill({json:{ok:true,url:'https://stem.op-niveau.nl/nl/'+k+'.mp3',reserve:RES+k+'.mp3'}}) });
    await p.route(/https:\/\/stem2?\.op-niveau\.nl\//,r=>{ gevraagd.push('stem'); r.abort('connectionrefused') });
    await p.route(RES+'**',r=>{ gevraagd.push('reserve'); reserveWerkt?r.fulfill({body:GELUID,contentType:'audio/wav'}):r.fulfill({status:404,body:''}) });
    await p.addInitScript(()=>{ window.__computerstem=0; try{ const s=window.speechSynthesis; if(s) s.speak=()=>{ window.__computerstem++ } }catch(e){} });
    await p.goto('http://127.0.0.1:8799/begrijpend-lezen/index.html'); await p.waitForTimeout(1000);
    const r=await p.evaluate(async()=>{ BL_OPNAMES=new Set(); leesVoor(['Dit is een zin zonder vaste opname om voor te lezen.']);
      const t0=Date.now(); await new Promise(k=>setTimeout(k,300)); while(AOEDE.bezig&&Date.now()-t0<20000) await new Promise(k=>setTimeout(k,100));
      return { klaar:!AOEDE.bezig, melding:[...document.querySelectorAll('.k-melding')].map(x=>x.textContent).join(' '), computerstem:window.__computerstem } });
    await p.close(); return Object.assign(r,{gevraagd,errs});
  }
  const a=await proef(true);
  ok(a.klaar&&a.gevraagd.includes('stem')&&a.gevraagd.includes('reserve')&&a.computerstem===0&&!a.errs.length,'stemsite laadt niet: dezelfde opname van Supabase (reserve), geen computerstem');
  const c=await proef(false);
  ok(c.klaar&&c.gevraagd.includes('reserve')&&/lukt nu even niet/.test(c.melding)&&c.computerstem===0&&!c.errs.length,'stemsite en reserve laden niet: stil met een melding, geen computerstem');
  await b.close(); srv.kill(); console.log(fouten?`\n${fouten} test(s) mislukt`:'\nStem-reserve Begrijpend Lezen: goed'); process.exit(fouten?1:0);
})();
