// Bazaarly - general e-commerce desktop site. Same layout as the MediCare pharmacy build, new colours + branding,
// with a clickable prototype: image-slider states, button hover states, navigation between all 5 pages.
// Figma -> Plugins -> Scripter -> paste -> Run. Works in any file: builds to the right of whatever is on the page.
// Re-running deletes and rebuilds only its own nodes (everything named "Bazaarly / ...").

// ---------- brand + tokens ----------
const BRAND = 'Bazaarly'   // rename here
const PFX = BRAND + ' / '
const C = {
  brand:{r:.31,g:.275,b:.898},  bmid:{r:.388,g:.4,b:.945},     blt:{r:.933,g:.949,b:1},    // indigo #4F46E5 / #6366F1 / #EEF2FF
  sale:{r:.863,g:.149,b:.149},  saleLt:{r:.996,g:.949,b:.949}, amber:{r:.961,g:.62,b:.043}, // #DC2626 / #FEF2F2 / #F59E0B
  green:{r:.082,g:.502,b:.239},                                                             // #15803D
  ink:{r:.059,g:.09,b:.165},    i6:{r:.278,g:.333,b:.412},     i4:{r:.392,g:.455,b:.545},  // #0F172A / #475569 / #64748B
  line:{r:.886,g:.91,b:.941},   white:{r:1,g:1,b:1},           surf:{r:.973,g:.98,b:.988},
}
const P = (c, o) => [o === undefined ? {type:'SOLID', color:c} : {type:'SOLID', color:c, opacity:o}]
const FN = { r:{family:'Inter',style:'Regular'}, m:{family:'Inter',style:'Medium'},
             sb:{family:'Inter',style:'Semi Bold'}, b:{family:'Inter',style:'Bold'} }

function T(chars, o) {
  o = o || {}
  const t = figma.createText()
  t.fontName = o.f || FN.r
  t.characters = chars
  t.fontSize = o.s || 16
  t.fills = P(o.c || C.ink)
  if (o.align) t.textAlignHorizontal = o.align
  if (o.strike) t.textDecoration = 'STRIKETHROUGH'
  if (o.lh) t.lineHeight = {unit:'PIXELS', value:o.lh}
  if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, t.height) }
  return t
}
function F(name, w, h, o) {
  o = o || {}
  const f = figma.createFrame()
  f.name = name
  f.resize(w, h)
  f.cornerRadius = o.r || 0
  f.fills = o.c === null ? [] : P(o.c || C.white)
  if (o.st) { f.strokes = P(o.st, o.so); f.strokeWeight = o.sw || 1 }
  if (o.clip !== undefined) f.clipsContent = o.clip
  return f
}
function AL(name, dir, gap, o) {
  o = o || {}
  const f = figma.createFrame()
  f.name = name
  f.layoutMode = dir
  f.primaryAxisSizingMode = 'AUTO'
  f.counterAxisSizingMode = 'AUTO'
  f.itemSpacing = gap
  f.paddingTop = o.pt !== undefined ? o.pt : (o.pad || 0)
  f.paddingBottom = o.pb !== undefined ? o.pb : (o.pad || 0)
  f.paddingLeft = o.pl !== undefined ? o.pl : (o.pad || 0)
  f.paddingRight = o.pr !== undefined ? o.pr : (o.pad || 0)
  f.counterAxisAlignItems = o.align || 'MIN'
  f.cornerRadius = o.r || 0
  f.fills = o.c ? P(o.c) : []
  if (o.st) { f.strokes = P(o.st); f.strokeWeight = o.sw || 1 }
  return f
}
const at = (parent, node, x, y) => { parent.appendChild(node); node.x = x; node.y = y; return node }

// image cache - one network fetch per (tag, seed), reused everywhere
const IMG = {}
async function imgHash(tag, seed) {
  const k = tag + seed
  if (k in IMG) return IMG[k]
  const urls = ['https://loremflickr.com/800/600/' + tag + '?lock=' + seed,
                'https://picsum.photos/seed/' + tag + seed + '/800/600']
  for (const u of urls) {
    try { const im = await figma.createImageAsync(u); IMG[k] = im.hash; return im.hash } catch (e) {}
  }
  IMG[k] = null
  return null
}
async function setImg(node, tag, seed) {
  const h = await imgHash(tag, seed)
  node.fills = h ? [{type:'IMAGE', scaleMode:'FILL', imageHash:h}] : P(C.surf)
}

