const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=process.argv[2]||process.cwd(),SRC=path.join(ROOT,'src');
const ctx={console:{log(){},warn(){},error(){}},Math,Date,JSON,Number,String,Object,Array,Set,Map,RegExp,isFinite,isNaN,parseFloat,parseInt,setTimeout:()=>{},setInterval:()=>{},clearTimeout:()=>{},window:{addEventListener(){}},document:{addEventListener(){},visibilityState:'visible'},localStorage:{getItem(){return null},setItem(){},removeItem(){}},melding(){},navigator:{}};
vm.createContext(ctx);
const map=fs.existsSync(path.join(SRC,'inhoud'))?'inhoud':'niveaus';
const files=['core.js','svg.js','vraag.js','adaptief.js'].filter(f=>fs.existsSync(path.join(SRC,f))).map(f=>path.join(SRC,f)).concat((fs.existsSync(path.join(SRC,map,'volgorde.json'))?JSON.parse(fs.readFileSync(path.join(SRC,map,'volgorde.json'),'utf8')).bestanden:fs.readdirSync(path.join(SRC,map)).filter(f=>/\.js$/.test(f)).sort()).map(f=>path.join(SRC,map,f)));
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;globalThis.LDS=LDS;globalThis.maakItem=maakItem;globalThis.DOMEINEN=typeof DOMEINEN!=="undefined"?DOMEINEN:null;',ctx);
module.exports=ctx;
if(require.main===module){const {LDS,maakItem,DOMEINEN}=ctx;
 console.log(DOMEINEN&&DOMEINEN.map(d=>d.id+':'+d.naam).join(' '));
 const l=LDS.filter(l=>l.niv===6); console.log(l.length, l.slice(0,3).map(x=>x.id+' '+x.dom+' '+x.naam));
 const it=maakItem(l[0].id,{seed:7,trede:3,vorm:'open'}); console.log(Object.keys(it), JSON.stringify(it).slice(0,600));
 const it2=maakItem(l[0].id,{seed:7,trede:3,vorm:'mc'}); console.log(JSON.stringify(it2).slice(0,600));}
