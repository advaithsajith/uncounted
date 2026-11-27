'use strict';
/* UNCOUNTED — Sainte-Mireille, old harbour: the Bureau, two streets, the church, a house, the quay and the Môle. */
(function () {
  const LC = HW.LC, PI = Math.PI;
  const OUT = { out: 1, step: 'conc' };
  const ZD = {
    s: Object.assign({ name: 'street', floor: 'cobble', amb: [0.105, 0.118, 0.14] }, OUT),
    a: Object.assign({ name: 'alley', floor: 'cobble', amb: [0.07, 0.08, 0.098] }, OUT),
    q: Object.assign({ name: 'quay', floor: 'quay', amb: [0.11, 0.124, 0.146] }, OUT),
    m: Object.assign({ name: 'mole', floor: 'wood', amb: [0.105, 0.12, 0.146] }, OUT, { step: 'soft' }),
    w: { name: 'water', floor: 'water', fh: -0.7, out: 1, open: 1, noWalk: 1, amb: [0.05, 0.07, 0.08] },
    o: { name: 'copy', floor: 'floor_lino', wall: 'wall_peel', ceil: 'ceil', h: 2.9, amb: [0.048, 0.053, 0.058], step: 'tile' },
    c: { name: 'corridor', floor: 'floor_lino', wall: 'wall_block', ceil: 'ceil', h: 2.6, amb: [0.035, 0.038, 0.045], step: 'tile' },
    v: { name: 'archive', floor: 'floor_conc', wall: 'wall_wood', ceil: 'ceil', h: 3.0, amb: [0.038, 0.035, 0.032], step: 'conc' },
    l: { name: 'lobby', floor: 'floor_tile', wall: 'stone', ceil: 'ceil', h: 3.6, amb: [0.045, 0.045, 0.048], step: 'tile' },
    i: { name: 'press', floor: 'floor_conc', wall: 'wall_brick', ceil: 'wood', h: 3.0, amb: [0.048, 0.043, 0.035], step: 'conc' },
    n: { name: 'nave', floor: 'floor_tile', wall: 'stone', ceil: 'wood', h: 5.6, amb: [0.035, 0.035, 0.045], step: 'tile' },
    h: { name: 'house', floor: 'wood', wall: 'wallpaper', ceil: 'ceil', h: 2.6, amb: [0.042, 0.035, 0.029], step: 'soft' },
    k: { name: 'cafe', floor: 'floor_tile', wall: 'wall_wood', ceil: 'wood', h: 2.8, amb: [0.048, 0.042, 0.032], step: 'tile' },
    p: { name: 'post', floor: 'floor_lino', wall: 'plaster', ceil: 'ceil', h: 2.7, amb: [0.048, 0.048, 0.048], step: 'tile' }
  };
  const FAC = { default: { tex: 'facade', h: 6.4, vm: 6.4 }, B: { tex: 'bureau', h: 6.4, vm: 6.4 }, C: { tex: 'stone', h: 6.4, vm: 1.6 }, F: { tex: 'facade2', h: 6.4, vm: 6.4 }, G: { tex: 'facade3', h: 6.4, vm: 6.4 } };

  HW.buildTown = function () {
    const L = HW.newLevel(48, 50, ZD, FAC), c = L.c, T = L.T, M = L.M;
    // facades by block
    L.solid('B', 0, 0, 17, 13); L.solid('C', 30, 0, 43, 13); L.solid('F', 14, 17, 28, 23); L.solid('G', 30, 17, 42, 23); L.solid('F', 34, 27, 47, 31); L.solid('G', 5, 17, 12, 23);
    // the Bureau
    L.rect('o', 3, 3, 8, 7); L.rect('c', 10, 3, 10, 11); L.rect('v', 12, 3, 15, 7); L.rect('l', 3, 9, 8, 12);
    // streets
    L.rect('s', 2, 14, 45, 16); L.rect('s', 2, 17, 4, 23); L.rect('s', 2, 24, 45, 26); L.rect('s', 43, 17, 45, 23);
    L.rect('a', 13, 17, 13, 23); L.rect('a', 29, 17, 29, 23); L.rect('a', 33, 27, 33, 31);
    // interiors
    L.rect('i', 18, 18, 24, 22); L.rect('h', 34, 18, 39, 22); L.rect('n', 32, 3, 40, 12); L.rect('k', 10, 28, 16, 30); L.rect('p', 22, 28, 25, 30);
    // harbour
    L.rect('w', 0, 35, 47, 49); L.rect('q', 6, 32, 45, 34); L.rect('m', 38, 35, 39, 46); L.rect('m', 37, 45, 40, 47);
    // doors
    L.door('copy', 9, 5); L.door('arch', 11, 5); L.door('lobby', 9, 10); L.door('bureau', 5, 13);
    L.door('press', 21, 17); L.door('church', 36, 13); L.door('houseN', 36, 17); L.door('houseS', 37, 23);
    L.door('cafe', 13, 31); L.door('post', 23, 31);
    L.door('quaygate', 33, 29, { kind: 'gate', tex: 'gate2', locked: 'Chained. A notice: QUAI FERMÉ PAR AVIS DE BROUILLARD. The sacristan keeps the key.' });

    // ---- street lamps ----
    for (const x of [6, 14, 22, 30, 38, 44]) L.lamp(x, 14, { dz: -0.55 });
    for (const x of [5, 12, 20, 28, 36, 44]) L.lamp(x, 26, { dz: 0.55, dead: x === 20 });
    L.lamp(2, 20, { dx: -0.55 }); L.lamp(45, 20, { dx: 0.55 });
    for (const x of [8, 16, 24, 32]) L.lamp(x, 32, { dz: -0.55 });
    L.lamp(42, 32, { dz: -0.55 }); L.lamp(38, 39, { dx: -0.5 }); L.lamp(39, 43, { dx: 0.5 });
    L.lamp(38, 47, { dx: 0.8, dz: 0.4, col: LC.COLD, I: 1.3, R: 9, h: 4.2 });

    // ---- the Bureau: copy room ----
    for (const [tx, tz] of [[4, 4], [6, 4], [4, 6], [6, 6]]) { L.table(c(tx), c(tz), 1.25, 0.72); B_ledger(c(tx), c(tz)); L.chair(c(tx), c(tz) + 0.62, 0); }
    function B_ledger(x, z) { HW.B.quad('ledger', [x - 0.22, 0.8, z + 0.16], [x + 0.22, 0.8, z + 0.16], [x + 0.22, 0.8, z - 0.16], [x - 0.22, 0.8, z - 0.16], [0, 1, 0]); }
    L.box('wood', c(3) - 0.5, 1.3, c(3) - 0.5, 0.5, 0.06, 0.5); L.box('tvbars', c(3) - 0.5, 1.6, c(3) - 0.5, 0.5, 0.5, 0.45, 0.6); L.box('wood', c(3) - 0.5, 0.65, c(3) - 0.5, 0.1, 1.3, 0.1, 0, 'fit', 1);
    L.light(c(3) - 0.2, 1.6, c(3) - 0.1, [0.6, 0.75, 1.0], 0.9, 4.5);
    L.box('violet', c(4) + 0.4, 0.84, c(6) - 0.1, 0.09, 0.1, 0.09); L.box('wood', c(4) + 0.4, 0.92, c(6) - 0.1, 0.05, 0.08, 0.05);
    L.ceilLight(5, 4, LC.FL, 0.75, 6); L.ceilLight(7, 6.4, LC.FL, 0.6, 5.5);
    L.sign(['CONNAISSEZ', 'VOTRE NUMÉRO'], '#d8d0b0', '#3a2a80', c(5.5), 1.5, 3 * T + 0.03, 1.6, 0.7, 0, 24);
    L.shelf(c(8) + 0.5, c(3.5), 2.6, true, 'shelf');
    L.inter('ledger', c(6), 0.85, c(6), 'COPY THE NEXT LINE', 0, 1.7); L.inter('tv', c(3) - 0.4, 1.6, c(3) - 0.3, 'LOOK AT THE SCREEN', 0, 2.3).on = false;
    L.inter('stamp', c(4) + 0.4, 0.9, c(6) - 0.1, 'TAKE THE VIOLET STAMP', 0, 1.6).on = false;
    // corridor + archive
    L.ceilLight(10, 7.5, LC.FL, 0.4, 5);
    L.sign(['SALLE DES', 'NOTES BRUTES'], '#1c1a16', '#c8b880', 11 * T - 0.03, 2.25, c(5), 1.5, 0.34, -PI / 2, 14);
    L.shelf(c(12.5), 3 * T + 0.24, 3.0, false, 'boxes', 2.6); L.shelf(c(14.5), 8 * T - 0.24, 3.0, false, 'boxes', 2.6); L.shelf(16 * T - 0.24, c(4.5), 2.8, true, 'boxes', 2.6);
    L.table(c(13.5), c(5.5), 1.0, 0.7); L.box('white', c(13.5), 0.81, c(5.5), 0.26, 0.02, 0.18);
    L.ceilLight(13.5, 5, LC.WARM, 0.5, 5.5);
    L.sign(['NOUS GARDONS TOUT.', 'NOUS NE CORRIGEONS RIEN.'], '#2a2218', '#d8c890', c(14), 1.9, 8 * T - 0.46, 2.4, 0.5, PI, 15);
    L.inter('rawcard', c(13.5), 0.85, c(5.5), 'TAKE YOUR RAW SCORE', 0, 1.8).on = false;
    // lobby
    L.table(c(5), c(10) + 0.2, 2.2, 0.8); L.shelf(c(3) - 0.56, c(10.5), 2.4, true, 'boxes', 2.2);
    L.sign(['NOUS NE SOMMES PAS CRUELS.', 'NOUS SOMMES NÉCESSAIRES.'], '#d8d0b0', '#3a2a80', c(5.5), 2.0, 9 * T + 0.03, 3.6, 0.8, 0, 19);
    L.sign(['A. CASTEL', 'DIRECTEUR GÉNÉRAL'], '#1c1a16', '#c8b880', c(7.5), 1.3, 9 * T + 0.03, 1.0, 0.34, 0, 11);
    L.ceilLight(5.5, 10.5, LC.WARM, 0.75, 7);
    L.bench(c(8) + 0.3, c(12), 1.4, false);

    // ---- signs outside ----
    L.sign(['BUREAU DES CLASSEMENTS'], '#1c1c20', '#c8c0a0', c(5), 2.5, 14 * T + 0.03, 4.4, 0.55, 0, 26);
    L.sign(['IMPRIMERIE ACKERMEER'], '#2a1c12', '#d8c080', c(21), 2.45, 17 * T - 0.03, 4.0, 0.5, PI, 24);
    L.sign(['N.-D. DU BROUILLARD'], '#1a1a1c', '#b8b0a0', c(36), 2.6, 14 * T + 0.03, 3.6, 0.5, 0, 24);
    L.sign(['6'], '#20304a', '#e8e0d0', c(37) + 0.2, 1.7, 17 * T - 0.03, 0.3, 0.3, PI, 26);
    L.sign(['CAFÉ DU MÔLE'], '#3a1410', '#e0c890', c(13), 2.45, 32 * T + 0.03, 3.4, 0.5, 0, 26);
    L.sign(['POSTES', 'BOÎTES 1 – 99'], '#c8a820', '#1a1a2a', c(23), 2.4, 32 * T + 0.03, 2.2, 0.7, 0, 22);
    L.sign(['QUAI', 'FERMÉ PAR AVIS DE BROUILLARD'], '#d8d0b0', '#8a1a14', c(33), 2.3, 27 * T - 0.03, 1.5, 0.5, PI, 12);
    L.sign(['PARC DU CLASSEMENT', 'FERMÉ DEPUIS 1961'], '#d8c060', '#2a2218', 46 * T - 0.03, 1.4, c(15), 2.6, 0.7, -PI / 2, 19);
    L.sign(['ÊTES-VOUS DANS', 'LE BROUILLARD ?', 'BOÎTE 51'], '#d8d2c0', '#1a1a1a', c(13) + 0.77, 1.1, c(20), 1.1, 1.0, -PI / 2, 15);
    L.sign(['AVIS DE BROUILLARD', 'RESTEZ NON COMPTÉS', 'JUSQU’AU MATIN'], '#d8d0b0', '#8a1a14', c(24), 1.2, 17 * T - 0.03, 1.5, 1.0, PI, 14);
    L.sign(['FÊTE DE L’ORGE', 'TOUS AU MÔLE'], '#c8a440', '#2a1a10', 2 * T + 0.03, 1.2, c(19), 1.4, 0.9, PI / 2, 16);
    L.sign(['MÔLE →'], '#1c2a3a', '#d8d8d0', c(36), 2.0, 32 * T + 0.03, 1.4, 0.4, 0, 22);

    // ---- street dressing ----
    L.crate(c(9), c(16) + 0.3, 2); L.crate(c(17), c(14) - 0.3, 1); L.barrel(c(26), c(16) + 0.3); L.barrel(c(26) + 0.6, c(16) + 0.35); L.crate(c(40), c(14) - 0.25, 2);
    L.bench(c(32), c(16) + 0.45, 1.8, false); L.bench(c(10), c(24) - 0.45, 1.8, false); L.crate(c(18), c(26) + 0.3, 1); L.barrel(c(24), c(24) - 0.3); L.crate(c(41), c(26) + 0.3, 2);
    L.crate(c(13) - 0.42, c(22), 1, 0.6); L.barrel(c(31), c(26) + 0.3); L.crate(c(3) - 0.3, c(22), 1);
    // quay
    L.crate(c(10), c(34) + 0.2, 2); L.crate(c(11), c(34) + 0.25, 1); L.barrel(c(19), c(34) + 0.2); L.barrel(c(20), c(34) + 0.3); L.crate(c(28), c(32) - 0.2, 2); L.crate(c(30), c(34) + 0.2, 1);
    for (const x of [8, 14, 20, 26, 32, 44]) { L.box('dark', c(x), 0.3, 35 * T - 0.22, 0.26, 0.6, 0.26, 0, 'fit', 1); }
    L.card('net', c(22), 0, 35 * T - 0.5, 2.6, 1.3, 0); L.card('net', c(16), 0, 32 * T + 0.2, 2.0, 1.2, 0);
    // môle
    for (let z = 36; z <= 44; z += 2) { L.box('dark', 38 * T + 0.1, 0.45, c(z), 0.14, 0.9, 0.14); L.box('dark', 40 * T - 0.1, 0.45, c(z), 0.14, 0.9, 0.14); }
    L.box('stone', c(38.5), 0.3, c(46.6), 1.2, 0.6, 1.2, 0, 'fit', 1); L.box('barley', c(38.5), 0.9, c(46.6), 0.8, 0.6, 0.8, 0.4);

    // ---- imprimerie ----
    L.box('press', c(20), 0.8, c(20.5), 1.3, 1.6, 1.0, 0, 'fit', 2); L.box('press', c(22.6), 0.8, c(21.6), 1.3, 1.6, 1.0, 0, 'fit', 2);
    L.shelf(18 * T + 0.24, c(20), 3.6, true, 'type', 1.4); L.table(c(23.6), c(18.6), 1.6, 0.7); L.box('white', c(23.5), 0.8, c(18.6), 0.5, 0.03, 0.36);
    L.ceilLight(21, 20, LC.WARM, 0.9, 7); L.ceilLight(23.6, 18.8, LC.WARM, 0.5, 4);
    L.sign(['« POUR QUE ÇA EXISTE »'], '#2a1c12', '#d8c080', c(21.5), 2.2, 23 * T - 0.03, 3.0, 0.4, PI, 13);
    L.inter('anouk', c(23.6), 1.1, c(18.6), 'RAW SCORE — SAY IT', 0, 2.2).on = false;
    M.sites.anouk = { x: c(24.3), z: c(18.1), yaw: -2.3 };

    // ---- church ----
    for (let z = 6; z <= 10; z++) { L.bench(c(34), c(z), 4.4, false); L.bench(c(38), c(z), 4.4, false); L.block(33, z); L.block(34, z); L.block(35, z); L.block(37, z); L.block(38, z); L.block(39, z); }
    L.box('white', c(36), 0.5, c(3.4), 2.4, 1.0, 0.8, 0, 'fit', 2); L.box('wood', c(36), 2.4, 3 * T + 0.1, 0.12, 2.2, 0.08); L.box('wood', c(36), 2.9, 3 * T + 0.1, 0.9, 0.12, 0.08);
    for (const dx of [-0.9, -0.5, 0.5, 0.9]) { L.card('candle', c(36) + dx, 1.0, c(3.4), 0.1, 0.24, 0, null, 1); }
    L.light(c(36), 1.6, c(4.2), LC.WARM, 3.2, 9); L.light(c(32.6), 3.2, c(7.5), [0.5, 0.6, 0.9], 1.5, 8); L.light(c(39.4), 3.2, c(7.5), [0.5, 0.6, 0.9], 1.5, 8); HW.M.lamps.push({ x: c(36), z: c(3.4), h: 2.6, R: 7 });
    L.card('glassw', c(34), 2.6, 3 * T + 0.03, 1.2, 2.2, 0); L.card('glassw', c(38), 2.6, 3 * T + 0.03, 1.2, 2.2, 0);
    L.light(c(36), 3.5, c(11.3), [0.5, 0.55, 0.8], 1.8, 9); L.table(c(39.5), c(11.6), 0.9, 0.5); L.box('boxes', c(39.5), 0.9, c(11.6), 0.5, 0.2, 0.3);
    L.inter('gatekey', c(36), 1.05, c(3.9), 'TAKE THE QUAY KEY', 0, 1.7).on = false; L.inter('hymnal', c(39.5), 0.9, c(11.6), 'OPEN A HYMNAL', 0, 1.7);

    // ---- house, No. 6 ----
    L.table(c(36.5), c(20), 2.2, 1.1); L.ceilLight(36.5, 20, LC.WARM, 0.8, 5.5, 2.3);
    L.box('wood', 40 * T - 0.2, 1.1, c(20), 0.3, 0.08, 1.6); L.box('stone', 40 * T - 0.25, 0.5, c(20), 0.4, 1.0, 1.4, 0, 'fit', 1); L.box('violet', 40 * T - 0.22, 1.2, c(20) - 0.4, 0.08, 0.1, 0.05);
    L.shelf(34 * T + 0.24, c(21), 2.2, true, 'shelf'); L.chair(c(34.6), c(18.5), 0.8);
    L.sign(['« NE COMPTEZ PAS', 'LES GENS DE', 'VOTRE MAISON »'], '#d8d0b0', '#8a1a14', c(34.6), 1.2, 18 * T + 0.03, 1.2, 0.8, 0, 12);
    L.inter('boxkey', 40 * T - 0.3, 1.2, c(20), 'TAKE THE KEY TO BOX 51', 0, 1.6).on = false;
    M.sites.family = [[35.6, 19.2, 2.4], [37.4, 19.2, -2.4], [35.3, 20.0, 1.57], [37.7, 20.0, -1.57], [36.5, 20.9, 3.14]];

    // ---- café ----
    for (const [tx, tz] of [[11.5, 27.8], [14.6, 27.8], [15.6, 30.1]]) { L.table(c(tx), c(tz), 0.8, 0.8); L.chair(c(tx) - 0.6, c(tz), 1.57); L.chair(c(tx) + 0.6, c(tz), -1.57); }
    L.card('chart', 10 * T + 0.03, 1.1, c(29.5), 1.2, 1.2, PI / 2); L.ceilLight(13, 29, LC.WARM, 0.75, 6.5);
    L.inter('chart', 10 * T + 0.2, 1.6, c(29.5), 'READ THE FOG CHART', 0, 1.9);

    // ---- post office ----
    L.card('boxes', c(22.5), 0.5, 28 * T + 0.03, 1.6, 1.6, 0); L.card('boxes', c(25), 0.5, 28 * T + 0.03, 1.6, 1.6, 0); L.card('box51', c(23.75), 1.0, 28 * T + 0.03, 0.9, 0.9, 0);
    L.table(c(24.6), c(30), 1.4, 0.6); L.ceilLight(23.5, 29.2, LC.FL, 0.6, 5.5);
    L.inter('box51', c(23.75), 1.4, 28 * T + 0.3, 'BOX 51 — LOCKED', 0, 2.0).on = false;

    // ---- the seal, the barley on every door but one, and the ones who only watch ----
    L.card('seal', c(5), 3.3, 14 * T + 0.03, 1.6, 1.6, 0); L.card('seal', c(36), 3.4, 14 * T + 0.03, 1.5, 1.5, 0);
    L.decal('seal', c(36), c(8.5), 2.6, 0); L.decal('seal', c(38.5), c(45.2), 3.0, 0);
    L.card('seal', 13 * T + 0.03, 1.1, c(18), 1.0, 1.0, PI / 2); L.card('seal', c(41), 1.0, 27 * T - 0.03, 1.2, 1.2, PI); L.card('seal', c(20), 1.0, 32 * T + 0.03, 1.2, 1.2, 0);
    for (const [x, z] of [[c(6), 14 * T + 0.06], [c(22), 17 * T - 0.06], [c(35), 14 * T + 0.06], [c(14), 32 * T + 0.06], [c(24), 32 * T + 0.06]]) L.box('barley', x, 1.5, z, 0.34, 0.44, 0.08);
    M.sites.watch = [[44.6, 15, -PI / 2], [13, 19.5, PI], [40, 4, -0.785], [36.5, 33.6, 2.6]];

    L.finish({ voidAmb: [0.03, 0.033, 0.04] });
    M.ends = { x0: 37, x1: 40, z0: 45, z1: 47 };
    return M;
  };
})();
