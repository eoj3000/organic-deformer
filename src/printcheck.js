// Druckprüfung und Reparatur (Neuvernetzung über Voxel + Marching Cubes)
import {edgeTable, triTable} from 'three/addons/objects/MarchingCubes.js';

const tick = () => new Promise(r => setTimeout(r, 0));

export function edgeCheck(I) {
  const m = new Map(); let nonman = 0;
  for (let t = 0; t < I.length; t += 3) for (let e = 0; e < 3; e++) {
    const a = I[t + e], b = I[t + (e + 1) % 3], k = a * 4194304 + b;
    if (m.has(k)) nonman++; else m.set(k, 1);
  }
  let open = 0;
  for (const k of m.keys()) { const a = Math.floor(k / 4194304), b = k - a * 4194304; if (!m.has(b * 4194304 + a)) open++; }
  return {open, nonman};
}

function bbox(A) {
  const mn = [1e30, 1e30, 1e30], mx = [-1e30, -1e30, -1e30];
  for (let i = 0; i < A.length; i += 3) for (let c = 0; c < 3; c++) { const v = A[i + c]; if (v < mn[c]) mn[c] = v; if (v > mx[c]) mx[c] = v; }
  return {mn, mx};
}

// Winding-Voxelisierung: Strahlen entlang y, Vorzeichen nach Flächenrichtung.
export async function voxelize(A, I, minV, maxCells, prog) {
  const {mn, mx} = bbox(A);
  const dx = mx[0] - mn[0], dy = mx[1] - mn[1], dz = mx[2] - mn[2];
  const v = Math.max(minV, Math.cbrt(Math.max(1, dx * dy * dz) / maxCells));
  const pad = 3, nx = Math.ceil(dx / v) + 2 * pad, ny = Math.ceil(dy / v) + 2 * pad, nz = Math.ceil(dz / v) + 2 * pad;
  const ox = mn[0] - pad * v, oy = mn[1] - pad * v, oz = mn[2] - pad * v;
  const jx = v * 0.000137, jz = v * 0.000271; // gegen exakte Kantentreffer
  const C = nx * nz, cnt = new Uint32Array(C + 1);
  const visit = (fn) => {
    for (let t = 0; t < I.length; t += 3) {
      const a = 3 * I[t], b = 3 * I[t + 1], c = 3 * I[t + 2];
      const ax = A[a], az = A[a + 2], bx = A[b], bz = A[b + 2], cx = A[c], cz = A[c + 2];
      const area = (bx - ax) * (cz - az) - (bz - az) * (cx - ax);
      if (Math.abs(area) < 1e-14) continue;
      const ix0 = Math.max(0, Math.ceil((Math.min(ax, bx, cx) - ox - jx) / v - 0.5)), ix1 = Math.min(nx - 1, Math.floor((Math.max(ax, bx, cx) - ox - jx) / v - 0.5));
      const iz0 = Math.max(0, Math.ceil((Math.min(az, bz, cz) - oz - jz) / v - 0.5)), iz1 = Math.min(nz - 1, Math.floor((Math.max(az, bz, cz) - oz - jz) / v - 0.5));
      const sg = area > 0 ? 1 : -1;
      for (let iz = iz0; iz <= iz1; iz++) {
        const pz = oz + (iz + 0.5) * v + jz;
        for (let ix = ix0; ix <= ix1; ix++) {
          const px = ox + (ix + 0.5) * v + jx;
          const w0 = ((cx - bx) * (pz - bz) - (cz - bz) * (px - bx)) * sg;
          const w1 = ((ax - cx) * (pz - cz) - (az - cz) * (px - cx)) * sg;
          const w2 = ((bx - ax) * (pz - az) - (bz - az) * (px - ax)) * sg;
          if (w0 < 0 || w1 < 0 || w2 < 0) continue;
          fn(ix + nx * iz, w0, w1, w2, a, b, c, area);
        }
      }
    }
  };
  visit(col => cnt[col]++);
  if (prog) { prog('Volumen wird erfasst …'); await tick(); }
  const off = new Uint32Array(C + 1); for (let i = 0; i < C; i++) off[i + 1] = off[i] + cnt[i];
  const ys = new Float32Array(off[C]), ss = new Int8Array(off[C]), cur = off.slice(0, C);
  // Fläche mit (b-a)x(c-a).y > 0 zeigt nach oben → Strahl nach oben tritt aus (-1)
  visit((col, w0, w1, w2, a, b, c, area) => {
    const s = w0 + w1 + w2, y = (w0 * A[a + 1] + w1 * A[b + 1] + w2 * A[c + 1]) / s;
    const p = cur[col]++; ys[p] = y; ss[p] = area > 0 ? 1 : -1;
  });
  // Normale.y = (bz-az)(cx-ax)-(bx-ax)(cz-az) = -area → area>0 heißt nach unten gerichtet → Eintritt (+1)
  const N = nx * ny * nz, ins = new Uint8Array(N);
  let overlap = 0, inverted = 0, openCols = 0; const bad = [];
  const idxBuf = [];
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const col = ix + nx * iz, o0 = off[col], o1 = off[col + 1], n = o1 - o0;
      if (!n) continue;
      idxBuf.length = 0; for (let p = o0; p < o1; p++) idxBuf.push(p);
      idxBuf.sort((p, q) => ys[p] - ys[q]);
      let w = 0, k = 0;
      for (let iy = 0; iy < ny; iy++) {
        const yc = oy + (iy + 0.5) * v;
        while (k < n && ys[idxBuf[k]] < yc) { w += ss[idxBuf[k]]; k++; }
        if (w > 0) { ins[ix + nx * (iy + ny * iz)] = 1; if (w > 1) { overlap++; if (bad.length < 400000) bad.push(ix + nx * (iy + ny * iz)); } }
        else if (w < 0) { ins[ix + nx * (iy + ny * iz)] = 1; inverted++; if (bad.length < 400000) bad.push(ix + nx * (iy + ny * iz)); }
      }
      while (k < n) { w += ss[idxBuf[k]]; k++; }
      if (w !== 0) openCols++;
    }
    if (prog && iz % 64 === 0) await tick();
  }
  return {ins, nx, ny, nz, ox, oy, oz, v, overlap, inverted, openCols, bad};
}

