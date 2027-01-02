// Begrijpend Lezen · balk bovenin, net als in de andere vakken (Sander 25-12): Dashboard · Niveaus · Foutenbank · Oefentoets · Ouders · Account.
// Geen Planning (lezen heeft geen toetsdatum) en geen Docent (BL heeft geen eigen docentscherm).
// De instaptoets staat altijd op dezelfde plek: als eerste kaart onder Niveaus, en bovenaan het Dashboard zolang hij nog niet gedaan is.
// Wordt geladen na bl.js en na de andere aanvullingen op thuis().
const BL_BALK = [['home', 'Dashboard'], ['niveaus', 'Niveaus'], ['fouten', 'Foutenbank'], ['toets', 'Oefentoets'], ['ouders', 'Ouders'], ['account', 'Account']];
const blBalkHtml = actief => `<nav class="bl-balk" aria-label="Begrijpend lezen">${BL_BALK.map(([k, t]) =>
  `<button data-balk="${k}"${k === actief ? ' class="aan" aria-current="page"' : ''}>${t}</button>`).join('')}</nav>`;
function blBalkKlik(){
  $$('[data-balk]').forEach(b => b.onclick = () => ({ home: thuis, niveaus: blNiveaus, fouten: blFouten, toets: blOefentoets, ouders: blOuders, account: blAccount })[b.dataset.balk]());
}
function blBalkZet(actief){
  const m = document.getElementById('app'); if (!m || m.querySelector('.bl-balk')) return;
  m.insertAdjacentHTML('afterbegin', blBalkHtml(actief)); blBalkKlik();
}

// ---------- instaptoets ----------
const blInstapBeginNiv = () => nivVanGroep(B.groep);
const blInstapKan = () => !!B.groep && !(typeof blTestAan === 'function' && blTestAan()) && !!(instapTekst(blInstapBeginNiv()) || (B.groep === 3 && instapBegin()));
// nog niet gedaan: nooit gedaan, overgeslagen, of gedaan in een andere groep
const blInstapOpen = () => blInstapKan() && (!B.instap || B.instap.overgeslagen || B.instap.g !== B.groep);
// Instaptoets opnieuw (Sander 28-12, gelijk in alle vakken, regel van thread 20): met een account (gezin of school) één keer
// per maand. Ging het niveau de vorige keer omhoog, dan mag het meteen weer. Een ouder kan het eerder toestaan (B.instapVrij,
// tijd van het toestaan, schrijft alleen de server). Zonder account (alleen dit apparaat) en met makerstoegang altijd.
const BL_INSTAP_WACHT = 30 * 864e5;
function blInstapMag(){
  const p = B.instap;
  if (!p || p.overgeslagen || !blGekoppeld() || (typeof blMaker === 'function' && blMaker())) return { mag: true };
  const t = p.t || Date.parse(p.d) || 0;
  const vrij = +B.instapVrij || Date.parse(B.instapVrij) || 0;
  if (vrij > t) return { mag: true, ouder: true };
  if (p.omhoog) return { mag: true };
  const vanaf = t + BL_INSTAP_WACHT; return { mag: Date.now() >= vanaf, vanaf };
}
const blInstapVanaf = m => new Date(m.vanaf).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
const blInstapWacht = m => `<div class="bl-tip"><p class="zacht klein">Je kunt de instaptoets één keer per maand opnieuw maken. Dat kan weer vanaf <b>${blInstapVanaf(m)}</b>.</p>
  <p class="zacht klein">Ging je niveau de vorige keer omhoog, dan mag het meteen weer. Je ouder kan het ook eerder toestaan.</p></div>`;
function blInstapStart(){
  if (!blInstapOpen() && !blInstapMag().mag) return blNiveaus();   // knop is er dan niet; voor de zekerheid
  // opnieuw: de uitslag kan het niveau niet laten zakken (zie instapVerder in bl.js)
  // met een account zakt het niveau nooit door een instaptoets (zelfde regel als de andere vakken, thread 20)
  // de eerste keer telt de echte uitslag, ook met een account: te moeilijk = lager beginnen (keuze Sander 1-1-2027)
  // maar nooit onder een niveau dat het kind al verdiende (B.hoogst, bv. een gehaalde niveautoets of een ander toestel) (keuring 16)
  // ook niet als dat verdiende niveau precies het niveau van de nieuwe groep is (>=, controle 31 ronde 2)
  B.instapWas = blInstapOpen() && !((B.hoogst || 0) >= nivVanGroep(B.groep)) ? 0 : Math.max(B.niv || 0, B.hoogst || 0);
  if (B.groep === 3 && instapBegin()) return startInstap(1, 'begin', []);
  startInstap(blInstapBeginNiv(), 'a', []);
}
const blInstapKaart = opnieuw => `<button class="bl-instapkaart" id="blInstapKaart"><b>🧭 ${opnieuw ? 'Doe de instaptoets opnieuw' : 'Instaptoets · vind je niveau'}</b>
  <small>${opnieuw ? 'Kijk opnieuw welke teksten het best bij je passen.' + (blGekoppeld() ? ' Je niveau gaat hierdoor nooit omlaag. Kom je hoger uit? Dan ga je omhoog. Je mag de toets dan meteen nog eens doen. Anders kan het weer over een maand.' : '') : 'Lees één of twee korte teksten. Dan weet je welke teksten bij je passen.'}</small><span aria-hidden="true">→</span></button>`;