// ---------- content ----------
const TRUST = 'Free delivery over Rs. 499   |   7-day easy returns   |   Secure payments   |   Cash on delivery'
const CATS = ['Mobiles', 'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty', 'Sports & Fitness']
// name, variant, price, mrp, rating, reviews, deal, imgtag, seed
const PROD = [
  ['Wireless Earbuds Pro', 'Midnight Black · 32h battery', 'Rs. 1,999', 'Rs. 3,999', '4.4', '12,480', 1, 'earbuds', 1],
  ['Smartphone X12 5G', '8 GB RAM · 128 GB', 'Rs. 17,999', 'Rs. 21,999', '4.5', '8,211', 0, 'smartphone', 2],
  ["Men's Running Shoes", 'Grey · Sizes 6-11', 'Rs. 1,299', 'Rs. 2,499', '4.2', '5,630', 0, 'sneakers', 3],
  ['Smartwatch Fit 2', '1.8" AMOLED · SpO2', 'Rs. 2,799', 'Rs. 5,999', '4.3', '3,904', 1, 'smartwatch', 4],
  ['Cotton Casual Shirt', 'Slim fit · Navy', 'Rs. 649', 'Rs. 1,299', '4.1', '2,118', 0, 'shirt', 5],
  ['Non-stick Cookware Set', '3 pieces · Induction ready', 'Rs. 1,499', 'Rs. 2,600', '4.4', '1,870', 0, 'cookware', 6],
  ['Travel Backpack 30L', 'Water resistant · Grey', 'Rs. 899', 'Rs. 1,799', '4.5', '6,402', 1, 'backpack', 7],
  ['Bluetooth Speaker Mini', '12W · IPX7 waterproof', 'Rs. 1,199', 'Rs. 2,499', '4.3', '4,733', 0, 'speaker', 8],
]
const LANGS = ['English','Hindi','Kannada','Tamil','Telugu','Malayalam','Marathi','Bengali','Gujarati','Punjabi','Urdu','Odia']

// ---------- 0. fonts, cleanup of previous run, placement ----------
for (const f of [FN.r, FN.m, FN.sb, FN.b]) await figma.loadFontAsync(f)
for (const n of [...figma.currentPage.children]) if (n.name.indexOf(PFX) === 0) n.remove()
let X0 = 0
for (const n of figma.currentPage.children) X0 = Math.max(X0, Math.round(n.x + n.width + 400))
const CY = 1500   // components row, below the screens

// ---------- 1. components ----------
// Nav Bar
const NAV = figma.createComponent()
NAV.name = PFX + 'Nav Bar'; NAV.resize(1440, 88); NAV.fills = P(C.white)
NAV.x = X0; NAV.y = CY
at(NAV, F('Nav Rule', 1440, 1, {c:C.line}), 0, 87)
const plate = at(NAV, F('Logo', 36, 36, {c:C.brand, r:10}), 40, 26)
const lg = T(BRAND[0], {f:FN.b, s:20, c:C.white})
at(plate, lg, (36 - lg.width) / 2, (36 - lg.height) / 2)
at(NAV, T(BRAND, {f:FN.b, s:22, c:C.brand}), 88, 28)
const search = at(NAV, F('Search', 480, 44, {c:C.surf, r:999, st:C.line}), 300, 22)
at(search, T('Search for products, brands and more', {s:14, c:C.i4}), 20, 12)
const links = AL('Nav Links', 'HORIZONTAL', 28, {align:'CENTER'})
for (const l of ['Home', 'Catalog', 'Deals']) {
  const t = T(l, {f: l === 'Home' ? FN.sb : FN.m, s:15, c: l === 'Home' ? C.brand : C.i6})
  t.name = 'Nav/' + l
  links.appendChild(t)
}
at(NAV, links, 860, 32)
const cartPill = at(NAV, F('Nav/Cart', 132, 44, {c:C.brand, r:999}), 1268, 22)
at(cartPill, T('Cart  ·  4', {f:FN.sb, s:14, c:C.white, w:132, align:'CENTER'}), 0, 13)