// Dünne Stellen: Öffnung (Erosion + Dilatation) mit 6er-Nachbarschaft
export function thinMask(G) {
  const {ins, nx, ny, nz} = G, sy = nx, sz = nx * ny, N = ins.length, E = new Uint8Array(N);
  for (let iz = 1; iz < nz - 1; iz++) for (let iy = 1; iy < ny - 1; iy++) {
    let i = 1 + nx * (iy + ny * iz);
    for (let ix = 1; ix < nx - 1; ix++, i++)
      if (ins[i] && ins[i - 1] && ins[i + 1] && ins[i - sy] && ins[i + sy] && ins[i - sz] && ins[i + sz]) E[i] = 1;
  }
  // geodätische Rekonstruktion: 3 Schritte 26er-Dilatation innerhalb des Körpers
  const R = E;
  for (let step = 0; step < 3; step++) {
    const add = [];
    for (let iz = 1; iz < nz - 1; iz++) for (let iy = 1; iy < ny - 1; iy++) {
      let i = 1 + nx * (iy + ny * iz);
      for (let ix = 1; ix < nx - 1; ix++, i++) {
        if (!ins[i] || R[i]) continue;
        let hit = false;
        for (let dz = -sz; dz <= sz && !hit; dz += sz) for (let dy = -sy; dy <= sy && !hit; dy += sy) for (let dx = -1; dx <= 1; dx++) if (R[i + dz + dy + dx] === 1) { hit = true; break; }
        if (hit) add.push(i);
      }
    }
    for (const i of add) R[i] = 1;
    if (!add.length) break;
  }
  const T = new Uint8Array(N); let count = 0;
  for (let i = 0; i < N; i++) if (ins[i] && !R[i]) { T[i] = 1; count++; }
  return {T, count};
}

