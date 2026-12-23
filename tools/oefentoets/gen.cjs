// Maakt oefentoets-groep-8/vragen.js. Gebruik: REKENEN=pad/naar/RekenenopNiveau TAAL=pad/naar/TaalopNiveau node tools/oefentoets/gen.cjs
const fs=require('fs'),vm=require('vm');const {laad}=require('./ex.cjs');
const OUT=require('path').join(__dirname,'../../oefentoets-groep-8/vragen.js');
function pak(ctx,lijst,seed0){const uit=[];let s=seed0;for(const [id,vorm] of lijst){let ok=null;for(let t=0;t<40&&!ok;t++){let it;try{it=ctx.maakItem(id,{seed:(s+=7919),trede:3,vorm})}catch(e){continue}
 if(it.vorm!==vorm)continue;const all=String(it.vraag||'')+String(it.fig||'')+String(it.tekst||'');if(/style=|<script|on\w+=/i.test(all))continue;if(it.rm)continue;
 if(vorm==='open'&&(it.antw==null||String(it.antw).length>30))continue;if(vorm==='mc'&&!(it.opties&&it.opties.filter(o=>o.goed).length===1))continue;ok=it}
 if(!ok)throw new Error('geen item voor '+id);const ld=ctx.LDS.find(l=>l.id===id);
 uit.push({ld:id,niv:ld.niv,vorm,vraag:ok.vraag,fig:ok.fig||'',tekst:ok.tekst||'',opties:ok.opties?ok.opties.map(o=>({t:o.t,goed:!!o.goed,fb:o.fb||''})):null,antw:ok.antw==null?null:ok.antw,eenheid:ok.eenheid||''})}return uit}
const R=laad(process.env.REKENEN||'../RekenenopNiveau');
const rek=pak(R,[['X5.traktatie','open'],['X6.kaartschaal','mc'],['G06.midden','open'],['X2.webshop','mc'],['M05.omrekenen','open'],['X5.tegels','mc'],['X5.skeelers','open'],['B05.gemiddelde','mc'],['X5.fietstocht','open'],['X5.trein','mc'],['G05.cijferkeer','open'],['M06.hoeken','mc']],1001);
const T=laad(process.env.TAAL||'../TaalopNiveau');
const taal=pak(T,[['S6.ww-bn','open'],['Z6.woordsoorten','mc'],['S6.ww-mix','open'],['S6.tussen-n','mc'],['Z6.lv','mc'],['S6.getallen','open'],['S6.apostrof','mc'],['Z6.formuleren','mc'],['S5.ww-vd','open']],2002);
const c={console,window:{},document:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../../begrijpend-lezen/bl-teksten.js'),'utf8')+';globalThis.T=BL_TEKSTEN;',c);
const t=c.T.find(x=>x.id==='n6-bij-1');
const lezen={id:t.id,titel:t.titel,al:t.al,vragen:t.vragen.filter(v=>['mc','klik','wn'].includes(v.vorm)).map(v=>({vorm:v.vorm,v:v.v,o:v.o||null,ok:v.ok,al:v.al==null?null:v.al,uitleg:v.uitleg||''}))};
const data={gemaakt:'2026-12-23',bron:'Rekenen op Niveau, Taal op Niveau en Begrijpend Lezen (niveau 5-6, groep 7-8), vaste selectie',rekenen:rek,taal,lezen};
fs.writeFileSync(OUT,'/* Oefentoets groep 8: vaste vragen uit de gekeurde vragenbanken van Rekenen, Taal en Begrijpend Lezen.\n   Gemaakt met tools/oefentoets/gen.cjs. Niet met de hand wijzigen. */\nconst OT_VRAGEN = '+JSON.stringify(data,null,1)+';\n');
console.log(rek.length,taal.length,lezen.vragen.length);
for(const x of [...rek,...taal])console.log(x.ld,x.vorm,'|',String(x.vraag).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(-90),'|',x.opties?x.opties.map(o=>(o.goed?'*':'')+o.t).join(' / '):x.antw+' '+x.eenheid);
const cls=new Set();for(const x of [...rek,...taal]){(String(x.vraag)+x.fig+x.tekst).replace(/class="([^"]+)"/g,(m,a)=>a.split(/\s+/).forEach(k=>cls.add(k)))}console.log([...cls].join(' '));