// Button set - Type=Primary|Secondary x State=Default|Hover
function mkBtn(type, state) {
  const prim = type === 'Primary'
  const c = figma.createComponent()
  c.name = 'Type=' + type + ', State=' + state
  c.layoutMode = 'HORIZONTAL'
  c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO'
  c.paddingLeft = c.paddingRight = 28; c.paddingTop = c.paddingBottom = 16
  c.counterAxisAlignItems = 'CENTER'; c.cornerRadius = 10
  c.fills = P(prim ? (state === 'Hover' ? C.bmid : C.brand) : (state === 'Hover' ? C.blt : C.white))
  if (!prim) { c.strokes = P(C.brand); c.strokeWeight = 1.5 }
  const t = T('Button', {f:FN.sb, s:16, c: prim ? C.white : C.brand})
  t.name = 'Label'
  c.appendChild(t)
  return c
}
const bvars = []
for (const ty of ['Primary', 'Secondary']) for (const st of ['Default', 'Hover']) bvars.push(mkBtn(ty, st))
const BTN = figma.combineAsVariants(bvars, figma.currentPage)
BTN.name = PFX + 'Button'; BTN.x = X0; BTN.y = CY + 180
bvars.forEach((v, i) => { v.x = (i % 2) * 210; v.y = Math.floor(i / 2) * 90 })
BTN.resize(400, 170)
const HOVERS = []   // [instance, hover variant] pairs, wired at the end
function button(label, secondary) {
  const inst = bvars[secondary ? 2 : 0].createInstance()
  const l = inst.findOne(n => n.name === 'Label')
  if (l) l.characters = label
  HOVERS.push([inst, bvars[secondary ? 3 : 1]])
  return inst
}

// Product Card
const CARD = figma.createComponent()
CARD.name = PFX + 'Product Card'
CARD.layoutMode = 'VERTICAL'; CARD.primaryAxisSizingMode = 'AUTO'; CARD.counterAxisSizingMode = 'AUTO'
CARD.itemSpacing = 12; CARD.paddingTop = CARD.paddingBottom = CARD.paddingLeft = CARD.paddingRight = 16
CARD.cornerRadius = 12; CARD.fills = P(C.white); CARD.strokes = P(C.line); CARD.strokeWeight = 1
CARD.x = X0 + 500; CARD.y = CY + 180
const cimg = F('Card Image', 268, 180, {r:8, c:C.surf})
CARD.appendChild(cimg); cimg.layoutSizingHorizontal = 'FIXED'; cimg.layoutSizingVertical = 'FIXED'
await setImg(cimg, 'earbuds', 1)
const deal = AL('Deal Badge', 'HORIZONTAL', 0, {c:C.sale, r:999, pl:10, pr:10, pt:4, pb:4})
deal.appendChild(T('Deal of the Day', {f:FN.m, s:11, c:C.white}))
CARD.appendChild(deal); deal.visible = false
const ct = T('Product name', {f:FN.sb, s:16, w:268}); ct.name = 'Card Title'; CARD.appendChild(ct)
const cp = T('Variant', {s:13, c:C.i4}); cp.name = 'Card Pack'; CARD.appendChild(cp)
const crow = AL('Card Rating', 'HORIZONTAL', 6, {align:'CENTER'})
const cr = T('★ 4.4', {f:FN.m, s:14, c:C.i6}); cr.name = 'Card Rate'; cr.setRangeFills(0, 1, P(C.amber)); crow.appendChild(cr)
const cv = T('(0)', {s:13, c:C.i4}); cv.name = 'Card Rev'; crow.appendChild(cv)
CARD.appendChild(crow)
const prow = AL('Card Prices', 'HORIZONTAL', 8, {align:'CENTER'})
const cpr = T('Rs. 0', {f:FN.b, s:18}); cpr.name = 'Card Price'; prow.appendChild(cpr)
const cmr = T('Rs. 0', {s:14, c:C.i4, strike:true}); cmr.name = 'Card MRP'; prow.appendChild(cmr)
CARD.appendChild(prow)
const cta = F('Card CTA', 268, 44, {c:C.brand, r:10})
CARD.appendChild(cta); cta.layoutSizingHorizontal = 'FIXED'; cta.layoutSizingVertical = 'FIXED'
at(cta, T('Add to Cart', {f:FN.sb, s:15, c:C.white, w:268, align:'CENTER'}), 0, 12)