export async function remesh(G, thin, prog, floorY, snapTris, carve) {
  const {nx, ny, nz, ox, oy, oz, v} = G, sy = nx, sz = nx * ny, N = nx * ny * nz;
  let F = G.ins;
  if (thin && thin.count) { // dünne Stellen um eine Voxel-Lage verstärken
    F = F.slice(); const T = thin.T;
    for (let i = sz; i < N - sz; i++) if (T[i]) { F[i - 1] = F[i + 1] = F[i - sy] = F[i + sy] = F[i - sz] = F[i + sz] = 1; }
  }
  if (carve) { if (F === G.ins) F = F.slice(); carve(F); }
  if (prog) { prog('Neue Hülle wird berechnet …'); await tick(); }
  // separierbarer 3er-Kastenfilter → Werte 0..27
  const B = new Uint8Array(N), C2 = new Uint8Array(N);
  for (let i = 1; i < N - 1; i++) B[i] = F[i - 1] + F[i] + F[i + 1];
  for (let i = sy; i < N - sy; i++) C2[i] = B[i - sy] + B[i] + B[i + sy];
  for (let i = 0; i < N; i++) B[i] = 0;
  for (let i = sz; i < N - sz; i++) B[i] = C2[i - sz] + C2[i] + C2[i + sz];
  const f = B, iso = 13.5;
  const P = [], I = [], ev = new Map();
  const CO = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
  const ED = [[0, 1], [1, 2], [3, 2], [0, 3], [4, 5], [5, 6], [7, 6], [4, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const val = new Float32Array(8), vi = new Int32Array(12);
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let ci = 0;
      for (let c = 0; c < 8; c++) { const q = (i + CO[c][0]) + nx * ((j + CO[c][1]) + ny * (k + CO[c][2])); val[c] = f[q]; if (val[c] < iso) ci |= 1 << c; }
      const bits = edgeTable[ci]; if (!bits) continue;
      for (let e = 0; e < 12; e++) if (bits & (1 << e)) {
        const [c0, c1] = ED[e], a = CO[c0], b = CO[c1];
        const gi = i + a[0], gj = j + a[1], gk = k + a[2], ax = b[0] - a[0] ? 0 : b[1] - a[1] ? 1 : 2;
        const key = ((gk * ny + gj) * nx + gi) * 3 + ax;
        let id = ev.get(key);
        if (id === undefined) {
          const t = (iso - val[c0]) / (val[c1] - val[c0]);
          id = P.length / 3; ev.set(key, id);
          P.push(ox + (gi + 0.5 + (b[0] - a[0]) * t) * v, oy + (gj + 0.5 + (b[1] - a[1]) * t) * v, oz + (gk + 0.5 + (b[2] - a[2]) * t) * v);
        }
        vi[e] = id;
      }
      const o = ci << 4;
      for (let q = 0; triTable[o + q] !== -1; q += 3) {
        const x = vi[triTable[o + q]], y = vi[triTable[o + q + 1]], z = vi[triTable[o + q + 2]];
        if (x !== y && y !== z && x !== z) I.push(x, y, z);
      }
    }
    if (prog && k % 32 === 0) await tick();
  }
  const pos = new Float32Array(P); let idx = new Uint32Array(I);
  // Orientierung prüfen (Volumen positiv = nach außen)
  let vol = 0;
  for (let t = 0; t < idx.length; t += 3) {
    const a = 3 * idx[t], b = 3 * idx[t + 1], c = 3 * idx[t + 2];
    vol += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1]) - pos[a + 1] * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c]) + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c]);
  }
  if (vol < 0) for (let t = 0; t < idx.length; t += 3) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  // Taubin-Glättung gegen Treppenstufen
  if (prog) { prog('Oberfläche wird geglättet …'); await tick(); }
  const n = pos.length / 3, deg = new Uint32Array(n + 1);
  for (let t = 0; t < idx.length; t++) deg[idx[t]] += 2;
  const off = new Uint32Array(n + 1); for (let i = 0; i < n; i++) off[i + 1] = off[i] + deg[i];
  const cur = off.slice(0, n), nb = new Uint32Array(off[n]);
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; nb[cur[a]++] = b; nb[cur[a]++] = c; nb[cur[b]++] = a; nb[cur[b]++] = c; nb[cur[c]++] = a; nb[cur[c]++] = b; }
  let Aa = pos, Bb = new Float32Array(pos.length);
  for (let it = 0; it < 4; it++) for (const lam of [0.5, -0.53]) {
    for (let i = 0; i < n; i++) {
      const o0 = off[i], o1 = off[i + 1], kk = o1 - o0; let cx = 0, cy = 0, cz = 0;
      for (let e = o0; e < o1; e++) { const q = 3 * nb[e]; cx += Aa[q]; cy += Aa[q + 1]; cz += Aa[q + 2]; }
      const q = 3 * i; Bb[q] = Aa[q] + lam * (cx / kk - Aa[q]); Bb[q + 1] = Aa[q + 1] + lam * (cy / kk - Aa[q + 1]); Bb[q + 2] = Aa[q + 2] + lam * (cz / kk - Aa[q + 2]);
    }
    [Aa, Bb] = [Bb, Aa];
  }
  if (floorY !== undefined) { // flache Standfläche wiederherstellen
    const lim = floorY + 0.8 * v;
    for (let i = 1; i < Aa.length; i += 3) if (Aa[i] < lim) Aa[i] = floorY;
  }
  let snapped = 0; const snapFlag = new Uint8Array(n);
  if (snapTris && snapTris.length) { // geschützte Flächen exakt wiederherstellen
    if (prog) { prog('Geschützte Flächen werden exakt übernommen …'); await tick(); }
    const T = snapTris, nt = T.length / 9, cs = 2 * v, grid = new Map(), ck = (a, b, c) => a + ',' + b + ',' + c, lim = 1.6 * v;
    for (let t = 0; t < nt; t++) {
      const o = 9 * t; let x0 = 1e30, y0 = 1e30, z0 = 1e30, x1 = -1e30, y1 = -1e30, z1 = -1e30;
      for (let k = 0; k < 3; k++) { const x = T[o + 3 * k], y = T[o + 3 * k + 1], z = T[o + 3 * k + 2]; x0 = Math.min(x0, x); y0 = Math.min(y0, y); z0 = Math.min(z0, z); x1 = Math.max(x1, x); y1 = Math.max(y1, y); z1 = Math.max(z1, z); }
      for (let a = Math.floor((x0 - lim) / cs); a <= Math.floor((x1 + lim) / cs); a++) for (let b = Math.floor((y0 - lim) / cs); b <= Math.floor((y1 + lim) / cs); b++) for (let c = Math.floor((z0 - lim) / cs); c <= Math.floor((z1 + lim) / cs); c++) {
        const k = ck(a, b, c); let g = grid.get(k); if (!g) { g = []; grid.set(k, g); } g.push(t);
      }
    }
    const cp = [0, 0, 0];
    for (let i = 0; i < n; i++) {
      const q = 3 * i, px = Aa[q], py = Aa[q + 1], pz = Aa[q + 2], g = grid.get(ck(Math.floor(px / cs), Math.floor(py / cs), Math.floor(pz / cs)));
      if (!g) continue; let best = lim * lim, bx = 0, by = 0, bz = 0, hit = false;
      for (const t of g) { closestPt(T, 9 * t, px, py, pz, cp); const d = (cp[0] - px) ** 2 + (cp[1] - py) ** 2 + (cp[2] - pz) ** 2; if (d < best) { best = d; bx = cp[0]; by = cp[1]; bz = cp[2]; hit = true; } }
      if (hit) { Aa[q] = bx; Aa[q + 1] = by; Aa[q + 2] = bz; snapFlag[i] = 1; snapped++; }
    }
  }
  return {pos: Aa, idx, snapped, snapFlag, F};
}

