// Laadt src/ van een Op Niveau-app (pad in argv[2]) in een vm en geeft LDS en maakItem terug.
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=process.argv[2]||process.cwd(),SRC=path.join(ROOT,'src');
const ctx={console:{log(){},warn(){},error(){}},Math,Date,JSON,Number,String,Object,Array,Set,Map,RegExp,isFinite,isNaN,parseFloat,parseInt,setTimeout:()=>{},setInterval:()=>{},clearTimeout:()=>{},window:{addEventListener(){}},document:{addEventListener(){},visibilityState:'visible'},localStorage:{getItem(){return null},setItem(){},removeItem(){}},melding(){},navigator:{}};
vm.createContext(ctx);
const map=fs.existsSync(path.join(SRC,'inhoud'))?'inhoud':'niveaus';
const files=['core.js','svg.js','vraag.js','adaptief.js'].filter(f=>fs.existsSync(path.join(SRC,f))).map(f=>path.join(SRC,f)).concat((fs.existsSync(path.join(SRC,map,'volgorde.json'))?JSON.parse(fs.readFileSync(path.join(SRC,map,'volgorde.json'),'utf8')).bestanden:fs.readdirSync(path.join(SRC,map)).filter(f=>/\.js$/.test(f)).sort()).map(f=>path.join(SRC,map,f)));
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;globalThis.LDS=LDS;globalThis.maakItem=maakItem;globalThis.DOMEINEN=typeof DOMEINEN!=="undefined"?DOMEINEN:null;',ctx);
module.exports=ctx;