async function card(p) {
  const i = CARD.createInstance()
  i.name = 'Card/' + p[0]
  const set = (n, v) => { const x = i.findOne(y => y.name === n); if (x) x.characters = v; return x }
  set('Card Title', p[0]); set('Card Pack', p[1]); set('Card Price', p[2])
  set('Card MRP', p[3]); set('Card Rev', '(' + p[5] + ')')
  const r = set('Card Rate', '★ ' + p[4])
  if (r) { r.setRangeFills(0, 1, P(C.amber)); r.setRangeFills(1, r.characters.length, P(C.i6)) }
  const im = i.findOne(n => n.name === 'Card Image')
  if (im) await setImg(im, p[7], p[8])
  const d = i.findOne(n => n.name === 'Deal Badge')
  if (d) d.visible = !!p[6]
  return i
}

// Product Image Slider - Slide=1|2|3
async function mkSlide(i) {
  const c = figma.createComponent()
  c.name = 'Slide=' + (i + 1)
  c.layoutMode = 'VERTICAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO'
  c.itemSpacing = 16; c.fills = []
  const st = F('Slide Image', 560, 460, {r:12, clip:true, c:C.surf})
  c.appendChild(st); st.layoutSizingHorizontal = 'FIXED'; st.layoutSizingVertical = 'FIXED'
  await setImg(st, 'earbuds', 30 + i)
  const arrow = (nm, glyph, x) => {
    const f = F(nm, 44, 44, {r:22, st:C.line})
    const t = T(glyph, {f:FN.sb, s:20})
    f.appendChild(t); t.x = (44 - t.width) / 2; t.y = (44 - t.height) / 2
    return at(st, f, x, 208)
  }
  arrow('Arrow Prev', '‹', 16)
  arrow('Arrow Next', '›', 500)
  const dots = AL('Dots', 'HORIZONTAL', 8)
  for (let d = 0; d < 3; d++) {
    const e = figma.createEllipse()
    e.name = 'Dot ' + (d + 1); e.resize(8, 8)
    e.fills = d === i ? P(C.brand) : P(C.ink, .25)
    dots.appendChild(e)
  }
  at(st, dots, (560 - 40) / 2, 428)
  const strip = AL('Thumbnails', 'HORIZONTAL', 20)
  c.appendChild(strip)
  for (let j = 0; j < 3; j++) {
    const t = F('Thumb ' + (j + 1), 120, 100, {r:8, c:C.surf})
    strip.appendChild(t); t.layoutSizingHorizontal = 'FIXED'; t.layoutSizingVertical = 'FIXED'
    await setImg(t, 'earbuds', 30 + j)
    if (j === i) { t.strokes = P(C.brand); t.strokeWeight = 2; t.strokeAlign = 'OUTSIDE' }
    else { t.strokes = P(C.line); t.strokeWeight = 1 }
  }
  return c
}
const svars = []
for (let i = 0; i < 3; i++) svars.push(await mkSlide(i))
const SLIDER = figma.combineAsVariants(svars, figma.currentPage)
SLIDER.name = PFX + 'Product Image Slider'; SLIDER.x = X0; SLIDER.y = CY + 700
svars.forEach((v, i) => { v.x = i * 620; v.y = 0 })
SLIDER.resize(1800, 576)

// ---------- 2. screens ----------
let slot = 0
function screen(name, h) {
  const f = figma.createFrame()
  f.name = PFX + name
  f.resize(1440, h); f.fills = P(C.white); f.clipsContent = true
  f.x = X0 + (slot++) * 1640; f.y = 0
  at(f, NAV.createInstance(), 0, 0)
  return f
}
const h2 = (f, s, x, y) => at(f, T(s, {f:FN.b, s:28}), x, y)

