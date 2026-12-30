(() => {
'use strict';
const A = 'assets/';
const DIM = { p: [1440, 1920], l: [1920, 1440], m: [414, 899] };
// order follows Figma Detection A (18223:20067); the 7 new concerns use mock scores read off Monic's heatmaps (engine not ready)
const CS = ['overall', 'pore', 'spot', 'wrinkle', 'eyebag', 'moisture', 'oiliness', 'darkcircle', 'redness', 'acne', 'texture'];
const CN = { overall: 'Overview', pore: 'Pore', spot: 'Spot', wrinkle: 'Wrinkle', eyebag: 'Eye Bag', moisture: 'Moisture', oiliness: 'Oiliness', darkcircle: 'Dark Circles', redness: 'Redness', acne: 'Acne', texture: 'Texture' };
const CC = { overall: '#028cf0', pore: '#5dcfa6', spot: '#01c0fe', wrinkle: '#6add54', eyebag: '#cd5675', moisture: '#23d9e3', oiliness: '#ff8b0c', darkcircle: '#777b8b', redness: '#ff2e00', acne: '#43a5dc', texture: '#cd86f2' };
const DESC = {
  overall: 'Your skin is in balanced condition overall, with some areas that could benefit from consistent care. Focus on gentle hydration and daily sun care.',
  pore: 'Pores are moderately visible, with some room for improvement. Consistent skincare can help maintain a smoother-looking complexion.',
  spot: 'Some visible spots and uneven pigmentation are present. Consistent care can help maintain a clearer, more even-looking complexion.',
  wrinkle: 'Very few visible wrinkles are detected, indicating a smooth and youthful-looking appearance with minimal signs of fine lines.',
  eyebag: 'Mild puffiness is visible under the eyes. Good rest and gentle eye care can help the under-eye area look smoother and more refreshed.',
  moisture: 'Hydration varies across the face, with drier areas on the forehead. Regular moisturizing can help keep skin supple and comfortable.',
  oiliness: 'Oil is concentrated in the T-zone, while other areas stay balanced. Gentle cleansing can help keep shine under control.',
  darkcircle: 'Some darkness is visible around the eyes. Consistent rest, hydration and eye care can help brighten the under-eye area.',
  redness: 'Redness appears mainly on the cheeks. Soothing, gentle skincare and daily sun protection can help calm the skin.',
  acne: 'Blemishes and congestion are visible, mostly on the cheeks and chin. Gentle cleansing and avoiding picking can help keep skin clear.',
  texture: 'Uneven texture is visible on the forehead and cheeks. Gentle exfoliation and hydration can help the skin look smoother.'
};
const MODES = [['orig', 'Original'], ['grid', 'Grid Mask'], ['heat', 'Heatmap'], ['gh', 'Grid + Heatmap']];
const TR = {
  HC: ['Hydrating Cream Mask Facial', 'Cream mask facial that restores moisture and calm.', 'tr_ns1'],
  BS: ['Botanical Soothing Facial', 'Plant-based calming ritual for sensitive, reactive skin.', 'tr_ns2'],
  LED: ['LED Red Light Therapy', 'Low-level light that eases redness and supports repair.', 'tr_ns3'],
  GM: ['Gentle Mandelic Acid Peel', 'Mild resurfacing that evens tone and refines texture.', 'tr_ns1'],
  UE: ['Under-Eye Filler Injection', 'Fills tear trough hollows to soften under-eye shadow.', 'tr_s1'],
  ERF: ['Eye-Area RF Lifting', 'Radiofrequency lifting that tightens the eye contour.', 'tr_s4'],
  FB: ['Forehead Botulinum Treatment', 'Relaxes forehead lines for a smoother brow area.', 'tr_s2'],
  SB: ['Skin Booster Injection', 'Micro-injections that hydrate and firm from within.', 'tr_s3']
};
// Recommended Treatments: one entry per treatment x matched concern = [treatment, concern, rule line shown in Report].
// The Matched line on a card is built from the concern name only, no body area (Monic 2026-12-18).
const LIST = [['GM', 'pore', 'Recommended for Pore score 0–4'], ['UE', 'wrinkle', 'Recommended for Wrinkle score 0–4'], ['ERF', 'wrinkle', 'Recommended for Wrinkle score 0–4'],
  ['FB', 'wrinkle', 'Recommended for Wrinkle score 3–6'], ['SB', 'pore', 'Recommended for Pore score 0–4'],
  ['GM', 'spot', 'Recommended for Spot score 3–6'],
  // the 7 new concerns (demo, Monic 2026-12-16): the 3 spare Figma cards, plus existing cards reused so every concern has one
  ['ERF', 'eyebag', 'Recommended for Eye Bag score 0–5'],
  ['HC', 'moisture', 'Recommended for Moisture score 4–7'],
  ['GM', 'oiliness', 'Recommended for Oiliness score 3–6'],
  ['UE', 'darkcircle', 'Recommended for Dark Circles score 0–4'],
  ['BS', 'redness', 'Recommended for Redness score 4–7'],
  ['LED', 'redness', 'Recommended for Redness score 0–5'],
  ['LED', 'acne', 'Recommended for Acne score 2–6'],
  ['GM', 'texture', 'Recommended for Texture score 3–6']];
const REP = {
  overall: ['Skin Overview', 'Your skin shows a balanced overall condition, with some areas that could benefit from consistent care to maintain a healthy-looking complexion.'],
  pore: ['Pore', 'Pores are moderately visible, with some room for improvement. Consistent skincare can help maintain a smoother-looking complexion.'],
  spot: ['Spot', 'Some visible spots and uneven pigmentation are present. Your skin may benefit from consistent care to help maintain a clearer and more even-looking complexion.'],
  wrinkle: ['Wrinkle', 'Very few visible wrinkles are detected, indicating a smooth and youthful-looking appearance with minimal signs of fine lines.'],
  eyebag: ['Eye Bag', 'Mild puffiness is visible under the eyes. Good rest and gentle eye care can help the under-eye area look smoother and more refreshed.'],
  moisture: ['Moisture', 'Hydration varies across the face, with drier areas on the forehead. Regular moisturizing can help keep skin supple and comfortable.'],
  oiliness: ['Oiliness', 'Oil is concentrated in the T-zone, while other areas stay balanced. Gentle cleansing can help keep shine under control.'],
  darkcircle: ['Dark Circles', 'Some darkness is visible around the eyes. Consistent rest, hydration and eye care can help brighten the under-eye area.'],
  redness: ['Redness', 'Redness appears mainly on the cheeks. Soothing, gentle skincare and daily sun protection can help calm the skin.'],
  acne: ['Acne', 'Blemishes and congestion are visible, mostly on the cheeks and chin. Gentle cleansing and avoiding picking can help keep skin clear.'],
  texture: ['Texture', 'Uneven texture is visible on the forehead and cheeks. Gentle exfoliation and hydration can help the skin look smoother.']
};
const GR = [[10, [0x54, 0x9b, 0xf0]], [7, [0x7d, 0xe2, 0x88]], [5, [0xfe, 0xfe, 0x54]], [3, [0xef, 0x86, 0x47]], [0, [0xeb, 0x4b, 0x3f]]];
const scoreColor = v => { for (let i = 0; i < GR.length - 1; i++) { const [a, ca] = GR[i], [b, cb] = GR[i + 1]; if (v <= a && v >= b) { const t = (a - v) / (a - b); return 'rgb(' + ca.map((c, k) => Math.round(c * (1 - t) + cb[k] * t)).join(',') + ')'; } } return 'rgb(84,155,240)'; };

// ---------- state ----------
// removed cells: each grid size keeps its own set, and all concerns share it (PM, 2026-12-16):
// cells removed in M stay in M; switching to L shows L's own set; switching back shows M's set again
const mkBlack = () => ({ s: new Set(), m: new Set(), l: new Set() });
const B = (z = S.size) => S.black[z];
const toggleCell = (z, i) => { const b = S.black[z]; b.has(i) ? b.delete(i) : b.add(i); };
const fresh = () => ({ scr: 'landing', consent: false, mchk: true, mode: 'gh', con: 'overall', size: 'm', coord: false, gsOpen: false, dd: false,
  black: mkBlack(), filt: 'all', sel: new Set(), rfilt: 'all', enl: null, rep: null });
let S = fresh();
const canv = {}; document.querySelectorAll('.canvas').forEach(c => { canv[c.dataset.cv] = c; });
let cur = null;

// ---------- small builders ----------
const px = v => (typeof v === 'number' ? v + 'px' : v);
const st = o => Object.entries(o).map(([k, v]) => k + ':' + px(v)).join(';');
const ab = (x, y, w, h, ex = '') => `style="left:${x}px;top:${y}px;${w != null ? 'width:' + w + 'px;' : ''}${h != null ? 'height:' + h + 'px;' : ''}${ex}"`;
const wifi = (c, s) => `<svg width="${s * 24}" height="${s * 17}" viewBox="0 0 24 17"><path fill="${c}" d="M12 3.2c3.4 0 6.5 1.3 8.8 3.5l1.7-1.7C19.7 2.3 16 .8 12 .8S4.3 2.3 1.5 5l1.7 1.7C5.5 4.5 8.6 3.2 12 3.2zm0 4.8c2.1 0 4 .8 5.4 2.1l1.7-1.7C17.2 6.6 14.7 5.6 12 5.6s-5.2 1-7.1 2.8l1.7 1.7C8 8.8 9.9 8 12 8zm0 4.8c.8 0 1.6.3 2.1.8L12 15.8l-2.1-2.2c.5-.5 1.3-.8 2.1-.8z"/></svg>`;
const batt = (c, s) => `<svg width="${s * 36}" height="${s * 17}" viewBox="0 0 36 17"><rect x="1" y="1" width="30" height="15" rx="4" fill="none" stroke="${c}" stroke-opacity=".4" stroke-width="1.2"/><rect x="3" y="3" width="18" height="11" rx="2" fill="${c}"/><path d="M33 6v5c1-.3 1.8-1.3 1.8-2.5S34 6.3 33 6z" fill="${c}" fill-opacity=".45"/></svg>`;
const sig = c => `<svg width="19" height="12" viewBox="0 0 19 12"><g fill="${c}"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></g></svg>`;
function sbar(cv, dark) {
  if (cv === 'm') { const c = dark ? '#fff' : '#1a1a1c'; return `<div class="sb mb ${dark ? 'dk' : 'lt'}"><span class="t">${dark ? '3:34' : '9:41'}</span><span class="r">${sig(c)}${wifi(c, .72)}${batt(c, .75)}</span></div>`; }
  return `<div class="sb ip" ${dark === 'w' ? 'style="background:#fff"' : ''}><span class="t">11:18<i>AM</i><u>TUE MAR 7</u></span><span class="r">${wifi('#000', 1)}<span>69%</span>${batt('#000', 1)}</span></div>`;
}
const HB = { p: [[45, 47, 99, 99], [1296, 47, 100, 101]], l: [[45, 46, 80, 80], [1795, 46, 80, 81]], m: [[12, 66, 36, 36], [366, 66, 36, 37]] };
// plain = white-header pages (Recommendation, Report): glyph-only back/home per Figma header 18284:22124 (Monic 2026-12-17)
const hbtns = (cv, plain) => `<button class="hb tap" data-act="back" ${ab(...HB[cv][0])}><img src="${A}${plain ? 'btn_skincarepro_back_plain.svg' : 'btn_skincarepro_back.png'}" alt="Back"></button><button class="hb tap" data-act="home" ${ab(...HB[cv][1])}><img src="${A}${plain ? 'btn_y4b_skincarecm_home_plain.svg' : 'btn_y4b_skincarecm_home_blk.png'}" alt="Home"></button>`;
const header = cv => `<div class="hdr"><div class="brand"><img src="${A}img_skincarepro_landing_logo.png" alt="PERFECT"><div>${cv === 'm' ? 'Kimberly Wong | Las Vegas' : 'Kimberly Wong | Time Square'}</div></div></div>`;
const checkSvg = `<svg viewBox="0 0 14 14"><path d="M3 7.3l2.6 2.6L11 4.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// crop an image the way Figma's image transform does: (sx, sy) offset and (sw, sh) visible fraction
const crop = (w, h, src, sx, sy, sw, sh, cls = 'crop') => `<div class="${cls}" style="width:${w}px;height:${h}px"><img data-k="${cls}" src="${src}" style="width:${(w / sw).toFixed(1)}px;height:${(h / sh).toFixed(1)}px;left:${(-sx * w / sw).toFixed(1)}px;top:${(-sy * h / sh).toFixed(1)}px" alt=""></div>`;

// ---------- screens ----------
function landing(cv) {
  const pw = `<img class="pw" src="${A}img_powered_by_en_blk.png" alt="Powered by PERFECT">`;
  const hl = cv === 'm' ? `<div class="hdr"><div class="brand"><img src="${A}img_skincarepro_landing_logo.png" alt="PERFECT"><div>Kimberly Wong | Las Vegas</div></div></div>` : header(cv);
  const hint = { p: [1150, 1368, 34], l: [1390, 1082, 34], m: [368, 582, 18] }[cv];
  const cdim = { p: [1112, 1532], l: [1352, 1292], m: [346, 701] }[cv];
  const consent = cv === 'm'
    ? `<div class="cs"><button class="x tap" data-act="cclose"><img src="${A}btn_consent_close.png" alt="Close"></button>
      <h3>Notice and Consent</h3>
      <div class="sc"><div class="ct">
      <div class="lead">Our AR and AI simulation service provider, Perfect Corp., may collect, capture, store, use, receive, or otherwise obtain a scan of your face or any data or information based on the scan of your face, which may include your face geometry (“biometric data”) for the purpose of providing you with a personalized AR and AI simulation experience.<br>If you are a member, your biometric data will be stored for the purpose of personal comparative analysis and report. If you are not a member, your biometric data will be deleted immediately if you choose not to obtain report after the detection, or will be deleted within 7 days after the detection if you choose to obtain report.</div>
      <div class="major"><i class="bar"></i><div class="pk"><div class="in"><b>DISCLAIMER: SKINCARE PRO <strong>DOES NOT</strong> PROVIDE MEDICA ADVICE</b><p>The information, including but not limited to text, graphics, images, and other material contained on Skincare Pro are for informational purpose only. All results provided by Skincare Pro are generated by AI comparisons and recommendations based on visible features acquired by a common camera. No medical personnel or medical devices are involved. No material on Skincare Pro is intended to be a substitute for professional skincare diagnosis or treatment. Always seek the advice of your dermatologist or other qualified health care provide with any questions you may have regarding a medical condition or treatment.</p></div></div></div>
      <button class="chk tap" data-act="mchk"><span class="b">${checkSvg.replace('viewBox', 'width="12" height="12" viewBox')}</span><span>In order to provide the virtual try on service, you acknowledge that your action of checking this box, constitute an express consent to authorize Perfect Corp. to process your biometric data according to the <u class="pp">Privacy Policy</u>.</span></button>
      </div></div>
      <div class="cta"><button class="agree tap" data-act="agree">I AGREE</button></div>
      <i class="hint" style="left:287px;top:556px"><i></i></i></div>`
    : `<div class="cs"><button class="x tap" data-act="cclose"><img src="${A}btn_consent_close.png" alt="Close"></button><h3>Notice and Consent</h3>
      <div class="lead">Our AR and AI simulation service provider, Perfect Corp., may collect, capture, store, use, receive, or otherwise obtain a scan of your face or any data or information based on the scan of your face, which may include your face geometry (“biometric data”) for the purpose of providing you with a personalized AR and AI simulation experience.<br>If you are a member, your biometric data will be stored for the purpose of personal comparative analysis and report. If you are not a member, your biometric data will be deleted immediately if you choose not to obtain report after the detection, or will be deleted within 7 days after the detection if you choose to obtain report.</div>
      <div class="pink"><div class="in"><b>DISCLAIMER: SKINCARE PRO DOES NOT PROVIDE MEDICA ADVICE</b><p>The information, including but not limited to text, graphics, images, and other material contained on Skincare Pro are for informational purpose only. All results provided by Skincare Pro are generated by AI comparisons and recommendations based on visible features acquired by a common camera. No medical personnel or medical devices are involved. No material on Skincare Pro is intended to be a substitute for professional skincare diagnosis or treatment. Always seek the advice of your dermatologist or other qualified health care provide with any questions you may have regarding a medical condition or treatment.</p></div></div>
      <button class="agree tap" data-act="agree">I agree</button></div>`;
  return `<section class="screen landing white" data-s="landing">
    <img class="bg" src="${A}landing_bg.jpg" alt="">
    ${sbar(cv, cv === 'm' ? false : 'w')}${hl}
    <div class="lang"><span>English</span><img src="${A}btn_skincarepro_arrow_dk.png" alt=""></div>
    <div class="set">${cv === 'm' ? '' : '<span>Settings</span>'}<img src="${A}btn_skincarepro_settings.png" alt=""></div>
    <div class="ttl"><h1>SKINCARE PRO</h1><p>Add or search customers to start skin consultation</p></div>
    <div class="row2"><div class="ob"><img src="${A}ico_skincarepro_add.png" alt="">Add</div><div class="ob"><img src="${A}ico_skincarepro_magnifier.png" alt="">Search</div></div>
    <div class="or"><i></i>OR<i></i></div>
    <div class="btns"><div class="bk">Try Out Skin Detection</div><div class="bk">Try Out Aesthetic Simulation</div>
      <button class="bk tap" data-act="start">Try Out Grid-Focus Analysis</button>
      <div class="terms">By clicking “Try Out Skin Detection” button, you agree with our <u>Terms of Service</u> and <u>Privacy Policy</u></div></div>
    ${pw}
    <i class="hint h-land" style="left:${hint[0]}px;top:${hint[1]}px"><i></i></i>
    <div class="dim">${consent}${cv === 'm' ? '' : `<i class="hint" style="left:${cdim[0]}px;top:${cdim[1]}px"><i></i></i>`}</div>
  </section>`;
}

// camera: same photo and framing as Detection, so the face does not jump when the result appears.
// Oval and scan positions are V1's, moved onto this photo (V1 photo registered to the engine photo).
// 2026-12-17: oval, countdown, scan and 'detected' are centred on the screen; the photo stays exactly where Detection has it
// (no shift, no slide: Monic found the slide too visible), so the face sits a little left of the oval's centre on iPad.
const TK = {
  p: { b: [45, 59, 99], sw: [1296, 59, 99], ov: [720, 908, 511, 709, 6], dk: .33, cnt: [720, 945, 330],
       r: [-159, -226, 1758], d: [-67, -103, 1573], done: [720, 1537, 192, 54], chips: [[164, 49, 352, 118], [545, 50, 350, 116], [925, 50, 350, 116]], rad: 10, pw: [566, 1855, 308, 42] },
  l: { b: [49, 49, 72], sw: [1799, 49, 72], ov: [960, 751, 391, 485, 5], dk: .29, cnt: [960, 763, 286],
       r: [212, -235, 1496], d: [290, -130, 1339], done: [960, 1098, 166, 46], chips: [[329, 49, 401, 118], [760, 50, 400, 116], [1190, 50, 400, 116]], rad: 10, pw: [806, 1378, 308, 42] },
  m: { b: [8, 63, 38], sw: [368, 63, 38], ov: [207, 448, 171, 234, 3], dk: .44, cnt: [207, 452, 126],
       r: [-55, 102, 524], d: [-27.5, 139, 469], done: [207, 731, 74, 20], chips: [[52, 60, 100, 46], [160, 62, 95, 42], [265, 62, 95, 42]], rad: 5, pw: [138, 855, 139, 19] }
};
function camPhoto(cv) {
  return (cv === 'l' ? `<img class="lbg" src="${A}land_bg.jpg" alt="">` : '') + `<div class="cph"><img src="${A}orig.jpg" alt=""></div>`;
}
function take(cv) {
  const t = TK[cv], o = t.ov;
  const mask = `radial-gradient(${o[2]}px ${o[3]}px at ${o[0]}px ${o[1]}px, transparent 99.4%, #000 100%)`;
  return `<section class="screen take" data-s="take">
    <div class="clean">${camPhoto(cv)}</div>
    <div class="outv" style="-webkit-mask-image:${mask};mask-image:${mask}"><div class="dk" style="background:rgba(0,0,0,${t.dk})"></div></div>
    <div class="ring" style="left:${o[0] - o[2]}px;top:${o[1] - o[3]}px;width:${o[2] * 2 - o[4]}px;height:${o[3] * 2 - o[4]}px;border-width:${o[4]}px;margin:${-o[4] / 2}px"></div>
    <div class="ui">${t.chips.map((c, i) => `<img class="chip2" src="${A}chip_${cv}${i}.png" style="left:${c[0]}px;top:${c[1]}px;width:${c[2]}px;height:${c[3]}px;border-radius:${t.rad}px" alt="">`).join('')}
      <img class="sw" src="${A}btn_skincarepro_switchcamera.png" ${ab(t.sw[0], t.sw[1], t.sw[2], t.sw[2])} alt=""></div>
    ${sbar(cv, cv === 'm')}
    <img class="pwc" src="${A}img_powered_by_en_wht.png" ${ab(...t.pw)} alt="">
    <div class="cnt" style="left:${t.cnt[0]}px;top:${t.cnt[1]}px;font-size:${t.cnt[2]}px"></div>
    <img class="scan sr" style="left:${t.r[0]}px;top:${t.r[1]}px;width:${t.r[2]}px" alt="">
    <img class="scan sd" style="left:${t.d[0]}px;top:${t.d[1]}px;width:${t.d[2]}px" alt="">
    <div class="sdone" style="left:${t.done[0]}px;top:${t.done[1]}px"><img class="scan sk" style="width:${t.done[2]}px" alt=""><p style="font-size:${t.done[3]}px">Skin condition detected</p></div>
    <div class="flash"></div>
    <button class="hb tap" data-act="tback" ${ab(t.b[0], t.b[1], t.b[2], t.b[2])}><img src="${A}btn_skincarepro_back.png" alt="Back"></button>
  </section>`;
}

// Detection controls, re-read from Figma 2026-12-23 (12 frames; iPad 18223:20067 / 18273:13954 / 18272:21389 / 18278:21608, mobile 18272:21775 / 18279:21684).
// Display mode lives in the header now (dropdown_header_viewmode): vm = trigger [x, y, w, h], dd = menu [x, y, w].
// Coordinates on top, Grid Size under it; mobile has no Coordinates (Alice 2026-12-23).
// portrait / mobile: right edge, labels left of the buttons, Grid Size opens leftward; landscape: next to the concern column, labels right, opens rightward.
// Buttons are drawn as a box 1.1x the visible circle (the circle is clipped at 45.45%), so box = circle - 5% on each side.
// Grid Size: collapsed = icon button (btn_skincare_gridview) at gi; expanded keys S/M/L are shifted so the key next to the icon lands exactly on it.
// labels: [left, top, width, align]; Grid Size label has a collapsed left (lc) and an expanded left (le).
const bx = (x, y, v) => [x - v * .05, y - v * .05, v * 1.1];
const DL = {
  p: { vm: [920, 52, 340, 90], dd: [920, 162, 340], sc: [1314, 279, 1331.5, 323, 637], cb: bx(1302, 1349, 90), cl: [1087, 1379, 200, 'right'],
    gs: { gi: [1302, 1479, 90], kw: 99, cw: 99, k: [1122, 1212, 1302].map(x => x - 4.5), ky: 1474.5, bg: [1118, 1475, 278, 98], c: [1297.5, 1474.5], lc: 1087, le: 903, ly: 1509, lw: 200, al: 'right' }, pw: null },
  l: { vm: [1312, 41, 340, 90], dd: [1312, 151, 340], sc: [1794, 267, 1811.5, 317, 637], cb: bx(234, 1180, 90), cl: [339, 1210, 200, 'left'],
    gs: { gi: [234, 1310, 90], kw: 99, cw: 99, k: [234, 324, 414].map(x => x - 4.5), ky: 1305.5, bg: [230, 1306, 278, 98], c: [229.5, 1305.5], lc: 339, le: 523, ly: 1340, lw: 200, al: 'left' }, pw: [818, 1381, 285, 39] },
  m: { vm: [166, 64, 180, 40], dd: [166, 114, 180], sc: [350, 184, 360.5, 209, 401], cb: null, cl: null,
    gs: { gi: [358, 656, 36], kw: 39.6, cw: 39.6, k: [286, 322, 358].map(x => x - 1.8), ky: 654.2, bg: [284, 654, 112, 40], c: [356.2, 654.2], lc: 148, le: 74, ly: 666, lw: 200, al: 'right' }, pw: [155, 869, 103, 14] }
};
// chevron exported from Figma (btn_skincarepro_arrow_bold inside dropdown_header_viewmode); one path, no ids, so it is safe to repeat
const CHEV = '<svg class="chv" viewBox="0 0 34 20"><path d="M1.43 3.56a1.52 1.52 0 0 1 0-2.12 1.44 1.44 0 0 1 2.06 0l13.58 13.94L30.5 1.59a1.44 1.44 0 0 1 2.07 0c.57.59.57 1.54 0 2.12L18.1 18.56a1.44 1.44 0 0 1-2.07 0l-.07-.08-.08-.07L1.43 3.56z" fill="#000"/></svg>';
function detect(cv) {
  const d = DL[cv], g = d.gs;
  const circles = '<div class="ccl">' + CS.map((c, i) => `<button class="cc tap" data-act="con" data-v="${c}"><div class="o" style="--cc:${CC[c]}"><span class="cs-v" data-c="${c}">0</span></div><div class="n">${CN[c]}</div></button>`).join('') + '</div>';
  const dd = MODES.map(([k, n]) => `<div class="it tap" data-act="mode" data-v="${k}"><i></i>${n}</div>`).join('');
  const keys = ['s', 'm', 'l'].map((k, i) => `<button class="k tap" data-act="size" data-v="${k}" data-i="${i}">${k === 'm' ? 'M' : k.toUpperCase()}</button>`).join('');
  const card = cv === 'l'
    ? `<div class="card"><div class="tr"><span class="ct"></span><span class="cnum"></span></div><div class="ga"><span class="gl">Grid Average</span><span class="v"><b class="gv"></b><span>/10</span></span></div><div class="pr"><i></i></div><div class="ds"></div></div>
       <div class="cta"><button class="btn sec tap" data-act="retake">Retake</button><button class="btn pri tap" data-act="rec">Recommendation</button></div>`
    : `<div class="card"><div class="ga"><div class="v"><b class="gv"></b><span>/10</span></div><div class="gl">Grid Average</div><div class="pr"><i></i></div></div><div class="dv"></div>
       <div class="ins"><div class="tr"><span class="ct"></span><span class="cnum"></span></div><div class="ds"></div></div></div>
       ${cv === 'p' ? `<div class="cta"><button class="btn pri tap" data-act="rec">Recommendation</button><button class="btn sec tap" data-act="retake">Retake Photo</button></div>`
                    : `<div class="cta"><button class="btn sec tap" data-act="retake">Retake Photo</button><button class="btn pri tap" data-act="rec">Recommendation</button></div>`}`;
  return `<section class="screen detect" data-s="detect">
    ${cv === 'l' ? `<img class="lbg" src="${A}land_bg.jpg" alt="">` : ''}
    <div class="ph"><img class="i0" alt=""><img class="i1 nx" alt=""><svg viewBox="0 0 2880 3840" preserveAspectRatio="none"></svg></div>
    ${sbar(cv, cv === 'm')}${hbtns(cv)}
    ${circles}
    <button class="vmb tap" data-act="dd" aria-label="Display mode" ${ab(...d.vm)}><span class="vl"></span>${CHEV}</button>
    <div class="lg"><div class="pill"><i></i><span></span></div><div class="sc" style="left:${d.sc[0]}px;top:${d.sc[1]}px">10</div><div class="bar" style="left:${d.sc[2]}px;top:${d.sc[3]}px"></div><div class="sc" style="left:${d.sc[0]}px;top:${d.sc[4]}px">0</div></div>
    <div class="dd" style="left:${d.dd[0]}px;top:${d.dd[1]}px;width:${d.dd[2]}px">${dd}</div>
    <div class="ctl">
      ${d.cb ? `<button class="cbtn tap" data-act="coord" ${ab(d.cb[0], d.cb[1], d.cb[2], d.cb[2])}><img src="${A}btn_skincare_coordinates.png" alt=""></button>
      <div class="lb lc0" style="left:${d.cl[0]}px;top:${d.cl[1]}px;width:${d.cl[2]}px;text-align:${d.cl[3]}">Coordinates</div>` : ''}
      <div class="gs"><div class="bg"></div><div class="knob"></div>${keys}<button class="gi tap" data-act="size" aria-label="Grid Size" ${ab(g.gi[0], g.gi[1], g.gi[2], g.gi[2])}><img src="${A}btn_skincare_gridview.svg" alt=""></button><div class="lb lg0" style="width:${g.lw}px;text-align:${g.al}">Grid Size</div></div>
    </div>
    <div class="pnl">${card}</div>
    ${d.pw ? `<img class="pwd" src="${A}img_powered_by_en_wht.png" ${ab(...d.pw)} alt="">` : ''}
  </section>`;
}

function treat(cv) {
  const chips = `<div class="chips"><button class="chip tap" data-act="filt" data-v="all">All</button><span class="dvd"></span>${CS.slice(1).map(c => `<button class="chip tap" data-act="filt" data-v="${c}"><i style="background:${CC[c]}"></i><span class="cl" data-c="${c}"></span></button>`).join('')}</div>`;
  const cards = LIST.map(([k, c], i) => { const m = 'Matched: ' + CN[c]; const t = TR[k]; return `<div class="tc tap" data-act="tsel" data-v="${i}" data-c="${c || ''}" data-k="${k}"><div class="im"><img src="${A}${t[2]}.jpg" alt=""></div><div class="if"><div class="nm">${t[0]}</div><div class="dsc">${t[1]}</div>${m ? `<div class="mt">${m}</div>` : ''}</div><span class="ck">${checkSvg}</span></div>`; }).join('');
  return `<section class="screen treat wp white" data-s="treat">
    ${sbar(cv, cv === 'm' ? false : 'w')}${header(cv)}${hbtns(cv, true)}
    <div class="ttl"><b>Recommended Treatments</b><span>Suggested for this patient</span></div>
    ${chips}
    <div class="rc"><span class="n"></span><span class="sa tap" data-act="selall"></span></div>
    <div class="list"><div class="grid">${cards}</div></div>
    <div class="empty">No treatments are recommended for <span class="en"></span>.</div>
    <div class="sbar"><button class="btn tap" data-act="toreport">View Report</button></div>
  </section>`;
}

const nav = (on) => `<div class="nav"><button class="tb rp tap ${on === 'report' ? 'on' : ''}" data-act="go" data-v="report"><i class="ai"></i><i class="ic"></i>Report</button><button class="tb gr tap ${on === 'share' ? 'on' : ''}" data-act="go" data-v="share"><i class="ai"></i><i class="ic"></i>Get Report</button></div>`;
function report(cv) {
  const M = cv === 'm';
  const heroW = M ? 382 : 460;
  const phW = M ? 350 : 480, phH = M ? 467 : 640;
  const cards = CS.map(c => {
    const r = REP[c];
    return `<div class="ccard" data-c="${c}"><div class="hd"><div class="t"><i style="background:${CC[c]}"></i>${r[0]}</div><div class="g"><span>Grid Average</span><b class="ra" data-c="${c}"></b><span class="mx">/10</span></div></div>
      <div class="bd"><div class="lc"><div class="ph2" data-act="enl" data-v="${c}">${crop(phW, phH, '', .15, .1, .7, .7, 'crop rphoto" data-c="' + c)}<button class="enl tap" data-act="enl" data-v="${c}"><img src="${A}btn_skincarepro_history_enlarge.png" alt="Enlarge"></button></div><div class="tag">Grid (<span class="szl">M</span>) + Heatmap</div></div>
      <div class="dc"><div class="de">${r[1]}</div><div class="tl">RECOMMENDED TREATMENTS</div><div class="rows" style="display:flex;flex-direction:column;gap:inherit"></div></div></div></div>`;
  }).join('');
  const chips = `<div class="chips"><button class="chip tap" data-act="rf" data-v="all">Overview</button><span class="dvd"></span>${CS.slice(1).map(c => `<button class="chip tap" data-act="rf" data-v="${c}"><i style="background:${CC[c]}"></i>${CN[c]}</button>`).join('')}</div>`;
  const ew = { p: [1077, 1436], l: [900, 1200], m: [374, 499] }[cv];
  return `<section class="screen report wp white" data-s="report">
    <div class="body">
      <div class="rh"><div class="hero" data-act="enl" data-v="overall">${crop(heroW, heroW, '', .05, .134, .9, .675, 'crop hph')}</div>
        <div class="info"><div class="tg"><div class="dt">2026/12/15 10:10</div><h2>Your Skin Report</h2><div class="sub">Each zone of your face is scored on a fine grid. Tap a concern below to jump to its Grid + Heatmap view.</div></div>
          <div><div class="sl">Grid Average</div><div class="sv ra" data-c="overall"></div></div>
          <div class="gab"><div class="tr"><i></i></div><div class="ax"><span>0</span><span>10</span></div><div class="pp"></div></div></div></div>
      <div class="stk"><div class="sect">ANALYZED CONCERNS</div>${chips}</div>
      ${cards}
      <img class="pwb" src="${A}img_powered_by_en_blk.png" alt="Powered by PERFECT">
      <div style="height:${M ? 76 : 168}px"></div>
    </div>
    ${sbar(cv, cv === 'm' ? false : 'w')}${header(cv)}${hbtns(cv, true)}
    ${nav('report')}
    <div class="enlg" data-act="enlx"><button class="x tap" data-act="enlx"><img src="${A}btn_skincarepro_db_x_wht.png" alt="Close"></button><div class="big" data-act="noop">${crop(ew[0], ew[1], '', .046, .038, .852, .852, 'crop ebig')}</div></div>
  </section>`;
}

function share(cv) {
  const M = cv === 'm';
  const pw = { p: [600, 800], l: [690, 920], m: [210, 280] }[cv];
  return `<section class="screen share wp white" data-s="share">
    ${sbar(cv, cv === 'm' ? false : 'w')}${header(cv)}${hbtns(cv, true)}
    <div class="sh"><div class="phs">${crop(pw[0], pw[1], '', .046, .038, .852, .852, 'crop sph')}<div class="gav">Grid Average: <span class="gavv"></span></div></div>
      <div class="ms">
        <div class="sc2"><div><h4>Get Skin Report via QR Code:</h4><p>Scan QR Code To Get Skin Report On Your Phone.</p></div><img class="qr" src="${A}share_qr.png" alt="QR code"></div>
        <div class="hr"></div>
        <div><h4>Get Skin Report via E-mail:</h4><div class="em"><label class="inp"><input type="email" value="emmahausenbergerdorff@gmail.com" aria-label="Email"></label><button class="btn send tap" data-act="send">Send</button></div><p class="err">E-mail address is invalid.</p><p class="note">If you agree to receive via email, please enter your email address here.</p></div>
        <div class="hr"></div>
        <div><h4>Print Report:</h4><button class="btn prt tap" data-act="print" style="width:100%">Print Report</button></div>
      </div></div>
    <div class="toast"></div>
    <div class="sent"><i>${checkSvg}</i><span>Sent</span></div>
    ${nav('share')}
  </section>`;
}

// ---------- mount ----------
for (const cv in canv) canv[cv].innerHTML = landing(cv) + take(cv) + detect(cv) + treat(cv) + report(cv) + share(cv);
const all = sel => document.querySelectorAll(sel);

// report photos get a layer for removed cells, same box as the photo
document.querySelectorAll('.report .hph, .report .rphoto, .report .ebig, .share .sph').forEach(cr => {
  const im = cr.querySelector('img'), sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sv.setAttribute('viewBox', '0 0 2880 3840'); sv.setAttribute('preserveAspectRatio', 'none'); sv.setAttribute('class', 'bko');
  sv.style.cssText = im.style.cssText; cr.appendChild(sv);
});
const bkPolys = (z, list, c = 'overall') => { const C = window.CELLS[z], ci = CS.indexOf(c); return list.filter(i => C[i][2][ci] != null).map(i => `<polygon points="${C[i][3]}"/>`).join(''); };
// ---------- derived values ----------
const cellsOf = () => window.CELLS[S.size];
function avg(c) {
  const ci = CS.indexOf(c), b = B(S.size); let s = 0, n = 0;
  cellsOf().forEach((e, i) => { const v = e[2][ci]; if (v != null && !b.has(i)) { s += v; n++; } }); // null = outside this concern's area
  return n ? s / n : 0;
}
// cells of concern c still visible (in its area, not blacked out); 0 = show – instead of a score (Monic 2026-12-17)
function live(c) { const ci = CS.indexOf(c), b = B(S.size); return cellsOf().filter((e, i) => e[2][ci] != null && !b.has(i)).length; }
const f1 = v => (Math.round(v * 10 + 1e-9) / 10).toFixed(1);
const coordOn = cv => S.coord && cv !== 'm'; // mobile has no Coordinates: cells always show scores (Alice 2026-12-23)
function imgSrc(cv) {
  const z = S.size, c = S.con, co = coordOn(cv);
  if (S.mode === 'orig') return A + 'orig.jpg';
  if (S.mode === 'heat') return A + 'h_' + c + '.jpg';
  if (S.mode === 'gh') return A + (co ? 'ghc_' : 'gh_') + z + '_' + c + '.jpg';
  return A + (co ? 'gc_' : 'g_') + z + '_' + c + '.jpg';
}
const gridOn = () => S.mode === 'grid' || S.mode === 'gh';

let photoHold = 0;
// Coordinates / Grid Size labels: shown for 3s each time the detection screen is entered (both),
// and both again for 3s whenever either button (Coordinates, or any Grid Size key) is pressed; Monic 2026-12-16
const LB = { c: false, g: false }, lbT = {}; let lastScr = null;
function applyLbl() { all('.detect .ctl').forEach(c => { const l0 = c.querySelector('.lc0'); if (l0) l0.classList.toggle('on', LB.c); c.querySelector('.lg0').classList.toggle('on', LB.g); }); }
function flashLbl(...ks) { ks.forEach(k => { LB[k] = true; clearTimeout(lbT[k]); lbT[k] = setTimeout(() => { LB[k] = false; applyLbl(); }, 3000); }); applyLbl(); }
// photo: cross-fade between two layers
function setPhoto(sec, src, after) {
  const a = sec.querySelector('.ph .i0'), b = sec.querySelector('.ph .i1');
  const front = a.classList.contains('nx') ? b : a, back = front === a ? b : a;
  if (front.getAttribute('src') === src) { if (after) after(); return; }
  if (!front.getAttribute('src')) { front.src = src; if (after) after(); return; }
  const go = () => {
    if (back.getAttribute('src') !== src) return;
    back.style.transition = 'none'; back.classList.add('nx'); back.style.zIndex = 1; front.style.zIndex = 0; void back.offsetWidth;
    back.style.transition = 'opacity .2s'; back.classList.remove('nx');
    setTimeout(() => { front.style.transition = 'none'; front.classList.add('nx'); }, 220);
    if (after) after();
  };
  back.src = src;
  // decode the big photo off the main thread first, and wait for the grid-size control to finish moving, so the animation never stalls
  const ready = back.decode ? back.decode().catch(() => {}) : new Promise(r => { back.onload = r; });
  ready.then(() => { const w = photoHold - Date.now(); w > 0 ? setTimeout(go, w) : go(); });
}
// cells (and removed cells) of a new grid size appear together with that size's photo, fading in with it
function paintCells(sec, fade) {
  const z = S.size, svg = sec.querySelector('.ph svg');
  if (svg.dataset.z !== z) {
    svg.innerHTML = window.CELLS[z].map((e, i) => `<polygon data-i="${i}" points="${e[3]}"/>`).join(''); svg.dataset.z = z;
    if (fade) { svg.style.transition = 'none'; svg.style.opacity = 0; svg.getBoundingClientRect(); svg.style.transition = 'opacity .2s'; svg.style.opacity = 1; }
  }
  const b = B(z), ci = CS.indexOf(S.con), C = window.CELLS[z];
  svg.querySelectorAll('polygon').forEach(p => { const i = +p.dataset.i; p.classList.toggle('bk', b.has(i)); p.classList.toggle('na', C[i][2][ci] == null); });
}

// ---------- render ----------
function render() {
  if (S.scr === 'detect' && lastScr !== 'detect') flashLbl('c', 'g');
  else if (S.scr !== 'detect') { LB.c = LB.g = false; clearTimeout(lbT.c); clearTimeout(lbT.g); }
  lastScr = S.scr;
  // screens
  for (const cv in canv) canv[cv].querySelectorAll(':scope > .screen').forEach(s => s.classList.toggle('on', s.dataset.s === S.scr));
  // landing
  all('.landing .dim').forEach(d => d.classList.toggle('on', S.consent));
  all('.landing .h-land').forEach(h => { h.style.display = S.consent ? 'none' : ''; });
  all('.cv-m .cs .chk').forEach(c => c.classList.toggle('off', !S.mchk));
  all('.cv-m .cs .agree').forEach(c => c.classList.toggle('dis', !S.mchk));
  // detection
  const ci = CS.indexOf(S.con), inA = i => cellsOf()[i][2][ci] != null, b = B();
  const tot = cellsOf().filter((e, i) => inA(i)).length, left = tot - [...b].filter(inA).length;
  all('.detect').forEach(sec => {
    const cv = sec.closest('.canvas').dataset.cv, d = DL[cv], g = d.gs;
    sec.classList.toggle('nogrid', !gridOn());
    const sizeChanged = sec.querySelector('.ph svg').dataset.z !== S.size;
    setPhoto(sec, imgSrc(cv), sizeChanged ? () => paintCells(sec, true) : null);
    if (!sizeChanged) paintCells(sec);
    sec.querySelectorAll('.cc').forEach(c => { const on = c.dataset.v === S.con; c.querySelector('.o').style.background = on ? CC[c.dataset.v] : 'rgba(255,255,255,.15)'; });
    sec.querySelectorAll('.cs-v').forEach(v => { v.textContent = live(v.dataset.c) ? f1(avg(v.dataset.c)) : '–'; });
    const pill = sec.querySelector('.lg .pill'); pill.querySelector('span').textContent = CN[S.con]; pill.querySelector('i').style.background = CC[S.con]; // v53: the accent bar carries the concern colour, not the label fill
    sec.querySelector('.dd').classList.toggle('on', S.dd);
    const vmb = sec.querySelector('.vmb'); vmb.classList.toggle('open', S.dd); vmb.querySelector('.vl').textContent = MODES.find(m => m[0] === S.mode)[1];
    sec.querySelectorAll('.dd .it').forEach(it => it.classList.toggle('sel', it.dataset.v === S.mode));
    const ctl = sec.querySelector('.ctl'); ctl.style.display = gridOn() ? '' : 'none'; // a button that can't be tapped is hidden, not greyed: Original / Heatmap hide both (Monic 2026-12-17)
    // once a report exists Grid Size can't change, so it is hidden and Coordinates drops into its spot (Monic 2026-12-17)
    ctl.querySelector('.gs').style.display = S.rep ? 'none' : '';
    if (d.cb) { const dy = S.rep ? g.c[1] - d.cb[1] : 0; ctl.querySelector('.cbtn').style.top = (d.cb[1] + dy) + 'px'; ctl.querySelector('.lc0').style.top = (d.cl[1] + dy) + 'px';
      ctl.querySelector('.cbtn').classList.toggle('on', S.coord && gridOn()); }
    // grid size control
    const open = S.gsOpen && gridOn(), si = ['s', 'm', 'l'].indexOf(S.size), kw = g.kw;
    ctl.querySelector('.gs').classList.toggle('open', open); ctl.querySelector('.gs').classList.toggle('lk', !!S.rep); sec.classList.toggle('locked', !!S.rep);
    const bg = ctl.querySelector('.gs .bg'), kn = ctl.querySelector('.gs .knob');
    // everything sits at its expanded spot; collapsed = clip the pill down to the button and slide the keys back onto it
    Object.assign(bg.style, { left: g.bg[0] + 'px', top: g.bg[1] + 'px', width: g.bg[2] + 'px', height: g.bg[3] + 'px' });
    const cw = g.cw, ins = [g.c[1] - g.bg[1], g.bg[0] + g.bg[2] - g.c[0] - cw, g.bg[1] + g.bg[3] - g.c[1] - cw, g.c[0] - g.bg[0]];
    const clip = open ? 'inset(0px 0px 0px 0px round 999px)' : `inset(${ins.map(v => v + 'px').join(' ')} round 999px)`;
    bg.style.clipPath = clip; bg.style.webkitClipPath = clip; bg.style.opacity = open ? 1 : 0;
    const tx = (x, y) => `translate3d(${x}px,${y}px,0)`;
    Object.assign(kn.style, { left: g.k[0] + 'px', top: g.ky + 'px', transform: open ? tx(g.k[si] - g.k[0], 0) : tx(g.c[0] - g.k[0], g.c[1] - g.ky) });
    ctl.querySelectorAll('.gs .k').forEach(k => { const i = +k.dataset.i; k.classList.toggle('on', i === si);
      Object.assign(k.style, { left: g.k[i] + 'px', top: g.ky + 'px', transform: open ? tx(0, 0) : tx(g.c[0] + cw / 2 - g.k[i] - kw / 2, g.c[1] + cw / 2 - g.ky - kw / 2) + (cw !== kw ? ` scale(${cw / kw})` : ''), opacity: open ? 1 : 0, zIndex: open ? 2 : 0 });
      k.style.pointerEvents = open && gridOn() ? 'auto' : 'none'; });
    ctl.querySelector('.gs .gi').classList.toggle('off', open); // collapsed = the icon button; it gives way to S / M / L when open
    const lb = ctl.querySelector('.gs .lb'); Object.assign(lb.style, { left: g.le + 'px', top: g.ly + 'px', transform: tx(open ? 0 : g.lc - g.le, 0) });
    // panel
    const a = avg(S.con);
    sec.querySelector('.gv').textContent = left ? f1(a) : '–'; // every cell blacked out: no average (Monic 2026-12-17)
    sec.querySelector('.pr i').style.width = (a * 10) + '%';
    sec.querySelector('.ct').textContent = CN[S.con];
    sec.querySelector('.cnum').textContent = `${left} of ${tot} cells` + (cv === 'p' ? ' · ' + S.size.toUpperCase() : '');
    sec.querySelector('.ds').textContent = DESC[S.con];
    sec.querySelector('[data-act=rec]').textContent = S.rep ? 'View Report' : 'Recommendation'; // locked: console "View Report" text (PM 2026-12-22)
  });
  // treatments
  const vis = visibleIdx();
  all('.treat').forEach(sec => {
    sec.querySelectorAll('.chip').forEach(c => c.classList.toggle('sel', c.dataset.v === S.filt));
    { const row = sec.querySelector('.chips'), on = row.querySelector('.chip.sel'); if (on && row.scrollWidth > row.clientWidth && (on.offsetLeft - row.offsetLeft < row.scrollLeft || on.offsetLeft - row.offsetLeft + on.offsetWidth > row.scrollLeft + row.clientWidth)) row.scrollTo({ left: Math.max(0, on.offsetLeft - row.offsetLeft - 16), behavior: 'smooth' }); }
    sec.querySelectorAll('.cl').forEach(c => { c.textContent = CN[c.dataset.c] + ' ' + (live(c.dataset.c) ? f1(avg(c.dataset.c)) : '–'); });
    sec.querySelectorAll('.tc').forEach(t => { const i = +t.dataset.v; t.style.display = vis.includes(i) ? '' : 'none'; t.classList.toggle('on', tOn(i));
      const cs = MATCH_ALL[keyOf(i)], multi = S.filt === 'all' && cs.length > 1, mt = t.querySelector('.mt');
      t.classList.toggle('multi', multi); if (mt) mt.textContent = 'Matched: ' + (multi ? cs.map(c => CN[c]).join(', ') : CN[LIST[i][1]]); });
    sec.classList.toggle('isempty', !vis.length); sec.querySelector('.empty .en').textContent = CN[S.filt] || '';
    const n = sec.querySelector('.rc .n'), k = selCount();
    n.textContent = k ? `${k} treatment${k > 1 ? 's' : ''} selected` : 'No treatments selected'; n.classList.toggle('has', !!k);
    const sa = sec.querySelector('.rc .sa'); const allOn = vis.length && vis.every(tOn);
    sa.textContent = allOn ? 'Clear all' : 'Select all'; sa.style.visibility = vis.length ? '' : 'hidden';
  });
  // report: everything comes from the snapshot taken at View Report, so it never changes afterwards
  const R = S.rep || snap(), z = R.size;
  all('.report').forEach(sec => {
    sec.querySelectorAll('.ra').forEach(r => { r.textContent = fa(R.avg[r.dataset.c]); }); // no countable cells = –, 0 is a real score
    const ovn = R.avg.overall == null, ov = ovn ? 0 : R.avg.overall;
    { const gi = sec.querySelector('.gab .tr i'); gi.style.width = (ov * 10) + '%'; gi.style.setProperty('--gw', (1000 / Math.max(ov, .1)) + '%'); }
    const pp = sec.querySelector('.gab .pp'); pp.style.display = ovn ? 'none' : ''; pp.textContent = f1(ov); pp.style.left = (ov * 10) + '%'; pp.style.background = scoreColor(ov);
    sec.querySelector('.hph img').src = A + 'gh_' + z + '_overall.jpg';
    sec.querySelector('.hph .bko').innerHTML = bkPolys(z, R.black);
    sec.querySelectorAll('.rphoto').forEach(p => { p.querySelector('.bko').innerHTML = bkPolys(z, R.black, p.dataset.c); });
    sec.querySelectorAll('.rphoto').forEach(p => { p.querySelector('img').src = A + 'gh_' + z + '_' + p.dataset.c + '.jpg'; });
    sec.querySelectorAll('.szl').forEach(s => { s.textContent = z.toUpperCase(); });
    sec.querySelectorAll('.ccard').forEach(cd => {
      // a treatment is listed under every concern it matched, each with that concern's rule line (PM 2026-12-21, D-49);
      // Skin Overview lists it once, with all matched concerns in one "Recommended for …" sentence (Figma 18449:7867, PM 2026-12-23)
      const c = cd.dataset.c, seen = new Set();
      const picked = LIST.filter(e => R.sel.includes(e[0]) && (c === 'overall' ? !seen.has(e[0]) && seen.add(e[0]) : e[1] === c));
      const rules = e => `<div class="tm">Recommended for ${(c === 'overall' ? LIST.filter(x => x[0] === e[0]) : [e]).map(x => x[2].replace('Recommended for ', '')).join(', ')}</div>`;  // Figma 18449:7867 (2026-12-23): one sentence, wraps
      cd.querySelector('.rows').innerHTML = picked.length ? picked.map(e => { const t = TR[e[0]]; return `<div class="tr2"><div class="th"><img src="${A}${t[2]}.jpg" alt=""></div><div class="ti"><div class="tn">${t[0]}</div><div class="td">${t[1]}</div>${rules(e)}</div></div>`; }).join('')
        : `<div class="tr2 none"><div class="ti"><div class="tn">No recommended treatments</div></div></div>`;
    });
    syncChips(sec);
    const e = sec.querySelector('.enlg'); e.classList.toggle('on', !!S.enl);
    if (S.enl) { e.querySelector('.ebig img').src = A + 'gh_' + z + '_' + S.enl + '.jpg'; e.querySelector('.ebig .bko').innerHTML = bkPolys(z, R.black, S.enl); }
  });
  all('.share .sph img').forEach(i => { i.src = A + 'gh_' + z + '_overall.jpg'; });
  all('.share .sph .bko').forEach(v => { v.innerHTML = bkPolys(z, R.black); });
  all('.share .gavv').forEach(v => { v.textContent = fa(R.avg.overall); });
}
function snap() { const a = {}; CS.forEach(c => { a[c] = live(c) ? avg(c) : null; }); return { size: S.size, avg: a, black: [...B(S.size)], sel: [...S.sel] }; }
const fa = v => v == null ? '–' : f1(v);
// S.sel holds treatment keys: a treatment is one choice however many concerns it matched, and its state is the same
// under All and under every concern tab (PM 2026-12-17; Monic 2026-12-17)
const keyOf = i => LIST[i][0];
const tOn = i => S.sel.has(keyOf(i));
const selCount = () => S.sel.size;
// All tab: merged Matched line lists concern names only, comma separated (Monic 2026-12-17)
const MATCH_ALL = {};
LIST.forEach(([k, c]) => { (MATCH_ALL[k] = MATCH_ALL[k] || []).includes(c) || MATCH_ALL[k].push(c); });
function visibleIdx() {
  const out = [], seen = new Set();
  LIST.forEach(([k, c], i) => {
    // All: one card per treatment, even when several concerns match it (PM 2026-12-17)
    if ((S.filt === 'all' || c === S.filt) && !seen.has(k)) { seen.add(k); out.push(i); }
  });
  return out;
}

// ---------- camera ----------
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
function stopTake() {
  timers.forEach(clearTimeout); timers = [];
  all('.take').forEach(t => { t.classList.remove('an'); t.querySelectorAll('.sdone').forEach(d => d.classList.remove('on')); t.querySelectorAll('.scan').forEach(s => { s.classList.remove('on'); s.removeAttribute('src'); }); const c = t.querySelector('.cnt'); c.textContent = ''; c.classList.remove('tick'); });
}
function play(cls, file) { const v = Date.now(); all('.take .' + cls).forEach(i => { i.src = A + file + '?v=' + v; i.classList.add('on'); }); }
function startTake() {
  stopTake(); S.scr = 'take'; S.dd = false; S.gsOpen = false; render();
  [3, 2, 1].forEach((n, i) => later(400 + i * 1000, () => all('.take .cnt').forEach(c => { c.textContent = n; c.classList.remove('tick'); void c.offsetWidth; c.classList.add('tick'); })));
  later(3400, () => {
    all('.take .cnt').forEach(c => { c.textContent = ''; });
    all('.take .flash').forEach(f => { f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); });
    all('.take').forEach(t => t.classList.add('an'));
    play('sr', 'scan_rings.png');
  });
  later(3400 + 1950, () => { all('.take .sr').forEach(i => i.classList.remove('on')); play('sd', 'scan_dots.png'); });
  later(3400 + 1950 + 1850, () => { all('.take .sd').forEach(i => i.classList.remove('on')); play('sk', 'scan_check.png'); all('.take .sdone').forEach(d => d.classList.add('on')); });
  later(3400 + 1950 + 1850 + 1350, () => {
    stopTake();
    // a new photo is a new session: detection settings, treatment picks and the old report all start over
    S.scr = 'detect'; S.mode = 'gh'; S.con = 'overall'; S.coord = false; S.gsOpen = false; S.dd = false; S.size = 'm'; // default view after a new photo is Grid + Heatmap (main PRD; Monic 2026-12-17)
    S.black = mkBlack(); S.sel = new Set(); S.filt = 'all'; S.rfilt = 'all'; S.enl = null; S.rep = null;
    all('.treat .list, .report .body').forEach(el => { el.scrollTop = 0; });
    render();
  });
}

// ---------- toast ----------
let tt = null, sentT = null;
function toast(msg) { all('.share .toast').forEach(t => { t.textContent = msg; t.classList.add('on'); }); clearTimeout(tt); tt = setTimeout(() => all('.share .toast').forEach(t => t.classList.remove('on')), 1800); }

// ---------- events ----------
// Report Back returns to the detection result; the report keeps its snapshot until a new photo is taken
const BACK = { detect: 'take', treat: 'detect', report: 'detect', share: 'detect' }; // Get Report Back -> camera result (Detection), Monic 2026-12-17
document.addEventListener('click', ev => {
  const poly = ev.target.closest('.detect .ph polygon');
  if (poly) { if (!gridOn() || S.rep || poly.ownerSVGElement.dataset.z !== S.size || poly.classList.contains('na')) return; toggleCell(S.size, +poly.dataset.i); S.dd = false; S.gsOpen = false; render(); return; }
  const el = ev.target.closest('[data-act]');
  if (!el) { if (S.dd || S.gsOpen) { S.dd = false; S.gsOpen = false; render(); } return; }
  const a = el.dataset.act, v = el.dataset.v;
  if (a !== 'dd' && a !== 'mode') S.dd = false;
  if (a !== 'size') S.gsOpen = false;
  switch (a) {
    case 'start': S.consent = true; break;
    case 'cclose': S.consent = false; break;
    case 'mchk': S.mchk = !S.mchk; break;
    case 'agree': S.consent = false; render(); startTake(); return;
    case 'tback': stopTake(); S.scr = 'landing'; break;
    case 'back': if (S.scr === 'detect') { startTake(); return; } // Detection Back = back to the camera, like the main PRD and V2 (2026-12-17)
      S.enl = null; if ((S.scr === 'report' || S.scr === 'share') && S.rep) { S.size = S.rep.size; S.gsOpen = false; } S.scr = BACK[S.scr] || 'landing';
      // coming back to Detection always starts on Overview with the concern column at the top (Monic 2026-12-17)
      if (S.scr === 'detect') { S.con = 'overall'; all('.detect .ccl').forEach(el => { el.scrollTop = 0; }); }
      break;
    case 'home': stopTake(); S = fresh(); break;
    case 'con': S.con = v; break;
    case 'dd': S.dd = !S.dd; break;
    case 'mode': S.mode = v; S.dd = false; if (!gridOn()) S.gsOpen = false; break;
    case 'coord': S.coord = !S.coord; flashLbl('c', 'g'); break;
    case 'size':
      flashLbl('c', 'g');
      if (S.rep) return; // the report is final: size stays at the one it was made with
      // picking a size closes the control in one motion: the chosen letter slides straight back onto the button
      if (!S.gsOpen) { S.gsOpen = true; }
      else { photoHold = Date.now() + 340; S.size = v; S.gsOpen = false; }
      break;
    // once a report exists the treatments can't be edited, so this button goes straight to the report
    case 'rec': if (S.rep) { S.scr = 'report'; break; } S.scr = 'treat'; resetScroll('.treat .list'); break;
    case 'retake': startTake(); return;
    case 'filt': S.filt = v; resetScroll('.treat .list'); break;
    case 'tsel': { const k = keyOf(+v); S.sel.has(k) ? S.sel.delete(k) : S.sel.add(k); break; }
    case 'selall': { const vis = visibleIdx(), allOn = vis.every(tOn); vis.forEach(i => allOn ? S.sel.delete(keyOf(i)) : S.sel.add(keyOf(i))); break; }
    case 'toreport': if (!S.rep) S.rep = snap(); S.scr = 'report'; S.rfilt = 'all'; resetScroll('.report .body'); break;
    case 'go': S.enl = null; all('.share').forEach(x => { x.classList.remove('bad'); x.querySelector('.sent').classList.remove('on'); }); S.scr = v; if (v === 'report') resetScroll('.report .body', true); break;
    case 'rf': S.rfilt = v; render(); jumpTo(v); return;
    case 'enl': S.enl = v; break;
    case 'enlx': S.enl = null; break;
    case 'noop': return;
    case 'send': { // like Full Face's Get Report page: inline error for a bad address, a short "Sent" notice on success (Monic 2026-12-18)
      const sh = el.closest('.share'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sh.querySelector('.em input').value.trim());
      all('.share').forEach(x => { x.classList.toggle('bad', !ok); x.querySelector('.sent').classList.toggle('on', ok); });
      clearTimeout(sentT); if (ok) sentT = setTimeout(() => all('.share .sent').forEach(x => x.classList.remove('on')), 2500);
      return; }
    case 'print': toast('Sending report to printer…'); return;
  }
  render();
});
function resetScroll(sel, keep) { if (keep) return; all(sel).forEach(s => { s.scrollTop = 0; }); }
function syncChips(sec) {
  sec.querySelectorAll('.stk .chip').forEach(c => c.classList.toggle('sel', c.dataset.v === S.rfilt));
  const on = sec.querySelector('.stk .chip.sel'), row = sec.querySelector('.stk .chips');
  if (on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: Math.max(0, on.offsetLeft - row.offsetLeft - 16), behavior: 'smooth' });
}
const ORDER = ['all', ...CS.slice(1)];
let spyLock = 0, spyT = null, spyTarget = null;
function cardTop(body, card) { const s = canv[cur]._s || 1; return body.scrollTop + (card.getBoundingClientRect().top - body.getBoundingClientRect().top) / s; }
function stkH(body) { const k = body.querySelector('.stk'); return k ? k.offsetHeight : 0; }
function jumpTo(c) {
  const sec = canv[cur].querySelector('.report'), body = sec.querySelector('.body');
  spyLock = Date.now() + 900; clearTimeout(spyT); spyT = null;
  if (c === 'all') { const k = body.querySelector('.stk'); body.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const card = body.querySelector('.ccard[data-c="' + c + '"]'); if (!card) return;
  body.scrollTo({ top: cardTop(body, card) - stkH(body) - (cur === 'm' ? 8 : 16), behavior: 'smooth' });
}
// scroll spy: the chip follows the card under the sticky bar, one step at a time (no skipping, as in V1)
function spy(body) {
  const sec = body.closest('.report'), k = body.querySelector('.stk');
  k.classList.toggle('stuck', k.getBoundingClientRect().top - body.getBoundingClientRect().top <= 1 && body.scrollTop > 0);
  if (Date.now() < spyLock || S.scr !== 'report') return;
  const line = body.scrollTop + stkH(body) + (body.clientHeight - stkH(body)) * .4;
  let t = 'all';
  if (body.scrollTop > 4) CS.forEach(c => { const cd = body.querySelector('.ccard[data-c="' + c + '"]'); if (cardTop(body, cd) <= line) t = c === 'overall' ? 'all' : c; });
  spyTarget = t; if (spyT || t === S.rfilt) return;
  const step = () => { spyT = null; if (spyTarget === S.rfilt) return; const a = ORDER.indexOf(S.rfilt), b = ORDER.indexOf(spyTarget); S.rfilt = ORDER[a + Math.sign(b - a)]; all('.report').forEach(syncChips); if (S.rfilt !== spyTarget) spyT = setTimeout(step, 120); };
  step();
}
document.querySelectorAll('.report .body').forEach(b => b.addEventListener('scroll', () => spy(b), { passive: true }));
// mobile consent: thin custom scroll bar beside the pink box (Figma: 3 x 40, #a5a5a5), moves with the text
document.querySelectorAll('.cs .major .in').forEach(el => {
  const bar = el.closest('.major').querySelector('.bar');
  el.addEventListener('scroll', () => { const max = el.scrollHeight - el.clientHeight, r = max > 0 ? el.scrollTop / max : 0; bar.style.transform = `translateY(${r * (el.clientHeight - bar.offsetHeight)}px)`; }, { passive: true });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && (S.enl || S.dd || S.consent)) { S.enl = null; S.dd = false; S.consent = false; render(); } });

