'use strict';
/* UNCOUNTED — a night in Sainte-Mireille under a fog advisory. From the Silent Witness Archive. */
(function () {
  const T = HW.T, c = HW.c, A = HW.A, U = HW.U, B = HW.B, PI = Math.PI;
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  let M, PU;
  const P = HW.P = { x: 0, z: 0, yaw: 0, pitch: 0, tyaw: 0, tpitch: 0, eye: 1.62, vx: 0, vz: 0, stam: 100, exhaust: false, regenT: 0, flash: false, bob: 0, speed: 0, stepAcc: 0, fd: new THREE.Vector3(0, 0, -1) };
  const S = HW.S = { mode: 'load', stage: 0, F: {}, timers: [], subQ: [], subT: 0, hintT: 0, objT: 0, holdT: 0, cur: null, t: 0, fade: 0, nolock: false, sens: 1, mx: 0, mIn: false, count: 0, corr: 0, stamps: 0, seen: 0, immune: 0, clock: 134, call: null, callT: 75, home: 0, homeOut: 0, fin: null, flashT: 0, lift: 0, hornT: 20, pT: 0, cp: null, obj: '' };
  const K = {};
  const RAW = 388, RANK = 'Two thousand six hundred and fifty';
  const WHO = [
    { n: 'Hervé Quéméner', job: 'Night porter', raw: 256, at: [6.6, 10.3], yaw: -1.57, coat: 1, hat: 1 },
    { n: 'Yann Le Goff', job: 'Net-mender', raw: 301, path: [[7, 15], [19, 15]], coat: 2 },
    { n: 'Soizic Morvan', job: 'Schoolmistress', raw: 344, path: [[41, 15], [24, 15]], coat: 0, hair: 1 },
    { n: 'Per-Jakez Riou', job: 'Lamplighter', raw: 198, path: [[29, 18], [29, 23]], coat: 1, hat: 1 },
    { n: 'Tanguy Abgrall', job: 'Sacristan', raw: 367, path: [[36, 5], [36, 11]], coat: 3 },
    { n: 'Maïwenn Le Bihan', job: 'Lacemaker', raw: 289, at: [34, 8.5], yaw: PI, coat: 0, hair: 1 },
    { n: 'Corentin Madec', job: 'Docker', raw: 233, path: [[6, 25], [40, 25]], coat: 2, hat: 1 },
    { n: 'Lucien Barbier', job: 'Waiter', raw: 275, path: [[11, 29], [15, 29]], coat: 3 },
    { n: 'Annaïg Kervella', job: 'Fishwife', raw: 312, path: [[42, 33], [9, 33]], coat: 0, hair: 1 },
    { n: 'Gwenaël Tréguer', job: 'Postman', raw: 327, path: [[44, 18], [44, 23]], coat: 1, hat: 1 }
  ];
  const CORR = [], FAM = [], MARCH = [], WATCH = [];
  let anouk, fogman, myShadow;
  const STAGES = [
    { o: 'Copying Room C. Finish the sheet: copy the next line.', t: 134, sp: [6, 5.2, PI] },
    { o: 'Salle des notes brutes, across the corridor. Find your own raw score.', t: 151, sp: [6, 5.2, PI] },
    { o: 'Leave the Bureau. Imprimerie Ackermeer, Rue des Rangs: ask for A.D.', t: 185, sp: [10, 8.6, PI] },
    { o: 'Quay key: the altar of N.-D. du Brouillard. Box 51 key: the mantel at No. 6.', t: 250, sp: [21, 15, 0] },
    { o: 'Through the quay gate. The post office on the quay: Box 51.', t: 380, sp: [31, 25, -1.57] },
    { o: '07:50. Walk to the end of the Môle. Stand where it can see you.', t: 470, sp: [23, 32.6, -1.57] }
  ];
  const tileOf = v => Math.floor(v / T);
  const after = (s, fn) => S.timers.push({ t: s, fn });
  function look(y, p) { P.yaw = P.tyaw = y; if (p !== undefined) P.pitch = P.tpitch = p; }
  function pan(x, z) { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); return { pan: clamp((dx * Math.cos(P.yaw) - dz * Math.sin(P.yaw)) / (d + 0.6), -1, 1), gain: clamp(1 - d / 20, 0, 1), d }; }
  function viewDot(x, z) { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz) + 1e-5; return (dx * -Math.sin(P.yaw) + dz * -Math.cos(P.yaw)) / d; }
  const store = { set(k, v) { try { localStorage.setItem('unc.' + k, v); } catch (e) { } }, get(k) { try { return localStorage.getItem('unc.' + k); } catch (e) { return null; } } };

  // ---------- flashed words, the seal, and the tall one at the edge of the lamp ----------
  let ghost = null;
  const wrapA = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
  const SEAL = '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="4"><circle cx="100" cy="100" r="92"/><polygon points="100,14 181.8,73.4 150.5,169.6 49.5,169.6 18.2,73.4"/><ellipse cx="100" cy="82" rx="36" ry="19"/><circle cx="100" cy="82" r="9" fill="currentColor"/><path d="M100 162 L100 112 M100 162 L86 116 M100 162 L114 116 M100 162 L73 124 M100 162 L127 124"/></svg>';
  const SUBL = ['YOUR NUMBER IS A FRIEND', 'IMPROVEMENT IS PAINLESS', 'THANK THEM', 'ANSWER', 'COUNT THEM', 'CORRECT IT', '0.86', '2,650', 'WE ARE NOT CRUEL', 'WE ARE NECESSARY', 'ALWAYS SMILE. ALWAYS COUNT.', 'THE COAT WAS DRY', 'ASK THE SALT', '07:50', 'SHE WAS SEEN', 'SHE WAS NOT SAVED', 'STAY UNCOUNTED', 'IT IS WAITING TO BE COUNTED'];
  S.subl = store.get('subl') !== '0'; S.sublT = 16;
  function glimpse() {
    if (!ghost || !M) return false;
    for (let k = 0; k < 14; k++) {
      const a = P.yaw + (Math.random() < 0.5 ? -1 : 1) * (k < 6 ? 0.3 + Math.random() * 0.45 : Math.random() * 0.3), d = (k < 6 ? 5.5 : 3.5) + Math.random() * 5, x = P.x - Math.sin(a) * d, z = P.z - Math.cos(a) * d, Z = HW.zoneAt(x, z);
      if (!Z || Z.noWalk || !HW.los(P.x, P.z, x, z)) continue;
      ghost.root.position.set(x, 0, z); ghost.root.rotation.y = Math.atan2(P.x - x, P.z - z); ghost.root.visible = true; ghost.pose(0.016, 0, S.t, 'idle'); ghost.setAmb(0.012, 0.012, 0.016); S.ghostOn = 0.15; return true;
    }
    return false;
  }
  function subliminal() {
    const r = Math.random(), el = $('subl'); if (r < 0.24 && glimpse()) return 'glimpse';
    let kind = 'text';
    if (r >= 0.24 && r < 0.4) { el.innerHTML = SEAL; el.className = 'seal'; kind = 'seal'; } else { el.textContent = SUBL[(Math.random() * SUBL.length) | 0]; el.className = ''; }
    el.style.left = (36 + Math.random() * 28) + '%'; el.style.top = (32 + Math.random() * 32) + '%'; el.style.opacity = 0.45 + Math.random() * 0.3; S.sublOn = 0.09; if (Math.random() < 0.45) A.rwhisper(0.22); return kind;
  }

  // ---------- UI ----------
  const COL = { ANOUK: '#c8b060', 'A VOICE IN THE FOG': '#9a78e8', 'THE CORRECTED': '#9a78e8', 'CANAL 3': '#a8a8a8' };
  // once corrected, your own thoughts start to come out as numbers
  function fogText(s) { if (!S.corr) return s; let h = 7; return s.split(' ').map(w => { for (let i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) >>> 0; return (h % 100) < S.corr * 17 && w.length > 2 ? String(100 + h % 3900) : w; }).join(' '); }
  function say(lines, who) { (Array.isArray(lines) ? lines : [lines]).forEach(l => S.subQ.push({ who: who || '', text: who ? l : fogText(l) })); }
  function hint(t, s) { const h = $('hint'); h.textContent = t; h.style.opacity = 1; S.hintT = s || 7; }
  function objective(t) { S.obj = t; const o = $('obj'); o.children[1].textContent = fogText(t); o.style.opacity = 1; S.objT = 9; }
  function updHud() {
    $('opt').textContent = S.stage >= 2 ? 'WRITTEN DOWN  ' + S.seen + ' / ' + WHO.length + (S.stamps ? '     STAMPED  ' + S.stamps : '') : '';
    $('me').innerHTML = S.F.raw ? 'KERBRAT, O. &nbsp; <b>' + RAW + '</b>' + '<i> × 0.86</i>'.repeat(S.corr) : '';
    $('keys').textContent = (S.F.stamp ? '[Q] STAMP   ' : '') + (S.F.gatekey ? 'QUAY KEY   ' : '') + (S.F.boxkey ? 'BOX 51 KEY' : '');
  }
  function updSubs(dt) {
    if (S.subT > 0) { S.subT -= dt; if (S.subT <= 0) $('sub').innerHTML = ''; }
    else if (S.subQ.length) { const s = S.subQ.shift(); S.subT = (1.9 + s.text.length * 0.052) * (S.subQ.length > 2 ? 0.78 : 1); $('sub').innerHTML = (s.who ? '<i style="color:' + (COL[s.who] || '#9aa68a') + '">' + s.who + ':</i> ' : '') + s.text; if (s.who === 'ANOUK') A.radio(Math.min(18, 4 + (s.text.length >> 3))); else if (s.who === 'THE CORRECTED' || s.who === 'A VOICE IN THE FOG') A.count(s.text.length, 0, 0.13); }
    if (S.hintT > 0) { S.hintT -= dt; if (S.hintT <= 0) $('hint').style.opacity = 0; }
    if (S.objT > 0) { S.objT -= dt; if (S.objT <= 0) $('obj').style.opacity = 0.55; }
  }
  function showPaper(html, cls, done) { const sh = $('sheet'); sh.className = 'sheet' + (cls ? ' ' + cls : ''); sh.innerHTML = html; $('paper').classList.add('show'); S.mode = 'paper'; S.paperDone = done || null; A.paper(); }
  function closePaper() { $('paper').classList.remove('show'); S.mode = 'play'; A.paper(); const f = S.paperDone; S.paperDone = null; if (f) f(); }
  function card(title, sub, done) { $('cardT').textContent = title; $('cardS').textContent = sub; $('card').classList.add('show'); S.mode = 'card'; S.cardDone = done; A.punch(); A.drum(0.4); unlockPtr(); }
  function closeCard() { $('card').classList.remove('show'); S.mode = 'play'; lockPtr(); const f = S.cardDone; S.cardDone = null; if (f) f(); }
  function flash(v) { S.flashT = v || 0.6; }

  // ---------- world ----------
  function buildPeople() {
    WHO.forEach((w, i) => {
      const rig = HW.makePerson({ coat: w.coat, hat: w.hat, hair: w.hair, card: 1, face: 1, scale: 0.86 });
      const o = { who: w, i, rig, x: 0, z: 0, yaw: 0, state: 'patrol', wp: 0, wait: 0, d: new Int16Array(M.W * M.H), noticeT: 0, lost: 0, cnt: 0, sayT: 0, followT: 0, spd: 0 };
      o.int = { id: 'witness', c: o, label: 'WRITE DOWN WHO THIS WAS', hold: 2.6 };
      HW.scene.add(rig.root); HW.scene.add(rig.shadow); M.dyn.push(rig.root, rig.shadow); CORR.push(o);
    });
    for (const [tx, tz, yaw, kind] of M.sites.family.map((f, i) => f.concat(i))) {
      const child = kind === 2 || kind === 3, rig = HW.makePerson(kind === 4 ? { coat: 3, face: -1, scale: 1.0 } : { coat: child ? 2 : kind, face: child ? 0 : 1, card: !child, hair: kind === 1 || kind === 3, scale: child ? 0.62 : 0.86 });
      rig.root.position.set(c(tx), child ? 0.14 : 0, c(tz)); rig.root.rotation.y = yaw; HW.scene.add(rig.root); M.dyn.push(rig.root);
      FAM.push({ rig, x: c(tx), z: c(tz), yaw, child, lookT: 0, counted: false });
    }
    const a = M.sites.anouk; anouk = HW.makePerson({ coat: 2, face: 0, hair: 1, scale: 1 }); anouk.root.position.set(a.x, 0, a.z); anouk.root.rotation.y = a.yaw; anouk.x = a.x; anouk.z = a.z; anouk.yaw = a.yaw;
    HW.scene.add(anouk.root); HW.scene.add(anouk.shadow); M.dyn.push(anouk.root, anouk.shadow);
    fogman = HW.makePerson({ coat: 3, face: -1, scale: 1.5 }); fogman.root.visible = false; HW.scene.add(fogman.root); M.dyn.push(fogman.root);
    myShadow = HW.makePerson({}).shadow; HW.scene.add(myShadow); M.dyn.push(myShadow);
    ghost = HW.makePerson({ coat: 3, face: -1, scale: 1.5 }); ghost.root.visible = false; HW.scene.add(ghost.root); M.dyn.push(ghost.root);
    for (const [tx, tz, yaw] of M.sites.watch) { const w = HW.makePerson({ coat: 3, face: -1, hood: 1, scale: 1.04 }); w.x = c(tx); w.z = c(tz); w.yaw = yaw; w.root.position.set(w.x, 0, w.z); w.root.rotation.y = yaw; HW.scene.add(w.root); M.dyn.push(w.root); WATCH.push(w); }
  }
  function placeCorr(o) {
    const w = o.who; o.state = 'patrol'; o.noticeT = 0; o.lost = 0; o.wait = 1 + o.i * 0.4; o.rig.setScale(0.86); o.rig.bow = 0; o.rig.headYaw = 0; o.short = true;
    if (w.at) { o.x = c(w.at[0]); o.z = c(w.at[1]); o.yaw = w.yaw; o.wp = -1; } else { o.x = c(w.path[0][0]); o.z = c(w.path[0][1]); o.wp = 1; setTarget(o); }
  }
  function setTarget(o) { const p = o.who.path[o.wp]; o.tx = c(p[0]); o.tz = c(p[1]); HW.bfs(tileOf(o.tx), tileOf(o.tz), o.d); }
  const intr = id => M.INT.find(o => o.id === id);
  function saveCp() { S.cp = { stage: S.stage, corr: Math.min(S.corr, 1), stamps: S.stamps, F: Object.assign({}, S.F), st: CORR.map(o => o.state === 'seen' ? 1 : o.state === 'stamped' ? 2 : 0) }; }
  function go(n, quiet) {
    S.stage = n; const st = STAGES[n]; objective(st.o); S.clock = Math.max(S.clock, st.t);
    intr('ledger').on = n === 0; intr('rawcard').on = n === 1; intr('stamp').on = n >= 1 && !S.F.stamp; intr('tv').on = false;
    intr('anouk').on = n === 2; intr('gatekey').on = n >= 3 && !S.F.gatekey; intr('boxkey').on = n >= 3 && !S.F.boxkey; intr('box51').on = n >= 3 && n < 5;
    M.doorAt[M.idx(5, 13)].locked = n < 2 ? 'Not without your raw score. It is in the archive, across the corridor.' : null;
    M.doorAt[M.idx(33, 29)].locked = S.F.gatekey ? null : 'Chained. A notice: QUAI FERMÉ PAR AVIS DE BROUILLARD. The sacristan keeps the key.';
    if (!quiet) saveCp(); updHud();
  }
  function useInt(o) {
    if (o.door) { const d = o.door; if (d.locked) { say(d.locked, ''); A.rattle(0); return; } d.want = d.want ? 0 : 1; A.latch(0); if (d.want) A.creak(0, 0.07); return; }
    const id = o.id;
    if (id === 'witness') return witness(o.c);
    if (id === 'ledger') {
      A.pencil();
      return showPaper('<h3>BUREAU DES CLASSEMENTS — COPYING ROOM C<br>NIGHT LEDGER, SHEET 212</h3><div class="row"><span>NAME</span><span>RAW</span><span>COEFF.</span><span>FINAL RANK</span></div><div class="row"><span>LE GOFF, Y.</span><span>301</span><span>0.86</span><span>3,988</span></div><div class="row"><span>MORVAN, S.</span><span>344</span><span>0.86</span><span>3,107</span></div><div class="row now"><span>KERBRAT, O.</span><span>388</span><span>0.86</span><span>2,650</span></div><div class="row"><span>MADEC, C.</span><span>233</span><span>0.86</span><span>4,412</span></div><div style="margin-top:1em;font-size:0.82em">You have copied the first and last columns four hundred times tonight. Nobody is asked to copy the middle one.<br><br>Tonight you read it. Every line is multiplied by the same number.<br><br>KERBRAT, O. is you.</div>', 'card', () => {
        intr('ledger').on = false; after(1.4, () => { A.sample('static', 0.5, -0.4, 0.2); A.tvTone(2.5); intr('tv').on = true; hint('The television has come on by itself.', 6); });
      });
    }
    if (id === 'tv') {
      return showPaper('<div class="bars"></div>THIS IS NOT A TEST.<br><br>A FOG ADVISORY IS IN EFFECT FOR THE OLD HARBOUR.<br><br>DO NOT COUNT THE PEOPLE IN YOUR HOME.<br><br>IF YOU ARE CALLED BY A NUMBER, DO NOT ANSWER.<br><br>IF SOMEONE IN YOUR HOME KNOWS THEIR RANK, DO NOT ASK THEM WHAT IT IS.<br><br>STAY UNCOUNTED UNTIL MORNING.<div class="foot">CANAL 3 &nbsp;·&nbsp; 02:14</div>', 'tv', () => { say(['The station goes off the air at midnight. It is a quarter past two.', 'Madame Szabó keeps the raw scores across the corridor. Mine is in there.']); hint('The violet stamp on the next desk is the Bureau’s. You could take it.', 7); go(1); });
    }
    if (id === 'stamp') { S.F.stamp = true; o.on = false; A.latch(0); say(['The violet stamp. Every card in the Republic has been under one of these.']); hint('Q — stamp someone at arm’s length. It stops them. The Bureau says the ink is necessary.', 9); updHud(); return; }
    if (id === 'rawcard') {
      return showPaper('<h3>NOTE BRUTE — RAW SCORE</h3><div class="row"><span>KERBRAT, ODILE</span><span>COPYING CLERK</span></div><div class="row now"><span>RAW SCORE</span><span>388</span></div><div style="margin-top:1em;font-size:0.82em">Stamped in black. Nobody has multiplied this one.<br><br>Pinned to it, in a small upright hand:<br><br><i>We keep everything here. We correct nothing. Take yours and know it by heart. A living person can always say their raw score. If the fog comes, go to the Imprimerie Ackermeer and ask for A.D. Give her this number, never the other one.<br><br>— I. Szabó, Archivist</i></div>', 'card', () => { S.F.raw = true; A.bell(0.14, 0.3); say(['Three hundred and eighty-eight. Not two thousand six hundred and fifty.']); go(2); });
    }
    if (id === 'anouk') {
      o.on = false; A.pencil();
      say(['Raw score. Not your rank. Quickly.'], 'ANOUK'); say(['“Three hundred and eighty-eight.”']);
      say(['Good. A corrected one smiles and gives you the rank. You are still all here.', 'Watch their shadows under the lamps. They fall short. They never reach the feet.', 'Do not correct them back. Whatever is doing this does not mind which way the correction goes.', 'Write them down instead. Who they were. Stand where they cannot see you and take your time.', 'Box 51, at the post office on the quay, takes what cannot be edited. Its key is on the mantel at number 6.', 'The quay is chained for the advisory. The sacristan left that key on his altar. Go. I will keep setting type, so it exists.'], 'ANOUK');
      S.F.registre = true; after(3, () => go(3)); return;
    }
    if (id === 'gatekey') { S.F.gatekey = true; o.on = false; A.latch(0); say(['The quay key, under the altar cloth where he always leaves it.']); keysDone(); return; }
    if (id === 'boxkey') { S.F.boxkey = true; o.on = false; A.latch(0); say(['A small brass key on a tag: 51.']); keysDone(); return; }
    if (id === 'hymnal') return showPaper('<h3>FIELD GUIDE: THE CORRECTED</h3><div style="font-size:0.84em">A corrected person is not a monster. That is what makes them hard to find. They are a person multiplied by a number less than one. Everything about them is still there. There is simply less of it.<br><br>1. They answer questions about themselves with numbers.<br>2. They cannot remember their raw score.<br>3. In fog, their shadow falls about fourteen per cent short of where it should.<br>4. They are very helpful. They will offer to correct you.<br>5. Sooner or later they all say: “We are not cruel. We are necessary.”<br><br><b>Do not correct them back.</b> Write down what they were like before. Keep it somewhere it cannot be edited. Do not tell them your number.</div>', '');
    if (id === 'chart') return showPaper('FOG CHART — pencil, on squared paper, pinned beside the coffee machine.\n\nThree channels. The harbour channel is marked in a clerk’s tidy hand:\n\n    LIFTS 07:50.\n\nUnderneath, older, in a different hand:\n\n    It lifted at 07:52.\n\nSomebody has checked this against the dawn every morning for years. It is never wrong by more than two minutes.\n\nSomebody thought it was worth being right about, with nobody watching.', '');
    if (id === 'box51') {
      if (!S.F.boxkey) { say(['Locked. The postmaster keeps the key at home. Number 6, Rue des Rangs.']); A.rattle(0); return; }
      A.latch(0); $('chTxt').innerHTML = 'The Registre goes into Box 51. ' + S.seen + ' of them written down, as they were.<br><br>On the last line is your own entry, in your own hand:<br><br><b>KERBRAS, O. — raw 388.</b><br><br>You have misspelled your own name. The fog is at the door, very politely. It would only take a moment to put it right.';
      $('choice').classList.add('show'); S.mode = 'choice'; unlockPtr(); return;
    }
  }
  function keysDone() { updHud(); go(S.F.gatekey && S.F.boxkey ? 4 : 3, !(S.F.gatekey && S.F.boxkey)); if (S.F.gatekey && S.F.boxkey) A.bell(0.16, 0); }
  function choose(n) {
    $('choice').classList.remove('show'); S.mode = 'play'; lockPtr(); S.F.fixed = n === 2; intr('box51').on = false;
    if (n === 2) { flash(0.8); A.stamp(); say(['KERBRAT. There. It is right now.', 'The box closes by itself.']); } else say(['You post it as it is. Wrong, and yours.']);
    S.clock = 470; go(5); S.fin = { t: 0, hold: 0, spawned: false, ev: 0 }; A.bell(0.3, 0.4); after(1.2, () => A.bell(0.3, 0.4));
  }

  // ---------- the corrected ----------
  function witness(o) {
    o.state = 'seen'; o.short = false; o.rig.bow = 0.45; S.seen++; A.pencil(); A.chime(true); updHud();
    const w = o.who; say([w.n + '. ' + w.job + '. Raw score ' + w.raw + '.']);
    after(2.2, () => say(['“' + w.raw + '. I had forgotten that.”'], 'THE CORRECTED'));
    if (!S.F.w1) { S.F.w1 = true; hint('Written down, as they were. The shadow has come back to the feet. They are still smaller.', 8); }
  }
  function stampNear() {
    if (!S.F.stamp || S.mode !== 'play') return;
    if (S.fin && S.fin.spawned) return ending('necessary');
    let best = null, bd = 2.7; for (const o of CORR) { if (o.state === 'seen' || o.state === 'stamped') continue; const d = Math.hypot(o.x - P.x, o.z - P.z); if (d < bd && viewDot(o.x, o.z) > 0.45) { bd = d; best = o; } }
    if (!best) { A.dry(); return; }
    best.state = 'stamped'; best.rig.setScale(0.74); best.rig.bow = 0.6; S.stamps++; S.count = Math.max(0, S.count - 2); A.stamp(); flash(0.7); updHud();
    say(['“Thank you.”'], 'THE CORRECTED'); say(['There is a little less of them than there was.']);
    if (S.stamps === 1) hint('The fog came closer. It only needs someone to make a correction.', 8);
  }
  function corrected(why) {
    S.corr++; S.count = 0; S.immune = 6; flash(1); A.stamp(); A.sting(false); A.litany(0.12, 0); updHud(); objective(S.obj);
    for (const o of CORR) if (o.state === 'count' || o.state === 'follow') { o.state = 'patrol'; o.noticeT = 0; if (o.wp >= 0) setTarget(o); }
    for (const f of FAM) { f.counted = false; f.lookT = 0; } S.home = 0;
    say(['“Thank you. Improvement is painless.”'], 'THE CORRECTED');
    if (S.corr >= 3) return after(1.8, gameOver);
    hint(why || 'You have been counted. × 0.86. There is a little less of you.', 8);
  }
  function gameOver() {
    S.mode = 'dead'; unlockPtr(); $('dead').classList.add('show'); A.powerDown();
  }
  function retry() {
    $('dead').classList.remove('show'); const cp = S.cp; S.corr = cp.corr; S.stamps = cp.stamps; S.F = Object.assign({}, cp.F); S.count = 0; S.immune = 4; S.fin = null; S.call = null; S.timers = []; S.subQ = []; S.lift = 0; MARCH.length = 0; fogman.root.visible = false;
    S.seen = 0; CORR.forEach((o, i) => { placeCorr(o); if (cp.st[i] === 1) { o.state = 'seen'; o.short = false; o.rig.bow = 0.45; S.seen++; } else if (cp.st[i] === 2) { o.state = 'stamped'; o.rig.setScale(0.74); o.rig.bow = 0.6; } });
    const sp = STAGES[cp.stage].sp; P.x = c(sp[0]); P.z = c(sp[1]); look(sp[2], 0); P.vx = P.vz = 0; S.mode = 'play'; lockPtr(); go(cp.stage, true);
    if (cp.stage === 5) { S.fin = { t: 0, hold: 0, spawned: false, ev: 0 }; }
  }
  function sees(o) {
    const dx = P.x - o.x, dz = P.z - o.z, d = Math.hypot(dx, dz), R = (7.5 + (P.flash ? 2.5 : 0)) * (1 + 0.08 * S.stamps);
    if (d > R) return 0; const dot = (dx * Math.sin(o.yaw) + dz * Math.cos(o.yaw)) / (d + 1e-5);
    if (dot < 0.35 && d > 2.0) return 0; if (!HW.los(o.x, o.z, P.x, P.z)) return 0; return 1.25 - d / R;
  }
  function moveTo(o, tx, tz, spd, dt) {
    const mx = tx - o.x, mz = tz - o.z, ml = Math.hypot(mx, mz); if (ml < 0.05) return 0;
    const st = Math.min(ml, spd * dt), r = HW.collide(o.x + mx / ml * st, o.z + mz / ml * st, 0.24); o.x = r[0]; o.z = r[1];
    let dy = Math.atan2(mx, mz) - o.yaw; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI; o.yaw += dy * Math.min(1, dt * 6); return spd;
  }
  function updCorrected(dt) {
    let counting = 0; S.pT -= dt; const reb = S.pT <= 0; if (reb) { S.pT = 0.4; HW.bfs(tileOf(P.x), tileOf(P.z), M.dP); }
    for (const o of CORR) {
      let spd = 0, mode = 'idle'; const d = Math.hypot(P.x - o.x, P.z - o.z);
      if (o.state === 'seen' || o.state === 'stamped') mode = 'bow';
      else if (o.state === 'march') {
        if (S.lift > 0) { mode = 'bow'; o.rig.bow = 0.4; } else if (o.z < o.stopZ) spd = moveTo(o, o.laneX, o.stopZ, 0.95, dt); else { o.yaw = Math.atan2(P.x - o.x, P.z - o.z); mode = S.fin.hold > 4 ? 'count' : 'idle'; if (mode === 'count') { o.sayT -= dt; if (o.sayT <= 0) { o.sayT = 1.1 + o.i * 0.13; const pn = pan(o.x, o.z); A.count(++o.cnt, pn.pan, 0.07); } } }
        if (S.lift <= 0 && d < 1.7) S.count += 2.6 * dt, counting++;
      } else {
        const v = (S.immune > 0 || S.fin) ? 0 : sees(o);
        if (o.state === 'count') {
          if (v > 0) { o.yaw = Math.atan2(P.x - o.x, P.z - o.z); S.count += v * 0.95 * dt; counting++; o.lost = 0; mode = 'count'; o.sayT -= dt; if (o.sayT <= 0) { o.sayT = 0.95; const pn = pan(o.x, o.z); A.count(++o.cnt, pn.pan, 0.12 * pn.gain + 0.03); } }
          else { o.lost += dt; mode = 'count'; if (o.lost > 1.2) { o.state = 'follow'; o.followT = 7; } }
        } else {
          if (v > 0) { o.noticeT += dt; if (o.noticeT > 0.5) { o.state = 'count'; o.cnt = 0; o.sayT = 0.2; if (!S.F.firstCount) { S.F.firstCount = true; say(['“Excuse me. You have not been counted.”'], 'THE CORRECTED'); hint('Break their line of sight. Do not let the count reach five.', 7); } } } else o.noticeT = Math.max(0, o.noticeT - dt);
          if (o.state === 'follow') { o.followT -= dt; const n = HW.stepToward(o.x, o.z, M.dP); if (n) spd = moveTo(o, n[0], n[1], 1.5, dt); if (o.followT <= 0) { o.state = 'patrol'; if (o.wp >= 0) setTarget(o); } }
          else if (o.wp >= 0) {
            if (o.wait > 0) o.wait -= dt;
            else if (Math.hypot(o.tx - o.x, o.tz - o.z) < 0.35) { o.wait = 2.5 + Math.random() * 2.5; o.wp = (o.wp + 1) % o.who.path.length; setTarget(o); }
            else { const n = HW.stepToward(o.x, o.z, o.d); if (n) spd = moveTo(o, n[0], n[1], 1.05, dt); else spd = moveTo(o, o.tx, o.tz, 1.05, dt); }
          } else if (o.who.at) { const hx = c(o.who.at[0]), hz = c(o.who.at[1]); if (Math.hypot(hx - o.x, hz - o.z) > 0.4) { HW.bfs(tileOf(hx), tileOf(hz), o.d); const n = HW.stepToward(o.x, o.z, o.d); spd = n ? moveTo(o, n[0], n[1], 1.05, dt) : moveTo(o, hx, hz, 1.05, dt); } else { let dy = o.who.yaw - o.yaw; while (dy > PI) dy -= 2 * PI; while (dy < -PI) dy += 2 * PI; o.yaw += dy * Math.min(1, dt * 3); } }
          if (spd > 0 && d < 14) { o.stepT = (o.stepT || 0) - dt; if (o.stepT <= 0) { o.stepT = 0.62; const pn = pan(o.x, o.z); A.step('conc', 0.1 * pn.gain * pn.gain, pn.pan); } }
        }
      }
      o.spd = spd; const r = o.rig; r.root.position.set(o.x, 0, o.z); r.root.rotation.y = o.yaw; r.pose(dt, spd, S.t, mode);
      const a = HW.ambAt(o.x, o.z); r.setAmb(a[0] * 1.15 + 0.012, a[1] * 1.15 + 0.012, a[2] * 1.15 + 0.014);
      HW.updShadow(r.shadow, o.x, o.z, 1.7 * r.scale, o.short);
    }
    if (!counting) S.count = Math.max(0, S.count - 0.6 * dt);
    if (S.immune > 0) S.immune -= dt;
    if (S.count >= 5 && S.mode === 'play') corrected();
    S.counting = counting;
  }
  function updFamily(dt) {
    const Z = HW.zoneAt(P.x, P.z), inHome = Z && Z.name === 'house';
    if (inHome) { S.homeOut = 0; if (!S.F.homeHint) { S.F.homeHint = true; hint('Five at a table laid for four. DO NOT COUNT THEM. Do not look at any one of them for long.', 9); } }
    else if (S.home > 0 && (S.homeOut += dt) > 6) { S.home = 0; for (const f of FAM) { f.counted = false; f.lookT = 0; } }
    let tgt = null, td = 0.972; if (inHome && S.immune <= 0) for (const f of FAM) { if (f.counted) continue; const dv = viewDot(f.x, f.z); if (dv > td && Math.hypot(f.x - P.x, f.z - P.z) < 9) { td = dv; tgt = f; } }
    for (const f of FAM) {
      const d = Math.hypot(f.x - P.x, f.z - P.z), r = f.rig;
      if (f === tgt) { f.lookT += dt; if (f.lookT > 0.7) { f.counted = true; S.home++; A.count(S.home, 0, 0.16); if (S.home >= 5) corrected('You counted them. There were five. Now there is a little less of you.'); } } else f.lookT = Math.max(0, f.lookT - dt * 0.5);
      let hy = 0; if (inHome && (f.child || S.home >= 3)) { hy = Math.atan2(P.x - f.x, P.z - f.z) - f.yaw; while (hy > PI) hy -= 2 * PI; while (hy < -PI) hy += 2 * PI; hy = clamp(hy, -1.9, 1.9); }
      r.headYaw = hy; r.pose(dt, 0, S.t, 'sit'); if (d < 16) { const a = HW.ambAt(f.x, f.z); r.setAmb(a[0], a[1], a[2]); }
    }
    let ay = Math.atan2(P.x - anouk.x, P.z - anouk.z) - anouk.yaw; while (ay > PI) ay -= 2 * PI; while (ay < -PI) ay += 2 * PI; anouk.headYaw = clamp(ay, -1.2, 1.2); anouk.pose(dt, 0, S.t, 'idle');
    const a = HW.ambAt(anouk.x, anouk.z); anouk.setAmb(a[0], a[1], a[2]); HW.updShadow(anouk.shadow, anouk.x, anouk.z, 1.7, false);
  }
  function updCalls(dt) {
    const Z = HW.zoneAt(P.x, P.z);
    if (S.call) { S.call.t -= dt; if (S.call.t <= 0) { S.call = null; S.callT = 60 + Math.random() * 40; if (!S.F.callOk) { S.F.callOk = true; hint('You did not answer. Good.', 4); } } return; }
    if (S.stage < 2 || S.fin || !Z || !Z.out) return;
    if ((S.callT -= dt) <= 0) startCall();
  }
  function startCall() { S.call = { t: 6 }; A.horn(0.05, 0); say(['“' + RANK + '?”'], 'A VOICE IN THE FOG'); }
  function answerCall() {
    S.call = null; S.callT = 70; S.count = Math.min(4.6, S.count + 3); flash(0.5); A.sting(false); hint('IF YOU ARE CALLED BY A NUMBER, DO NOT ANSWER.', 7);
    CORR.filter(o => o.state === 'patrol').sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)).slice(0, 2).forEach(o => { o.state = 'follow'; o.followT = 10; });
    if (S.fin && S.fin.spawned) corrected('You answered to your number.');
  }
  function updFinale(dt) {
    const f = S.fin; f.t += dt;
    const onMole = HW.zoneAt(P.x, P.z) && HW.zoneAt(P.x, P.z).name === 'mole';
    if (!f.spawned && onMole && P.z > c(38)) {
      f.spawned = true; A.sting(true); let n = 0;
      for (const o of CORR) { if (o.state === 'seen' || o.state === 'stamped') continue; o.state = 'march'; o.laneX = c(38.5) + (n % 2 ? 0.55 : -0.55); o.x = o.laneX; o.z = c(33.4) - n * 0.9; o.stopZ = c(43.9) - Math.floor(n / 2) * 1.0; o.yaw = 0; o.cnt = 0; o.sayT = n * 0.2; n++; }
      fogman.root.visible = true; fogman.x = c(38.5); fogman.z = c(34.6); hint('Behind you. Do not turn back into them.', 6);
    }
    if (f.spawned) {
      if (S.lift <= 0 && fogman.z < c(44.6)) fogman.z += 0.95 * dt;
      if (S.lift <= 0) { f.dr = (f.dr || 0) - dt; if (f.dr <= 0) { f.dr = 1.5; A.drum(0.32); } }
      fogman.root.position.set(fogman.x, 0, fogman.z); fogman.root.rotation.y = Math.atan2(P.x - fogman.x, P.z - fogman.z); fogman.pose(dt, fogman.z < c(44.6) && S.lift <= 0 ? 0.9 : 0, S.t, 'idle'); fogman.setAmb(0.012, 0.012, 0.016);
      if (S.lift <= 0 && Math.hypot(P.x - fogman.x, P.z - fogman.z) < 1.9) { S.count += 2.6 * dt; }
      const atEnd = tileOf(P.z) >= M.ends.z0;
      if (atEnd && S.lift <= 0) {
        f.hold += dt; S.clock = 470 + f.hold / 30 * 2;
        if (f.ev === 0 && f.hold > 5) { f.ev = 1; say(['It has stopped at the edge of the lamp. It is waiting to be counted.', 'I am not going to count it.']); }
        if (f.ev === 1 && f.hold > 12) { f.ev = 2; S.call = { t: 6 }; say(['“' + RANK + '?”'], 'A VOICE IN THE FOG'); }
        if (!f.ch && f.hold > 16) { f.ch = 1; A.litany(0.13, 0); say(['“We are not cruel. We are necessary.”'], 'THE CORRECTED'); }
        if (f.ev === 2 && f.hold > 20) { f.ev = 3; if (S.F.stamp) hint('The stamp is in your hand. One correction would end this. [Q]', 7); else say(['Seven-fifty. Write it down.']); }
        if (f.hold >= 30) { S.lift = 0.001; S.clock = 472; A.bell(0.4, 0); after(1.4, () => A.bell(0.4, 0)); say(['Seven fifty-two.', 'It lifts.']); after(8, () => ending(S.F.fixed ? 'necessary' : S.stamps ? 'seen' : 'uncounted')); }
      }
    }
    if (S.lift > 0) { S.lift = Math.min(1, S.lift + dt / 6); if (S.lift > 0.35) fogman.root.visible = false; }
  }
  function seenEnds() { const got = (store.get('seen') || '').split(',').filter(Boolean); $('seen').textContent = got.length ? 'ENDINGS FOUND ' + got.length + ' / 3' : ''; return got; }
  function ending(kind) {
    if (S.mode === 'end') return; S.mode = 'end'; unlockPtr(); const got = seenEnds(); if (got.indexOf(kind) < 0) { got.push(kind); store.set('seen', got.join(',')); }
    if (kind === 'necessary') { flash(1.2); A.stamp(); }
    const n = S.seen, k = S.stamps, foot = '<span>FROM THE SILENT WITNESS ARCHIVE. KEEP EVERYTHING. CORRECT NOTHING.</span>';
    const E = {
      uncounted: ['UNCOUNTED', '07:52. The fog lifts off the Môle two minutes late, as it has every morning that anyone bothered to check.<br><br>They are still there, and still smaller than they were. So is the town. Nothing has been put right.<br><br>But the Registre is in Box 51 with ' + n + (n === 1 ? ' name' : ' names') + ' in it and one misspelling, and none of it can be edited now.<br><br>You were seen. You were not saved. You were not counted.'],
      seen: ['SEEN, NOT SAVED', '07:52. The fog lifts. You left the last page as it was.<br><br>But you used the stamp ' + (k === 1 ? 'once' : k + ' times') + ' tonight, and ' + (k === 1 ? 'one person is' : k + ' people are') + ' a little less than the Registre says they were.<br><br>It only ever needed someone to make a correction. Tonight it was you.<br><br>' + n + ' written down. ' + k + ' stamped. Both are in the box.'],
      necessary: ['NECESSARY', 'You put it right. It only took a moment.<br><br>The fog does not lift. It comes in, very politely, and thanks you.<br><br>On the last line of the Registre, under your name, in a different hand, very neat:<br><br><b style="color:#9a78e8">Coefficient applied: 0.86. Thank you.</b><br><br>You are not cruel. You are necessary.']
    }[kind];
    $('endH').textContent = E[0]; $('endTxt').innerHTML = E[1] + foot; $('end').classList.add('show');
  }

  // ---------- player ----------
  function pickInt() {
    let best = null, bs = 1e9; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
    for (const o of M.INT) { if (!o.on) continue; const dx = o.x - P.x, dz = o.z - P.z, d = Math.hypot(dx, dz); if (d > o.r) continue; const dot = (dx * fx + dz * fz) / (d + 1e-4); if (d > 0.55 && dot < 0.5) continue; if (!o.door && !M.losTiles(P.x, P.z, o.x, o.z)) continue; const sc = d - dot * 0.9 + (o.door ? 0.35 : 0); if (sc < bs) { bs = sc; best = o; } }
    if (best || S.fin) return best;
    let bd = 0.93; for (const o of CORR) { if (o.state !== 'patrol' && o.state !== 'follow') continue; const d = Math.hypot(o.x - P.x, o.z - P.z); if (d < 1.5 || d > 9.5) continue; const dot = viewDot(o.x, o.z); if (dot > bd && HW.los(P.x, P.z, o.x, o.z)) { bd = dot; best = o.int; } }
    return best;
  }
  function updInteract(dt) {
    const pr = $('prompt'), o = pickInt(); if (o !== S.cur) { S.cur = o; S.holdT = 0; }
    pr.classList.toggle('call', !o && !!S.call);
    if (!o) { if (S.call) { pr.style.display = 'block'; pr.children[1].textContent = 'ANSWER'; pr.children[2].style.display = 'none'; } else pr.style.display = 'none'; return; }
    if (o.door) o.label = o.door.locked ? 'TRY DOOR' : o.door.want ? 'CLOSE' : 'OPEN';
    pr.style.display = 'block'; pr.children[1].textContent = (o.hold ? 'HOLD — ' : '') + o.label; const bar = pr.children[2];
    if (o.hold) { bar.style.display = 'block'; if (K.KeyE) { S.holdT += dt; if (S.holdT >= o.hold) { S.holdT = 0; K.KeyE = false; useInt(o); return; } } else S.holdT = Math.max(0, S.holdT - dt * 2); bar.firstChild.style.width = (100 * S.holdT / o.hold) + '%'; } else bar.style.display = 'none';
  }
  function updPlayer(dt) {
    if (K.ArrowLeft) P.tyaw += dt * 2.2; if (K.ArrowRight) P.tyaw -= dt * 2.2;
    if (S.nolock && S.mIn && Math.abs(S.mx) > 0.8 && document.pointerLockElement !== $('view')) P.tyaw -= Math.sign(S.mx) * (Math.abs(S.mx) - 0.8) / 0.2 * 2.6 * dt;
    const k = Math.min(1, dt * 20); P.yaw += (P.tyaw - P.yaw) * k; P.pitch += (P.tpitch - P.pitch) * k;
    let mx = 0, mz = 0; if (K.KeyW) mz += 1; if (K.KeyS) mz -= 1; if (K.KeyD) mx += 1; if (K.KeyA) mx -= 1;
    const run = !!(K.ShiftLeft || K.ShiftRight) && mz > 0 && !P.exhaust, sm = Math.pow(0.93, S.corr), sp = (run ? 4.7 : 3.1) * sm;
    const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
    let tx = fx * mz + rx * mx, tz = fz * mz + rz * mx; const tl = Math.hypot(tx, tz); if (tl > 0) { tx = tx / tl * sp; tz = tz / tl * sp; }
    P.vx += (tx - P.vx) * Math.min(1, dt * 10); P.vz += (tz - P.vz) * Math.min(1, dt * 10);
    const ox = P.x, oz = P.z, r = HW.collide(P.x + P.vx * dt, P.z + P.vz * dt, 0.27); P.x = r[0]; P.z = r[1];
    const moved = Math.hypot(P.x - ox, P.z - oz); P.speed = moved / dt;
    if (run && P.speed > 2) { P.stam -= 13 * dt; P.regenT = 1.1; if (P.stam <= 0) { P.stam = 0; P.exhaust = true; } } else { P.regenT -= dt; if (P.regenT <= 0) P.stam = Math.min(100, P.stam + 12 * dt); if (P.stam > 30) P.exhaust = false; }
    P.stepAcc += moved; if (P.stepAcc > (run ? 1.05 : 0.8)) { P.stepAcc = 0; const Z = HW.zoneAt(P.x, P.z); A.step(Z ? Z.step : 'conc', run ? 0.26 : 0.14, 0); }
    P.bob += moved * 6; P.eye += (1.62 * Math.pow(0.86, S.corr) - P.eye) * Math.min(1, dt * 2);
    const st = $('stam'); st.style.opacity = P.stam < 99 ? 0.8 : 0; st.firstChild.style.width = P.stam + '%';
    if (S.stage === 2 && !S.F.lobbyHint && HW.zoneAt(P.x, P.z) && HW.zoneAt(P.x, P.z).name === 'lobby') { S.F.lobbyHint = true; hint('The night porter, counting his keys. His shadow does not reach his feet. Stay behind him — or HOLD E from behind to write down who he was.', 11); }
    if (S.stage === 2 && !S.F.pressHint && tileOf(P.z) >= 14) { S.F.pressHint = true; say(['Fog on Rue des Rangs. It is moving against the wind.']); hint('F — torch. They see a lit torch from further away.', 7); }
  }
  function update(dt) {
    S.t += dt;
    for (let i = S.timers.length - 1; i >= 0; i--) { const t = S.timers[i]; t.t -= dt; if (t.t <= 0) { S.timers.splice(i, 1); t.fn(); } }
    updPlayer(dt); if (S.mode !== 'play') return;
    updInteract(dt); updCorrected(dt); if (S.mode !== 'play') return; updFamily(dt); updCalls(dt); if (S.fin) updFinale(dt); updSubs(dt); HW.updDoors(dt);
    if (!S.fin) { const nx = STAGES[Math.min(5, S.stage + 1)].t - 2; if (S.clock < nx) S.clock = Math.min(nx, S.clock + dt / 9); }
    S.fade = Math.min(1, S.fade + dt * 0.6);
    if (S.subl && S.stage >= 1 && S.lift <= 0) { S.sublT -= dt * (1 + S.corr * 0.6 + S.count * 0.3 + S.stamps * 0.3); if (S.sublT <= 0) { S.sublT = 13 + Math.random() * 20; S.lastSubl = subliminal(); } }
    for (const w of WATCH) { if (Math.hypot(w.x - P.x, w.z - P.z) > 22) continue; w.headYaw = clamp(wrapA(Math.atan2(P.x - w.x, P.z - w.z) - w.yaw), -1.5, 1.5); w.pose(dt, 0, S.t, 'idle'); const a = HW.ambAt(w.x, w.z); w.setAmb(a[0] * 0.55 + 0.01, a[1] * 0.55 + 0.01, a[2] * 0.55 + 0.014); }
    S.hornT -= dt; if (S.hornT <= 0) { S.hornT = 28 + Math.random() * 30; const Z = HW.zoneAt(P.x, P.z); A.horn(Z && Z.out ? 0.1 : 0.03, Math.random() * 1.6 - 0.8); }
  }
  const FOG0 = new THREE.Color(0x262c33), FOG1 = new THREE.Color(0xb8aea0), FOGV = new THREE.Color(0x2c2440);
  function common(dt) {
    U.uTime.value += dt; const cam = HW.camera;
    cam.position.set(P.x, P.eye + Math.sin(P.bob) * 0.035 * clamp(P.speed / 3, 0, 1), P.z); cam.rotation.set(P.pitch, P.yaw, Math.sin(P.bob * 0.5) * 0.01 + Math.sin(S.t * 0.9) * 0.005);
    U.uPower.value = 0; U.uFlI.value += ((P.flash ? 1.05 : 0) - U.uFlI.value) * Math.min(1, dt * 20);
    const cp = Math.cos(P.pitch); P.fd.set(-Math.sin(P.yaw) * cp, Math.sin(P.pitch), -Math.cos(P.yaw) * cp); U.uFlDir.value.copy(P.fd); U.uFlPos.value.set(P.x, P.eye - 0.1, P.z);
    const Z = M ? HW.zoneAt(P.x, P.z) : null, out = !!(Z && Z.out);
    const far = S.lift > 0 ? 15 + S.lift * 50 : out ? Math.max(7.5, 15.5 - 1.4 * S.stamps) + Math.sin(S.t * 0.23) * 1.2 : 21;
    U.uFogFar.value += (far - U.uFogFar.value) * Math.min(1, dt * 1.5);
    U.uFogCol.value.copy(FOG0).lerp(FOGV, clamp(S.stamps * 0.12 + S.count * 0.05, 0, 0.6)).lerp(FOG1, S.lift * S.lift); HW.renderer.setClearColor(U.uFogCol.value, 1);
    U.uEye.value += ((1.4 + S.lift * 10) - U.uEye.value) * Math.min(1, dt * 3);
    U.uDynCol.value[0].set(0, 0, 0); U.uDynCol.value[1].set(0, 0, 0);
    if (S.flashT > 0) S.flashT -= dt * 1.4;
    PU.uFlashCol.value.set(0.36, 0.16, 0.7); PU.uFlash.value = clamp(S.flashT, 0, 0.9);
    PU.uFade.value = S.fade; PU.uIns.value = clamp(0.04 + 0.13 * S.corr + S.count * 0.05, 0, 0.8) * (1 - S.lift); PU.uChase.value = S.counting ? 0.3 : 0; PU.uPulse.value = 0.5 + 0.5 * Math.sin(S.t * 6); PU.uCold.value = 0.3 * (1 - S.lift); PU.uDmg.value = 0;
    if (S.sublOn > 0) { S.sublOn -= dt; if (S.sublOn <= 0) $('subl').style.opacity = 0; }
    if (S.ghostOn > 0) { S.ghostOn -= dt; if (S.ghostOn <= 0 && ghost) ghost.root.visible = false; }
    let cl = 0; const zn = Z ? Z.name : '';
    if (S.mode === 'title' || S.mode === 'end' || S.mode === 'dead') cl = 0.12; else if (S.mode === 'card' || S.mode === 'choice') cl = 0.25; else if (S.mode === 'paper' || S.mode === 'pause') cl = 0.04;
    else if (S.mode === 'play') cl = ((zn === 'nave' ? 0.14 : zn === 'house' ? 0.08 : out ? 0.035 : 0.015) + S.count * 0.03 + (S.counting > 1 ? 0.1 : 0) + S.stamps * 0.02 + (S.fin && S.fin.spawned ? 0.14 + S.fin.hold * 0.006 : 0)) * (1 - S.lift);
    if (Math.abs(cl - (S.cl === undefined ? -1 : S.cl)) > 0.008 && A.chant(cl)) S.cl = cl;
    if (myShadow && M) HW.updShadow(myShadow, P.x, P.z, 1.7 * Math.pow(0.86, S.corr), S.corr > 0);
    const m = Math.floor(S.clock) % 1440; $('clock').textContent = 'CANAL 3  ·  ' + String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
    const n = Math.floor(S.count), ty = $('tally'), inHome = Z && Z.name === 'house';
    ty.textContent = inHome && S.home ? 'COUNTED  ' + S.home : n ? '|'.repeat(Math.min(4, n)) : ''; ty.style.opacity = (inHome && S.home) || n ? 1 : 0; ty.classList.toggle('hot', S.count > 3.5 || S.home >= 4);
    A.update(dt, { power: out ? 0 : 0.5, outdoor: out, cold: false, ins: clamp(0.15 + 0.12 * S.corr + S.count * 0.08, 0, 1) * (1 - S.lift), fear: clamp(S.count / 5, 0, 1), chase: S.counting ? 0.28 : 0, scrape: 0, scrapePan: 0, tired: clamp(1 - P.stam / 60, 0, 1), dead: S.mode === 'title' || S.mode === 'end' || S.mode === 'dead' });
  }
  function tick(dt) { if (S.mode === 'play') update(dt); if (S.mode !== 'load') common(dt); }
  let last = 0;
  function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; tick(dt); HW.render(); }
  HW.step = (sec, h) => { h = h || 1 / 30; for (let t = 0; t < sec; t += h) tick(h); HW.render(); return S.mode; };

  function lockPtr() { const cv = $('view'); try { const p = cv.requestPointerLock && cv.requestPointerLock(); if (p && p.catch) p.catch(() => { S.nolock = true; }); } catch (e) { S.nolock = true; } }
  function unlockPtr() { try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { } }
  function pause(on) { if (on && S.mode === 'play') { S.mode = 'pause'; $('pause').classList.add('show'); unlockPtr(); } else if (!on && S.mode === 'pause') { $('pause').classList.remove('show'); S.mode = 'play'; lockPtr(); } }
  function begin() {
    S.F = {}; S.timers = []; S.subQ = []; S.subT = 0; $('sub').innerHTML = ''; S.count = 0; S.corr = 0; S.stamps = 0; S.seen = 0; S.immune = 0; S.clock = 134; S.call = null; S.callT = 75; S.home = 0; S.fin = null; S.lift = 0; S.flashT = 0; MARCH.length = 0; fogman.root.visible = false; P.flash = false; P.eye = 1.62; P.stam = 100;
    for (const d of M.doors) { d.open = 0; d.want = 0; } CORR.forEach(placeCorr); for (const f of FAM) { f.counted = false; f.lookT = 0; }
    const sp = STAGES[0].sp; P.x = c(sp[0]); P.z = c(sp[1]); look(sp[2], 0); P.vx = P.vz = 0; S.fade = 0; go(0);
    after(1.5, () => say(['Copying Room C. Night shift. Four hundred lines down, one to go.']));
    hint('MOUSE — look.  WASD — move.  SHIFT — run.  E — use.', 9);
  }
  function bind() {
    addEventListener('keydown', e => {
      if (e.code === 'Tab' || e.code === 'Space' || e.code.indexOf('Arrow') === 0) e.preventDefault(); if (e.repeat) return; K[e.code] = true;
      if (S.mode === 'paper') { if (e.code === 'KeyE' || e.code === 'Escape' || e.code === 'Space') { K.KeyE = false; closePaper(); } return; }
      if (S.mode === 'card') { if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') closeCard(); return; }
      if (S.mode === 'choice') { if (e.code === 'Digit1') choose(1); if (e.code === 'Digit2') choose(2); return; }
      if (e.code === 'Escape') return pause(S.mode === 'play');
      if (S.mode !== 'play') return;
      if (e.code === 'KeyF') { P.flash = !P.flash; A.click(); }
      if (e.code === 'KeyQ') stampNear();
      if (e.code === 'KeyE') { if (S.cur) { if (!S.cur.hold) useInt(S.cur); } else if (S.call) answerCall(); }
    });
    addEventListener('keyup', e => { K[e.code] = false; }); addEventListener('blur', () => { for (const k in K) K[k] = false; });
    document.addEventListener('mousemove', e => { const r = $('stage').getBoundingClientRect(); S.mx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); S.mIn = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; if (S.mode !== 'play') return; if (document.pointerLockElement !== $('view') && !S.nolock) return; P.tyaw -= e.movementX * 0.0023 * S.sens; P.tpitch = clamp(P.tpitch - e.movementY * 0.0023 * S.sens, -1.3, 1.3); });
    $('view').addEventListener('mousedown', () => { if (S.mode === 'play' && document.pointerLockElement !== $('view') && !S.nolock) lockPtr(); });
    $('card').addEventListener('mousedown', closeCard);
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement !== $('view') && S.mode === 'play' && !S.nolock) pause(true); });
    document.addEventListener('pointerlockerror', () => { S.nolock = true; });
    $('start').onclick = () => { A.init(); $('title').classList.remove('show'); card('SAINTE-MIREILLE', '02:14. THE NIGHT AFTER THE FÊTE DE L’ORGE.', begin); };
    $('resume').onclick = () => pause(false); $('c1').onclick = () => choose(1); $('c2').onclick = () => choose(2); $('again').onclick = retry;
    const toTitle = () => { for (const id of ['pause', 'end', 'dead']) $(id).classList.remove('show'); $('title').classList.add('show'); S.mode = 'title'; seenEnds(); };
    $('restart').onclick = toTitle; $('endBtn').onclick = toTitle;
    $('sublChk').checked = S.subl; $('sublChk').onchange = e => { S.subl = e.target.checked; store.set('subl', S.subl ? '1' : '0'); };
    $('cardSeal').innerHTML = SEAL; $('titleSeal').innerHTML = SEAL;
    $('sens').oninput = e => { S.sens = +e.target.value; }; $('vol').oninput = e => A.setVol(+e.target.value);
  }
  addEventListener('load', () => {
    HW.initGfx($('view')); PU = HW.PU;
    HW.loadTextures(() => {
      HW.extraTex(); M = HW.buildTown(); buildPeople(); CORR.forEach(placeCorr); bind();
      const sp = STAGES[0].sp; P.x = c(sp[0]); P.z = c(sp[1]); look(sp[2], 0); S.mode = 'title'; $('load').style.display = 'none'; seenEnds(); requestAnimationFrame(frame);
    });
  });
  HW.dbg = {
    S, P, K, CORR, FAM, WATCH, subliminal, glimpse, get ghost() { return ghost; }, go, witness, stampNear, corrected, startCall, answerCall, choose, ending, retry, useInt,
    begin() { $('title').classList.remove('show'); $('card').classList.remove('show'); S.mode = 'play'; S.nolock = true; begin(); },
    jump(n) { S.F.raw = n >= 2; S.F.registre = n >= 3; if (n >= 4) { S.F.gatekey = S.F.boxkey = true; } const sp = STAGES[n].sp; P.x = c(sp[0]); P.z = c(sp[1]); look(sp[2], 0); go(n); if (n === 5) S.fin = { t: 0, hold: 0, spawned: false, ev: 0 }; },
    tp(tx, tz, y) { P.x = c(tx); P.z = c(tz); if (y !== undefined) look(y, 0); },
    state() { return { mode: S.mode, stage: S.stage, x: +(P.x / T - 0.5).toFixed(1), z: +(P.z / T - 0.5).toFixed(1), count: +S.count.toFixed(2), corr: S.corr, seen: S.seen, stamps: S.stamps, clock: Math.floor(S.clock), cur: S.cur && S.cur.id, call: !!S.call, home: S.home, fin: S.fin && { hold: +S.fin.hold.toFixed(1), spawned: S.fin.spawned }, lift: +S.lift.toFixed(2), who: CORR.map(o => o.state[0] + o.state[1]).join(' ') }; }
  };
})();