// --- HOME ---
const HOME = screen('Home', 1240)
const hero = at(HOME, F('Hero', 1360, 300, {c:C.blt, r:16}), 40, 120)
at(hero, T('Festive Sale is live', {f:FN.sb, s:14, c:C.sale}), 32, 32)
at(hero, T('Big savings on\neverything you love.', {f:FN.b, s:40, w:560, lh:50}), 32, 56)
at(hero, T('Up to 70% off on 10 lakh+ products across electronics, fashion and home.', {s:16, c:C.i6, w:520}), 32, 166)
const b1 = at(hero, button('Shop Deals'), 32, 226)
b1.name = 'CTA/ShopDeals'
const b2 = at(hero, button('Browse Catalog', true), 32 + b1.width + 20, 226)
b2.name = 'CTA/BrowseCatalog'
await setImg(at(hero, F('Hero Image', 480, 236, {r:12, c:C.surf}), 848, 32), 'shopping', 11)
const trust = at(HOME, F('Trust', 1360, 56, {c:C.surf, r:12}), 40, 444)
at(trust, T(TRUST, {f:FN.m, s:14, c:C.i6, w:1360, align:'CENTER'}), 0, 18)
h2(HOME, 'Shop by category', 40, 528)
CATS.forEach((n, i) => {
  const tile = at(HOME, F('Category/' + n, 206, 120, {r:12, st:C.line}), 40 + i * 230, 580)
  const ic = at(tile, F('Icon', 40, 40, {c:C.blt, r:10}), 16, 16)
  const l = T(n[0], {f:FN.b, s:18, c:C.brand})
  at(ic, l, (40 - l.width) / 2, (40 - l.height) / 2)
  at(tile, T(n, {f:FN.sb, s:14, w:174}), 16, 68)
})
h2(HOME, 'Deals of the day', 40, 736)
for (let i = 0; i < 4; i++) at(HOME, await card(PROD[i]), 40 + i * 340, 788)

// --- CATALOG ---
const CAT = screen('Catalog', 1200)
at(CAT, T('Home  /  Catalog  /  Electronics', {s:14, c:C.i4}), 40, 120)
h2(CAT, 'Electronics', 40, 148)
at(CAT, T('8 of 12,480 products', {s:14, c:C.i4}), 40, 192)
const fl = at(CAT, F('Filters', 280, 620, {r:12, st:C.line}), 40, 230)
at(fl, T('Category', {f:FN.sb, s:15}), 20, 20)
CATS.slice(0, 5).forEach((n, i) => {
  const b = at(fl, F('cb', 18, 18, {r:4, c: i === 1 ? C.brand : C.white, st:C.line}), 20, 52 + i * 34)
  if (i === 1) at(b, F('tick', 8, 8, {c:C.white, r:2}), 5, 5)
  at(fl, T(n, {s:14, c:C.i6}), 48, 52 + i * 34)
})
at(fl, T('Price', {f:FN.sb, s:15}), 20, 232)
;['Min', 'Max'].forEach((l, i) => {
  const bx = at(fl, F(l, 110, 40, {r:8, st:C.line}), 20 + i * 130, 264)
  at(bx, T(l, {s:14, c:C.i4}), 14, 10)
})
at(fl, T('Offers', {f:FN.sb, s:15}), 20, 326)
const tg = at(fl, F('Toggle', 44, 24, {c:C.brand, r:999}), 20, 356)
const kn = figma.createEllipse(); kn.resize(18, 18); kn.fills = P(C.white)
at(tg, kn, 23, 3)
at(fl, T('Deals only', {s:14, c:C.i6}), 76, 358)
at(fl, T('Customer rating', {f:FN.sb, s:15}), 20, 406)
;['4★ & above', '3★ & above'].forEach((l, i) => {
  const e = figma.createEllipse(); e.resize(18, 18); e.fills = P(C.white)
  e.strokes = P(C.line); e.strokeWeight = 1.5
  at(fl, e, 20, 438 + i * 34)
  at(fl, T(l, {s:14, c:C.i6}), 48, 438 + i * 34)
})
for (let i = 0; i < 6; i++) {
  at(CAT, await card(PROD[i + 2]), 360 + (i % 3) * 340, 230 + Math.floor(i / 3) * 440)
}
;['1', '2', '3', '4', 'Next'].forEach((l, i) => {
  const w = l === 'Next' ? 72 : 40
  const b = at(CAT, F('Page ' + l, w, 40, {r:8, c: i === 0 ? C.brand : C.white, st: i === 0 ? null : C.line}), 360 + i * 52, 1110)
  at(b, T(l, {f:FN.m, s:14, c: i === 0 ? C.white : C.i6, w:w, align:'CENTER'}), 0, 10)
})