export function surfaceStats(A, I) {
  const {mn, mx} = bbox(A); let total = 0, over = 0, foot = 0;
  for (let t = 0; t < I.length; t += 3) {
    const a = 3 * I[t], b = 3 * I[t + 1], c = 3 * I[t + 2];
    const ux = A[b] - A[a], uy = A[b + 1] - A[a + 1], uz = A[b + 2] - A[a + 2], vx = A[c] - A[a], vy = A[c + 1] - A[a + 1], vz = A[c + 2] - A[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz); if (!l) continue;
    const ar = l / 2, cy = (A[a + 1] + A[b + 1] + A[c + 1]) / 3, nyu = ny / l; total += ar;
    if (nyu < -0.97 && cy < mn[1] + 0.3) foot += ar;
    else if (nyu < -0.7071 && cy > mn[1] + 0.5) over += ar;
  }
  return {mn, mx, total, over, foot};
}

// nächster Punkt auf Dreieck (Ericson)
function closestPt(T, o, px, py, pz, out) {
  const ax = T[o], ay = T[o + 1], az = T[o + 2], bx = T[o + 3], by = T[o + 4], bz = T[o + 5], cx = T[o + 6], cy = T[o + 7], cz = T[o + 8];
  const abx = bx - ax, aby = by - ay, abz = bz - az, acx = cx - ax, acy = cy - ay, acz = cz - az, apx = px - ax, apy = py - ay, apz = pz - az;
  const d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  if (d1 <= 0 && d2 <= 0) { out[0] = ax; out[1] = ay; out[2] = az; return; }
  const bpx = px - bx, bpy = py - by, bpz = pz - bz, d3 = abx * bpx + aby * bpy + abz * bpz, d4 = acx * bpx + acy * bpy + acz * bpz;
  if (d3 >= 0 && d4 <= d3) { out[0] = bx; out[1] = by; out[2] = bz; return; }
  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) { const t = d1 / (d1 - d3); out[0] = ax + t * abx; out[1] = ay + t * aby; out[2] = az + t * abz; return; }
  const cpx = px - cx, cpy = py - cy, cpz = pz - cz, d5 = abx * cpx + aby * cpy + abz * cpz, d6 = acx * cpx + acy * cpy + acz * cpz;
  if (d6 >= 0 && d5 <= d6) { out[0] = cx; out[1] = cy; out[2] = cz; return; }
  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) { const t = d2 / (d2 - d6); out[0] = ax + t * acx; out[1] = ay + t * acy; out[2] = az + t * acz; return; }
  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const t = (d4 - d3) / ((d4 - d3) + (d5 - d6)); out[0] = bx + t * (cx - bx); out[1] = by + t * (cy - by); out[2] = bz + t * (cz - bz); return; }
  const dn = 1 / (va + vb + vc), v = vb * dn, w = vc * dn;
  out[0] = ax + abx * v + acx * w; out[1] = ay + aby * v + acy * w; out[2] = az + abz * v + acz * w;
}