// ---------- dashboard ----------
if (typeof thuis === 'function') {
  const thuisZonderBalk = thuis;
  thuis = function () {
    thuisZonderBalk.apply(this, arguments);
    const m = document.getElementById('app'); if (!m || !m.querySelector('.bl-kop')) return;
    if (blInstapOpen() && !m.querySelector('#blInstapKaart')) { m.querySelector('.bl-kop').insertAdjacentHTML('afterend', blInstapKaart(false)); $('#blInstapKaart').onclick = blInstapStart }
    blBalkZet('home');
  };
}

// ---------- Niveaus ----------
function blNiveaus(){
  const n = [], max = nivMax();
  for (let i = 1; i <= max; i++) if (BL_TEKSTEN.some(t => !t.toets && t.niv === i)) n.push(i);
  const rij = i => { const r = BL_TEKSTEN.filter(t => !t.toets && !t.instap && !t.nieuws && t.niv === i), k = r.filter(t => B.klaar[t.id] != null).length;
    return `<li class="bl-nivrij${i === B.niv ? ' nu' : ''}"><b>${hoofd(naamNiv(i))}</b><small>${i === B.niv ? 'Hier lees je nu. ' : ''}${k} van de ${r.length} teksten gelezen</small></li>` };
  app(`${blBalkHtml('niveaus')}<div class="bl-kop"><div><span class="on-label">${hoofd(naamGroep(B.groep))}</span><h1>Niveaus</h1></div></div>
    ${!blInstapKan() ? '' : blInstapOpen() ? blInstapKaart(false) : (m => m.mag ? blInstapKaart(true) : blInstapWacht(m))(blInstapMag())}
    ${kanToets() ? `<button class="bl-toetskaart" id="blToets"><b>🏅 Niveautoets</b><small>Klaar voor de teksten van ${naamNiv(B.niv + 1)}? Lees nieuwe teksten, zonder hints.</small><span aria-hidden="true">→</span></button>` : ''}
    <p class="zacht klein bl-tip">Je leest nu de teksten van ${naamNiv(B.niv)}. Haal je de niveautoets, dan lees je daarna de teksten van het volgende niveau.</p>
    <ol class="bl-nivlijst">${n.map(rij).join('')}</ol>${voet()}`);
  blBalkKlik();
  if ($('#blInstapKaart')) $('#blInstapKaart').onclick = blInstapStart;
  if ($('#blToets')) $('#blToets').onclick = startToets;
}

// ---------- Foutenbank: wat terugkomt om te herhalen ----------
function blFouten(){
  const nuK = teHerhalen(), bg = teHerhalenBegrip(), alles = nuK.length + bg.length;
  const later = vhOpen().filter(k => B.vh[k] && B.vh[k].due > nu() && (B.vh[k].stap || 0) === 0);
  const dag = t => new Date(t).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
  app(`${blBalkHtml('fouten')}<div class="bl-kop"><div><span class="on-label">Foutenbank</span><h1>Wat nog niet lukte</h1></div></div>
    <p class="zacht klein bl-tip">Ging een vraag fout? Dan komt die leesvaardigheid later terug, met een korte tekst. Zo onthoud je het beter.</p>
    ${alles ? `<button class="bl-herhaal" id="blHerhaal"><b>Herhaal nu · ${alles} ${alles === 1 ? 'onderdeel' : 'onderdelen'}</b><small>Korte nieuwe teksten om te oefenen wat nog niet lukte.</small><span aria-hidden="true">→</span></button>` : '<div class="k-kaart"><p>Er staat nu niets klaar om te herhalen.</p></div>'}
    ${nuK.length ? `<h2 class="bl-tussen">Nu herhalen</h2><div class="bl-vhs">${nuK.map(k => `<div class="bl-vh">${ring(vhPct(k))}<div><b>${BL_VH[k].naam}</b><small>${BL_VH[k].uitleg}</small></div></div>`).join('')}</div>` : ''}
    ${bg.length ? `<h2 class="bl-tussen">Examenbegrippen</h2><div class="bl-strats">${bg.map(id => { const b = begripVan(id); return `<button class="bl-strat zwak" data-b="${id}"><b>${b.ic} ${esc(b.naam)}</b><small>Ging nog niet goed in je oefenexamen</small></button>` }).join('')}</div>` : ''}
    ${later.length ? `<h2 class="bl-tussen">Komt later terug</h2><ul class="bl-laterlijst">${later.map(k => `<li><b>${BL_VH[k].naam}</b><small>${hoofd(dag(B.vh[k].due))}</small></li>`).join('')}</ul>` : ''}
    ${voet()}`);
  blBalkKlik();
  if ($('#blHerhaal')) $('#blHerhaal').onclick = startHerhaal;
  $$('[data-b]').forEach(b => b.onclick = () => startBegrip(b.dataset.b));
}