// --- PRODUCT ---
const PRD = screen('Product', 1024)
const p = PROD[0]
at(PRD, T('Home  /  Catalog  /  Electronics  /  ' + p[0], {s:14, c:C.i4}), 40, 120)
const sl = at(PRD, svars[0].createInstance(), 40, 170)
sl.name = 'Slider'
at(PRD, T(p[0], {f:FN.b, s:28, w:700}), 660, 170)
at(PRD, T(p[1] + '   •   Brand: Sonix', {s:15, c:C.i6}), 660, 222)
for (let i = 0; i < 5; i++) {
  const s = figma.createStar(); s.pointCount = 5; s.innerRadius = .4
  s.resize(18, 18); s.fills = P(C.amber)
  at(PRD, s, 660 + i * 22, 254)
}
at(PRD, T(p[4], {f:FN.sb, s:15}), 782, 252)
at(PRD, T('(' + p[5] + ' ratings)', {s:14, c:C.i4}), 816, 254)
at(PRD, T(p[2], {f:FN.b, s:32}), 660, 288)
at(PRD, T(p[3], {s:16, c:C.i4, strike:true}), 790, 302)
const off = at(PRD, F('Off', 84, 28, {c:C.saleLt, r:999}), 880, 296)
at(off, T('50% OFF', {f:FN.sb, s:13, c:C.sale, w:84, align:'CENTER'}), 0, 6)
at(PRD, T('Free delivery by tomorrow  •  7-day replacement', {f:FN.sb, s:14, c:C.green}), 660, 350)
at(PRD, T('Active noise cancellation, 32-hour battery with the charging case, low-latency game mode and IPX5 sweat resistance. Pairs instantly with Android and iOS.',
          {s:15, c:C.i6, w:700, lh:24}), 660, 384)
const offers = at(PRD, F('Offers', 700, 88, {c:C.blt, r:12}), 660, 460)
at(offers, T('Available offers', {f:FN.sb, s:14, c:C.brand}), 16, 14)
at(offers, T('10% instant discount on select bank cards  ·  No-cost EMI from Rs. 334/month', {s:14, c:C.i6, w:660}), 16, 38)
at(PRD, T('Quantity', {f:FN.sb, s:14, c:C.i6}), 660, 572)
const qty = at(PRD, F('Qty', 160, 48, {r:10, st:C.line}), 660, 596)
at(qty, T('–', {f:FN.m, s:18, c:C.i6}), 22, 12)
at(qty, T('1', {f:FN.sb, s:16, w:160, align:'CENTER'}), 0, 13)
at(qty, T('+', {f:FN.m, s:18, c:C.i6}), 128, 12)
const add = at(PRD, button('Add to Cart'), 660, 672)
add.name = 'CTA/AddToCart'
const buy = at(PRD, button('Buy Now', true), 660 + add.width + 20, 672)
buy.name = 'CTA/BuyNow'
at(PRD, T('Sold by ' + BRAND + ' Retail  ·  GST invoice available  ·  1 year warranty', {s:13, c:C.i4}), 660, 752)