// ---------- layout ----------
function pickCv() { const w = innerWidth, h = innerHeight; if (w < 600) return 'm'; return w > h ? 'l' : 'p'; }
function layout() {
  const cv = pickCv();
  if (cv !== cur) { if (cur) canv[cur].classList.remove('active'); cur = cv; canv[cv].classList.add('active'); }
  const [W, H] = DIM[cv], vw = innerWidth, vh = innerHeight, s = Math.min(vw / W, vh / H);
  canv[cv]._s = s;
  canv[cv].style.transform = `translate(${(vw - W * s) / 2}px,${(vh - H * s) / 2}px) scale(${s})`;
}
addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 120));
layout(); render();
window.__proto = { get S() { return S; }, set(o) { Object.assign(S, o); render(); }, render, layout };
// warm the cache for the detection images
setTimeout(() => {
  const L = ['orig.jpg'];
  ['s', 'm', 'l'].forEach(z => CS.forEach(c => ['g_', 'gc_', 'gh_', 'ghc_'].forEach(p => L.push(p + z + '_' + c + '.jpg'))));
  CS.forEach(c => L.push('h_' + c + '.jpg'));
  L.forEach((f, i) => setTimeout(() => { const im = new Image(); im.src = A + f; }, i * 40));
}, 1200);
})();
