const path=require('path');
function laad(root){ delete require.cache[require.resolve('./rek.cjs')]; process.argv[2]=root; return require('./rek.cjs'); }
const kaal=s=>String(s||'');
function kies(ctx,{niveaus,doms,n,vormen,seed0}){
  const {LDS,maakItem}=ctx; const uit=[]; const gebruikt=new Set(); let s=seed0;
  const slots=[]; doms.forEach(([d,k])=>{for(let i=0;i<k;i++)slots.push({dom:d,niv:niveaus[i%niveaus.length]})});
  slots.forEach((x,i)=>{
    const vorm=vormen[i%vormen.length];
    const lds=LDS.filter(l=>l.niv===x.niv&&l.dom===x.dom&&!l.kort&&!gebruikt.has(l.id)).sort((a,b)=>(b.ctx?1:0)-(a.ctx?1:0));
    for(const ld of lds){ for(let t=0;t<6;t++){ let it; try{it=maakItem(ld.id,{seed:(s+=7919),trede:3,vorm})}catch(e){continue}
      if(it.vorm!==vorm) continue; if(/style=/.test(kaal(it.vraag)+kaal(it.fig)+kaal(it.tekst))) continue; if(it.rm) continue;
      if(vorm==='open'&&(it.antw==null||String(it.antw).length>30)) continue; if(vorm==='mc'&&!(it.opties&&it.opties.filter(o=>o.goed).length===1)) continue;
      gebruikt.add(ld.id); uit.push({ld:ld.id,niv:ld.niv,dom:ld.dom,naam:ld.naam,it}); return; } }
  });
  return uit;
}
module.exports={laad,kies};
if(require.main===module){
  const R=laad('/tmp/live/rekenen');
  const rk=kies(R,{niveaus:[5,6],doms:[['G',4],['V',3],['M',3],['B',2]],n:12,vormen:['open','mc'],seed0:101});
  console.log('REKENEN',rk.length); rk.forEach(x=>console.log(x.ld,x.niv,x.it.vorm,'|',kaal(x.it.vraag).replace(/<[^>]+>/g,' ').slice(0,110),'|',x.it.opties?x.it.opties.map(o=>(o.goed?'*':'')+o.t).join(' / '):x.it.antw+' '+x.it.eenheid, x.it.fig?'FIG':''));
  const T=laad('/tmp/live/taal');
  const tl=kies(T,{niveaus:[6,5],doms:[['S',4],['Z',4]],n:8,vormen:['open','mc'],seed0:303});
  console.log('TAAL',tl.length); tl.forEach(x=>console.log(x.ld,x.niv,x.it.vorm,'|',kaal(x.it.vraag).replace(/<[^>]+>/g,' ').slice(0,120),'|',x.it.opties?x.it.opties.map(o=>(o.goed?'*':'')+o.t).join(' / '):JSON.stringify(x.it.antw)+' alt:'+JSON.stringify(x.it.alt), Object.keys(x.it).join(',')));
}