// --- CART ---
const CRT = screen('Cart', 1080)
h2(CRT, 'Your Cart', 40, 140)
at(CRT, T('4 items', {s:14, c:C.i4}), 40, 182)
const box = at(CRT, F('Cart Items', 840, 420, {r:12, st:C.line}), 40, 220)
const rows = [[PROD[0], 1, 'Rs. 1,999'], [PROD[3], 1, 'Rs. 2,799'], [PROD[6], 2, 'Rs. 1,798']]
for (let i = 0; i < rows.length; i++) {
  const [pr, q, tot] = rows[i]
  const r = at(box, F('Row ' + (i + 1), 840, 140, {c:null}), 0, i * 140)
  await setImg(at(r, F('Item Image', 100, 100, {r:8, c:C.surf}), 20, 20), pr[7], pr[8])
  at(r, T(pr[0], {f:FN.sb, s:16}), 140, 26)
  at(r, T(pr[1], {s:13, c:C.i4}), 140, 52)
  if (pr[6]) {
    const dp = at(r, F('Deal', 148, 24, {c:C.sale, r:999}), 520, 24)
    at(dp, T('Deal of the Day', {f:FN.m, s:11, c:C.white, w:148, align:'CENTER'}), 0, 6)
  }
  const st = at(r, F('Qty', 120, 36, {r:8, st:C.line}), 140, 90)
  at(st, T('–', {f:FN.m, s:15, c:C.i6}), 16, 7)
  at(st, T(String(q), {f:FN.sb, s:14, w:120, align:'CENTER'}), 0, 8)
  at(st, T('+', {f:FN.m, s:15, c:C.i6}), 96, 7)
  at(r, T(tot, {f:FN.b, s:18, w:120, align:'RIGHT'}), 680, 26)
  at(r, T('Remove', {f:FN.m, s:13, c:C.sale, w:120, align:'RIGHT'}), 680, 98)
  if (i < 2) at(box, F('Divider', 800, 1, {c:C.line}), 20, (i + 1) * 140)
}
const note = at(CRT, F('Savings Notice', 840, 64, {r:12}), 40, 664)
note.fills = [{type:'SOLID', color:C.white}, {type:'SOLID', color:C.green, opacity:.08}]
note.strokes = P(C.green, .4); note.strokeWeight = 1.5
at(note, T('You will save Rs. 7,000 on this order.', {f:FN.sb, s:14, c:C.green}), 20, 23)
const sum = at(CRT, F('Order Summary', 460, 420, {r:12, st:C.line}), 940, 220)
at(sum, T('Price details', {f:FN.sb, s:20}), 24, 24)
const lines = [['Price (4 items)', 'Rs. 13,596', C.ink], ['Discount', '– Rs. 7,000', C.green], ['Delivery', 'FREE', C.green]]
lines.forEach((l, i) => {
  at(sum, T(l[0], {s:15, c:C.i6}), 24, 84 + i * 40)
  at(sum, T(l[1], {f:FN.m, s:15, c:l[2], w:412, align:'RIGHT'}), 24, 84 + i * 40)
})
at(sum, F('Divider', 412, 1, {c:C.line}), 24, 214)
at(sum, T('Total amount', {f:FN.b, s:18}), 24, 236)
at(sum, T('Rs. 6,596', {f:FN.b, s:18, w:412, align:'RIGHT'}), 24, 236)
const chk = at(sum, F('CTA/Checkout', 412, 52, {c:C.brand, r:10}), 24, 288)
at(chk, T('Place Order', {f:FN.sb, s:16, c:C.white, w:412, align:'CENTER'}), 0, 15)
at(sum, T('Safe and secure payments. Easy returns.', {s:13, c:C.i4, w:412, align:'CENTER'}), 24, 356)

// --- SETTINGS ---
const SET = screen('Settings', 1024)
h2(SET, 'Settings', 40, 140)
const snav = at(SET, F('Settings Nav', 260, 260, {r:12, st:C.line}), 40, 200)
;['Language', 'Addresses', 'Your orders', 'Wishlist', 'Notifications'].forEach((l, i) => {
  const row = at(snav, F('Set/' + l, 236, 44, {r:8, c: i === 0 ? C.blt : C.white}), 12, 12 + i * 48)
  at(row, T(l, {f: i === 0 ? FN.sb : FN.m, s:15, c: i === 0 ? C.brand : C.i6}), 14, 11)
})
at(SET, T('Language', {f:FN.sb, s:20}), 340, 200)
at(SET, T('Choose the language used across the store, order updates and SMS alerts.', {s:14, c:C.i4}), 340, 234)
LANGS.forEach((l, i) => {
  const c0 = at(SET, F('Lang/' + l, 250, 76, {r:12, st: i === 0 ? C.brand : C.line, sw: i === 0 ? 1.5 : 1}),
                340 + (i % 4) * 270, 288 + Math.floor(i / 4) * 96)
  const e = figma.createEllipse(); e.resize(22, 22); e.fills = P(C.white)
  e.strokes = P(i === 0 ? C.brand : C.line); e.strokeWeight = 1.5
  at(c0, e, 20, 27)
  if (i === 0) { const d = figma.createEllipse(); d.resize(10, 10); d.fills = P(C.brand); at(c0, d, 26, 33) }
  at(c0, T(l, {f:FN.m, s:15}), 56, 28)
})
at(SET, T('Selected: English', {f:FN.sb, s:14, c:C.i6}), 340, 596)
const sv = at(SET, button('Save changes'), 340, 630)
at(SET, button('Cancel', true), 340 + sv.width + 20, 630)