// ---------- Oefentoets: niveautoets, en vanaf de middelbare school de oefenexamens ----------
function blOefentoets(){
  const gelezen = BL_TEKSTEN.filter(t => !t.toets && t.niv === B.niv && B.klaar[t.id] != null).length;
  const heeftToets = B.niv < nivMax() && BL_TEKSTEN.some(t => t.toets === B.niv);
  const vorige = (B.toets || []).slice(-5).reverse();
  app(`${blBalkHtml('toets')}<div class="bl-kop"><div><span class="on-label">${hoofd(naamNiv(B.niv))}</span><h1>Oefentoets</h1></div></div>
    ${kanToets() ? `<button class="bl-toetskaart" id="blToets"><b>🏅 Niveautoets</b><small>Klaar voor de teksten van ${naamNiv(B.niv + 1)}? Lees nieuwe teksten, zonder hints.</small><span aria-hidden="true">→</span></button>`
      : heeftToets ? `<div class="k-kaart"><p><b>🏅 Niveautoets</b></p><p class="zacht">De niveautoets gaat open als je er klaar voor bent.</p>${routeNogHtml()}</div>` : ''}
    ${examenOpen() ? `<button class="bl-toetskaart" id="blExamen"><b>📝 Oefenexamen lezen ${examenNaam()}</b><small>Drie teksten en 18 vragen, zoals op het centraal examen. Daarna zie je per examenbegrip hoe het ging.</small><span aria-hidden="true">→</span></button>` : ''}
    ${langOpen() ? `<button class="bl-toetskaart" id="blLangExamen"><b>📚 Lang oefenexamen ${langNaam()}</b><small>${langTeksten().length} lange teksten en ${langTeksten().reduce((a, t) => a + t.vragen.length, 0)} vragen. De teksten zijn zo lang als op het echte examen. Een klok kan aan, als je wilt.</small><span aria-hidden="true">→</span></button>` : ''}
    ${vorige.length ? `<h2 class="bl-tussen">Eerdere niveautoetsen</h2><ul class="bl-laterlijst">${vorige.map(t => `<li><b>${hoofd(naamNiv(t.niv))}</b><small>${t.g} van de ${t.n} goed${t.g / t.n >= BL_TOETS_GRENS ? ' · gehaald' : ''}</small></li>`).join('')}</ul>` : ''}
    ${voet()}`);
  blBalkKlik();
  if ($('#blToets')) $('#blToets').onclick = startToets;
  if ($('#blExamen')) $('#blExamen').onclick = examenUitleg;
  if ($('#blLangExamen')) $('#blLangExamen').onclick = langExamenUitleg;
}

// ---------- Ouders ----------
function blOuders(){
  const kop = blGekoppeld() ? (B.gezin.via === 'school' ? 'Uw kind oefent met een code van school.' : 'Deze app is gekoppeld aan uw ouderaccount.') : 'Deze app is nog niet gekoppeld aan een ouderaccount.';
  app(`${blBalkHtml('ouders')}<div class="bl-kop"><div><span class="on-label">Voor ouders</span><h1>Ouders</h1></div></div>
    <div class="k-kaart"><p><b>${kop}</b></p><p class="zacht">In het ouderaccount ziet u wat uw kind oefent. Daar past u ook de groep aan. Na de zomervakantie gaat uw kind vanzelf een groep hoger.</p>
      ${typeof BL_APP !== 'undefined' && BL_APP ? '' : '<p><a class="on-knop on-knop-rand donker" href="../account.html" target="_blank" rel="noopener">Naar het ouderaccount</a></p>'}</div>
    <div class="k-kaart"><p><b>Leesniveau</b></p><p class="zacht">Uw kind leest nu de teksten van ${naamNiv(B.niv)}. Die passen ongeveer bij ${clibNiveau(B.niv)}. Dat kunt u gebruiken bij het kiezen van een boek. Dit is een indicatie, geen officiële CLIB-meting.</p></div>
    <div class="k-kaart"><p><b>Praat erover</b></p><p class="zacht">Na een tekst staat soms een gesprekskaartje met een vraag om thuis over te praten. Er is geen goed of fout antwoord. Het gaat om het gesprek.</p></div>
    ${voet()}`);
  blBalkKlik();
}

