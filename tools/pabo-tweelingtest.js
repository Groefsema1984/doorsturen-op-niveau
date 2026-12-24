// Test: de toetsen (instaptoets en proeftoets) trekken nooit twee vragen van dezelfde tweeling (q.tw, zie TWEELING in pabo/tt-*.js).
const fs=require('fs');const src=fs.readFileSync('pabo/toelating.js','utf8');
const fn=src.match(/function trek\(verdeling, alleenMc\) \{[\s\S]*?\n  \}/)[0];
for(const vak of ['aardrijkskunde','geschiedenis','natuur-en-techniek']){global.window={};new Function('window',fs.readFileSync(`pabo/tt-${vak}.js`,'utf8'))(global.window);if(fs.existsSync(`pabo/tt-${vak}-beeld.js`))new Function('window',fs.readFileSync(`pabo/tt-${vak}-beeld.js`,'utf8'))(global.window);if(fs.existsSync(`pabo/tt-${vak}-n3.js`))new Function('window',fs.readFileSync(`pabo/tt-${vak}-n3.js`,'utf8'))(global.window);const T=window.TT;const metBeeldEerst=l=>l.filter(q=>q.beeld).concat(l.filter(q=>!q.beeld));
 const groepVan=ld=>ld.split('.').slice(0,2).join('.');T.vragen.forEach((q,i)=>{q.nr=i;q.groep=groepVan(q.ld)});
 const vanGroep=id=>T.vragen.filter(q=>q.groep===id);const schud=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const trek=new Function('vanGroep','schud','metBeeldEerst','return '+fn)(vanGroep,schud,metBeeldEerst);let fouten=0;
 for(let r=0;r<2000;r++){for(const [v,mc] of [[T.proef,true],[T.instap,false]]){const u=trek(v,mc);const tw=u.filter(q=>q.tw).map(q=>q.tw);if(new Set(tw).size!==tw.length)fouten++;}}
 if(fouten){console.log('FOUT: '+vak+': '+fouten+' van 4000 toetsen bevatten een tweeling');process.exitCode=1}else console.log(vak+': 4000 toetsen zonder tweelingvragen');}