// ---------- 3. prototype ----------
const NAVT = {type:'SMART_ANIMATE', easing:{type:'EASE_OUT'}, duration:.25}
const HOVT = {type:'SMART_ANIMATE', easing:{type:'EASE_OUT'}, duration:.15}
const missing = []
let wired = 0
// adds one reaction, keeping any existing reaction with a different trigger (so click + hover can coexist)
async function react(node, trigger, dest, nav, tr) {
  if (!node || !dest) { missing.push(node ? node.name : '(missing node)'); return }
  const rest = (node.reactions || []).filter(r => r.trigger && r.trigger.type !== trigger.type)
    .map(r => ({trigger: r.trigger, actions: r.actions}))
  await node.setReactionsAsync(rest.concat([{trigger: trigger, actions: [{type:'NODE', destinationId: dest.id,
    navigation: nav || 'NAVIGATE', transition: tr || NAVT, preserveScrollPosition: false}]}]))
  wired++
}
const click = (n, d, nav) => react(n, {type:'ON_CLICK'}, d, nav)
const grab = (root, name) => { const n = root.findOne(x => x.name === name); if (!n) missing.push(root.name + ' > ' + name); return n }

// image slider: arrows + thumbnails swap variant in place
for (let i = 0; i < 3; i++) {
  await click(grab(svars[i], 'Arrow Next'), svars[(i + 1) % 3], 'CHANGE_TO')
  await click(grab(svars[i], 'Arrow Prev'), svars[(i + 2) % 3], 'CHANGE_TO')
  for (let j = 0; j < 3; j++) if (j !== i) await click(grab(svars[i], 'Thumb ' + (j + 1)), svars[j], 'CHANGE_TO')
}
// nav bar on every screen
for (const f of [HOME, CAT, PRD, CRT, SET]) {
  await click(grab(f, 'Nav/Home'), HOME)
  await click(grab(f, 'Nav/Catalog'), CAT)
  await click(grab(f, 'Nav/Deals'), CAT)
  await click(grab(f, 'Nav/Cart'), CRT)
}
// page flows
for (const n of CATS) await click(grab(HOME, 'Category/' + n), CAT)
await click(grab(HOME, 'CTA/ShopDeals'), CAT)
await click(grab(HOME, 'CTA/BrowseCatalog'), CAT)
for (const f of [HOME, CAT]) {
  for (const c of f.findAll(n => n.name.indexOf('Card/') === 0)) {
    await click(c, PRD)                        // card -> product page
    await click(grab(c, 'Card CTA'), CRT)      // its Add to Cart -> cart
  }
}
await click(grab(PRD, 'CTA/AddToCart'), CRT)
await click(grab(PRD, 'CTA/BuyNow'), CRT)
await click(grab(CRT, 'CTA/Checkout'), SET)
// hover: every button instance swaps to its Hover variant
for (const [inst, twin] of HOVERS) await react(inst, {type:'ON_HOVER'}, twin, 'CHANGE_TO', HOVT)

// flows (keeps any flows that belong to other designs on this page)
const keep = figma.currentPage.flowStartingPoints.filter(fp => fp.name.indexOf(BRAND) !== 0)
figma.currentPage.flowStartingPoints = keep.concat([
  {nodeId: HOME.id, name: BRAND + ' - browse to checkout'},
  {nodeId: PRD.id, name: BRAND + ' - product image slider'},
])
figma.viewport.scrollAndZoomIntoView([HOME, CAT, PRD, CRT, SET])

print(JSON.stringify({
  screens: [HOME, CAT, PRD, CRT, SET].map(f => f.name),
  reactionsWired: wired,
  missing: missing,
  imagesFetched: Object.keys(IMG).filter(k => IMG[k]).length,
}, null, 2))