// ---------- Account ----------
function blAccount(){
  const vast = blGekoppeld() && !(B.gezin.toegang && B.gezin.toegang.status === 'ontkoppeld') ? (B.gezin.via === 'school' ? 'Je school kiest je groep.' : 'Je ouder kiest je groep.') : 'Na de zomer ga je vanzelf een groep hoger.';
  const koppel = blGekoppeld() ? `<p class="zacht">${B.gezin.via === 'school' ? 'Je oefent met je code van school.' : 'Je oefent met het account van je ouder. Je voortgang wordt bewaard.'}</p>`
    : blGzAan() ? `<p class="zacht">Heb je een code van je ouder of van school? Dan wordt je voortgang bewaard.</p><div class="k-knoppen"><button class="on-knop on-knop-rand donker" id="blHebCode">Ik heb een koppelcode</button>${typeof blSchoolScherm === 'function' ? '<button class="on-knop on-knop-rand donker" id="blHebSchool">Ik heb een schoolcode</button>' : ''}</div>` : '';
  app(`${blBalkHtml('account')}<div class="bl-kop"><div><span class="on-label">Account</span><h1>Account</h1></div></div>
    <div class="k-kaart"><p><b>Jij zit in ${naamGroep(B.groep)}.</b> <small class="bl-groepvast" id="blGroepVast">${vast}</small></p>${blGekoppeld() ? '' : '<button class="bl-link" id="blVraagOuder">Klopt dit niet? Vraag je ouder</button>'}${koppel}</div>
    <div class="bl-steunkaart"><label class="bl-steunvink"><input type="checkbox" id="blSteunAcc"${typeof blSteunAan === 'function' && blSteunAan() ? ' checked' : ''}> <b>Dyslexiemodus</b></label>
      <p class="zacht klein">De vraag en de keuzes worden vanzelf voorgelezen, en er is meer ruimte tussen letters, woorden en regels.</p></div>
    ${voet()}`);
  blBalkKlik();
  if ($('#blVraagOuder')) $('#blVraagOuder').onclick = () => blOuderGroep();
  if ($('#blHebCode')) $('#blHebCode').onclick = () => blGzKoppelScherm('');
  if ($('#blHebSchool')) $('#blHebSchool').onclick = () => blSchoolScherm();
  const v = $('#blSteunAcc'); v.onchange = () => { B.leessteun = v.checked; blBewaar(); if (typeof blSteunToepassen === 'function') blSteunToepassen() };
}

// ---------- oudervenster: groep aanpassen zonder account (verkeerde tik, blijven zitten, groep overgeslagen) ----------
function blOuderGroep(st){
  const po = BL_GROEPEN.filter(g => g <= 8), vo = voKlaar() ? [9, 10, 11, 12].concat(bovenbouwOpen()) : [];
  const knop = g => `<button class="bl-groepknop${g === B.groep ? ' gekozen' : ''}" data-g="${g}" aria-pressed="${g === B.groep}">${hoofd(naamGroep(g))}</button>`;
  app(`${blBalkHtml('account')}<div class="bl-kop"><div><span class="on-label">Voor ouders</span><h1>In welke groep zit uw kind?</h1></div></div>
    <div class="k-kaart"><p class="zacht">Is uw kind blijven zitten of een groep overgeslagen? Of is er een verkeerde groep gekozen? Pas het hier aan. Elk jaar op 1 augustus gaat de groep vanzelf omhoog.</p>
      <div class="bl-groepknoppen">${po.map(knop).join('')}</div>${vo.length ? `<div class="bl-groepknoppen">${vo.map(knop).join('')}</div>` : ''}
      <div id="blStKeuze" hidden><p><b>Welk niveau op de middelbare school?</b></p><div class="bl-groepknoppen">${['vmbo', 'havo', 'vwo'].map(x => `<button class="bl-groepknop" data-st="${x}">${x}</button>`).join('')}</div></div>
      <div class="k-knoppen"><button class="on-knop on-knop-rand donker" id="blOuderTerug">Terug</button></div></div>${voet()}`);
  blBalkKlik();
  let gekozen = 0;
  const zet = (g, type) => { B.groep = g; B.gj = blSchooljaar(); if (type) B.st = type; else if (g <= 8) delete B.st;
    B.niv = Math.min(nivMax(), Math.max(nivVanGroep(g), B.hoogst || 0)); blBewaar(); blAccount() };
  $$('[data-g]').forEach(b => b.onclick = () => { gekozen = +b.dataset.g; if (gekozen >= 9 && gekozen <= 11) { $('#blStKeuze').hidden = false; $('#blStKeuze button').focus() } else zet(gekozen) });
  $$('[data-st]').forEach(b => b.onclick = () => zet(gekozen, b.dataset.st));
  $('#blOuderTerug').onclick = blAccount;
}
