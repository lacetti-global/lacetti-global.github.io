'use strict';
/* LACETTİ GLOBAL — dossier site */

/* ====== CONTACTS: fill these in. Empty values are hidden on the page. ====== */
const CONFIG = {
  phone: '',      // e.g. '+90 5xx xxx xx xx'
  whatsapp: '',   // digits only, e.g. '905xxxxxxxxx'
  email: ''       // e.g. 'info@lacettiglobal.com'
};

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    skip:'Skip to content', doc:'Dossier', city:'Istanbul', cta:'Write to us',
    t1:'The parties', t2:'Subject', t3:'Goods', t4:'Territory', t5:'Procedure', t6:'Terms', t7:'Your proposal',
    cv_left:'Import · Export', cv_tag:'The power of connections.',
    cv_lede:'A trading house between Türkiye and the European Union, China, Africa and the Gulf. We find the supplier, agree the terms and bring the goods to your door.',
    cv_read:'Read the dossier',
    a1_t:'The parties',
    a1_between:'Between <b>LACETTİ GLOBAL İç ve Dış Ticaret A.Ş.</b>, Istanbul, represented by <b>Cemal Kayabaşı</b> — <em>and you.</em>',
    a1_p1:'Cemal Kayabaşı started out in wholesale in Istanbul: choosing products for small businesses, comparing supplier offers and personally making sure every order arrived on time. One-off orders turned into regular purchases, and the first customers’ referrals grew the circle.',
    a1_p2:'That work taught three things that still define the company: fair purchasing terms, delivery on schedule and trust between partners. LACETTİ GLOBAL was registered in Istanbul on 20 November 2026 to take this work across borders.',
    r1k:'Registered', r1v:'20 November 2026, Istanbul', r2k:'Legal form', r2v:'Joint-stock company (A.Ş.)',
    r3k:'Main activity', r3v:'Non-specialised wholesale trade with other countries (NACE 46.90.04)',
    r4k:'Represented by', r5k:'Network', r5v:'European Union, China, Africa, GCC',
    a2_t:'Subject of our work', a2_lead:'One partner, <em>from the first enquiry to the last document.</em>',
    c1t:'Export from Türkiye', c1d:'We find Turkish manufacturers for your request, collect offers and ship the goods to your country.',
    c2t:'Import into Türkiye', c2d:'We buy from foreign suppliers for companies in Türkiye and bring the goods through customs.',
    c3t:'Supplier checks', c3d:'We compare offers, check the companies behind them and request samples before the first payment.',
    c4t:'Negotiation and contract', c4d:'Price, payment terms, Incoterms and deadlines are agreed and fixed in writing.',
    c5t:'Quality control', c5d:'Goods are checked against the order before loading, not after they arrive.',
    c6t:'Logistics and documents', c6d:'Freight booking, invoices, packing lists, certificates of origin and customs paperwork.',
    a3_t:'Goods', a3_lead:'Not tied to one product. <em>Tied to your order.</em>',
    g1t:'Food & agriculture', g1d:'Dried fruit, nuts, pulses, flour, vegetable oils, confectionery',
    g2t:'Textiles & apparel', g2d:'Fabrics, yarn, home textiles, ready-made garments',
    g3t:'Building materials', g3d:'Ceramics, sanitary ware, profiles, paints, insulation',
    g4t:'Furniture & household', g4d:'Furniture, kitchenware, glassware, home goods',
    g5t:'Cosmetics & cleaning', g5d:'Personal care, detergents, packaging materials',
    g6t:'Machinery & parts', g6d:'Equipment, components and spare parts for industry',
    g_note:'Something else? Send us the specification and we will find the supplier.',
    a4_t:'Territory', ter_eu:'European Union', ter_cn:'China', ter_af:'Africa',
    rg1:'Road (TIR) and sea freight. The EU–Türkiye customs union keeps paperwork lean for most industrial goods.',
    rg2:'Sea freight, and rail through the Middle Corridor when time matters more than cost.',
    rg3:'Sea freight from Turkish ports to North, West and East African markets.',
    rg4:'Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman, by sea and by road.',
    a5_t:'Procedure',
    p1t:'Request', p1d:'You tell us the product, volume, destination and target price.',
    p2t:'Offers', p2d:'We collect supplier offers and send you a clear comparison.',
    p3t:'Contract', p3d:'Price, payment, Incoterms and deadlines are fixed in a contract.',
    p4t:'Control & shipping', p4d:'Quality check, loading, documents and customs clearance.',
    p5t:'Delivery', p5d:'We follow the cargo until it reaches you, and stay in touch after.',
    a6_t:'Terms',
    q1:'Do you work with small volumes?', a1:'Volumes depend on the product and on the supplier’s minimum order. Send your request and we will tell you honestly what is possible.',
    q2:'Which delivery terms do you use?', a2:'The Incoterms agreed in the contract, for example EXW, FOB, CIF or DAP.',
    q3:'How is payment arranged?', a3:'Payment terms are agreed for each deal and fixed in the contract. Bank transfer is standard; a letter of credit is possible by agreement.',
    q4:'Which documents will I receive?', a4:'Commercial invoice, packing list and transport documents, plus a certificate of origin and other certificates when the product or the destination country requires them.',
    q5:'Can you check a supplier I already found?', a5:'Yes. We can check the company, request samples and inspect the goods before loading.',
    a7_t:'Your proposal',
    g0:'My name is ', g1:', from ', g2:' in ', g3:'. I am looking for ', g4:', about ', g5:', delivered to ', g6:'. You can reach me at ', g7:'.',
    l_name:'your name', l_company:'company', l_country:'country', l_product:'product', l_volume:'volume', l_dest:'destination', l_contact:'phone or email',
    l_kvkk:'I agree to the processing of my data under the ', l_kvkk_a:'privacy notice (KVKK)', l_kvkk2:'.',
    l_sign:'Istanbul · LACETTİ GLOBAL', l_send:'Seal and send',
    l_hint:'The button opens WhatsApp or your email app with this letter, ready to send.',
    e_req:'Please fill in the marked fields: your name, the product and how to reach you.',
    e_kvkk:'We cannot accept the letter without your consent.',
    e_cfg:'Our contact channels are being set up. Please call or visit the office for now.',
    s_t:'Sealed.', s_p:'Your letter is open in a new window. Press send there. We reply on working days.', s_again:'Write another letter',
    k_addr:'Office', k_phone:'Phone', k_mail:'Email', v_wa:'Message us',
    f_signed:'Signed in Istanbul.', f_kvkk:'Privacy notice (KVKK)', f_top:'Back to the cover ↑',
    nav_1:'The company', nav_2:'Goods & markets', nav_3:'How we work', nav_4:'Contact', part:'Part',
    ph2:'Goods and territory', ph2_l:'What we trade, and where it travels from Istanbul.',
    ph3:'How we work', ph3_l:'Five steps from your request to delivery, and the terms partners ask about first.',
    ph4:'Your proposal', ph4_l:'Fill in the letter below. We reply on working days.',
    next:'Turn the page', back:'Back to the cover',
    hp_cap:'Istanbul, where the routes begin', pin_cap:'Every deal starts on paper.', pr_cap:'Agreed, signed, sealed.',
    msg_hi:'Hello LACETTİ GLOBAL,', msg_subj:'Request from the website'
  },
  tr: {
    skip:'İçeriğe geç', doc:'Dosya', city:'İstanbul', cta:'Bize yazın',
    t1:'Taraflar', t2:'Konu', t3:'Ürünler', t4:'Bölge', t5:'Süreç', t6:'Koşullar', t7:'Teklifiniz',
    cv_left:'İthalat · İhracat', cv_tag:'Bağlantıların gücü.',
    cv_lede:'Türkiye ile Avrupa Birliği, Çin, Afrika ve Körfez ülkeleri arasında çalışan bir ticaret şirketi. Tedarikçiyi buluyor, koşulları netleştiriyor ve malı kapınıza kadar getiriyoruz.',
    cv_read:'Dosyayı okuyun',
    a1_t:'Taraflar',
    a1_between:'Bir tarafta <b>Cemal Kayabaşı</b> tarafından temsil edilen <b>LACETTİ GLOBAL İç ve Dış Ticaret A.Ş.</b>, İstanbul — <em>diğer tarafta siz.</em>',
    a1_p1:'Cemal Kayabaşı iş hayatına İstanbul’da toptan satışla başladı: küçük işletmeler için ürün seçti, tedarikçi tekliflerini karşılaştırdı ve her siparişin zamanında teslim edilmesini bizzat takip etti. Tek seferlik siparişler düzenli alımlara dönüştü, ilk müşterilerin tavsiyeleri de çevreyi genişletti.',
    a1_p2:'Bu deneyim, şirketi bugün de tanımlayan üç şeyi öğretti: uygun alım koşulları, zamanında teslimat ve iş ortakları arasında güven. LACETTİ GLOBAL, bu işi sınırların ötesine taşımak için 20 Kasım 2026’da İstanbul’da tescil edildi.',
    r1k:'Tescil', r1v:'20 Kasım 2026, İstanbul', r2k:'Şirket türü', r2v:'Anonim şirket (A.Ş.)',
    r3k:'Ana faaliyet', r3v:'Başka ülkeyle yapılan uzmanlaşmamış toptan ticaret (NACE 46.90.04)',
    r4k:'Temsile yetkili', r5k:'Ağ', r5v:'Avrupa Birliği, Çin, Afrika, Körfez ülkeleri (KİK)',
    a2_t:'Faaliyet konusu', a2_lead:'Tek iş ortağı, <em>ilk talepten son belgeye kadar.</em>',
    c1t:'Türkiye’den ihracat', c1d:'Talebinize uygun Türk üreticileri buluyor, teklifleri topluyor ve malı ülkenize gönderiyoruz.',
    c2t:'Türkiye’ye ithalat', c2d:'Türkiye’deki firmalar için yurt dışındaki tedarikçilerden alım yapıyor, malı gümrükten geçiriyoruz.',
    c3t:'Tedarikçi kontrolü', c3d:'Teklifleri karşılaştırıyor, arkasındaki firmaları kontrol ediyor ve ilk ödemeden önce numune istiyoruz.',
    c4t:'Pazarlık ve sözleşme', c4d:'Fiyat, ödeme koşulları, Incoterms ve teslim süreleri yazılı olarak kararlaştırılır.',
    c5t:'Kalite kontrol', c5d:'Mal, siparişe uygunluğu açısından varıştan sonra değil, yüklemeden önce kontrol edilir.',
    c6t:'Lojistik ve belgeler', c6d:'Navlun rezervasyonu, fatura, çeki listesi, menşe şahadetnamesi ve gümrük evrakı.',
    a3_t:'Ürünler', a3_lead:'Tek bir ürüne bağlı değiliz. <em>Sizin siparişinize bağlıyız.</em>',
    g1t:'Gıda ve tarım', g1d:'Kuru meyve, kuruyemiş, bakliyat, un, bitkisel yağ, şekerleme',
    g2t:'Tekstil ve giyim', g2d:'Kumaş, iplik, ev tekstili, hazır giyim',
    g3t:'Yapı malzemeleri', g3d:'Seramik, vitrifiye, profil, boya, yalıtım',
    g4t:'Mobilya ve ev', g4d:'Mobilya, mutfak eşyası, cam ürünleri, ev gereçleri',
    g5t:'Kozmetik ve temizlik', g5d:'Kişisel bakım, deterjan, ambalaj malzemeleri',
    g6t:'Makine ve parça', g6d:'Sanayi için ekipman, bileşen ve yedek parça',
    g_note:'Başka bir şey mi arıyorsunuz? Teknik şartnameyi gönderin, tedarikçiyi biz bulalım.',
    a4_t:'Bölge', ter_eu:'Avrupa Birliği', ter_cn:'Çin', ter_af:'Afrika',
    rg1:'Kara (TIR) ve deniz yolu. AB–Türkiye Gümrük Birliği, çoğu sanayi ürününde evrak yükünü hafifletir.',
    rg2:'Deniz yolu; süre maliyetten önemliyse Orta Koridor üzerinden demiryolu.',
    rg3:'Türk limanlarından Kuzey, Batı ve Doğu Afrika pazarlarına deniz yolu.',
    rg4:'Suudi Arabistan, BAE, Katar, Kuveyt, Bahreyn ve Umman; deniz ve kara yoluyla.',
    a5_t:'Süreç',
    p1t:'Talep', p1d:'Ürünü, miktarı, varış noktasını ve hedef fiyatı bize iletirsiniz.',
    p2t:'Teklifler', p2d:'Tedarikçi tekliflerini toplar, size anlaşılır bir karşılaştırma göndeririz.',
    p3t:'Sözleşme', p3d:'Fiyat, ödeme, Incoterms ve süreler sözleşmeye bağlanır.',
    p4t:'Kontrol ve sevkiyat', p4d:'Kalite kontrol, yükleme, belgeler ve gümrük işlemleri.',
    p5t:'Teslimat', p5d:'Yük size ulaşana kadar takip eder, sonrasında da iletişimde kalırız.',
    a6_t:'Koşullar',
    q1:'Küçük miktarlarla çalışıyor musunuz?', a1:'Miktar, ürüne ve tedarikçinin minimum siparişine bağlıdır. Talebinizi gönderin, neyin mümkün olduğunu açıkça söyleyelim.',
    q2:'Hangi teslim şekilleriyle çalışıyorsunuz?', a2:'Sözleşmede kararlaştırılan Incoterms ile; örneğin EXW, FOB, CIF veya DAP.',
    q3:'Ödeme nasıl yapılır?', a3:'Ödeme koşulları her işlem için ayrı belirlenir ve sözleşmeye yazılır. Standart yöntem banka havalesidir; anlaşmaya bağlı olarak akreditif de mümkündür.',
    q4:'Hangi belgeleri alırım?', a4:'Ticari fatura, çeki listesi ve taşıma belgeleri; ürün veya varış ülkesi gerektiriyorsa menşe şahadetnamesi ve diğer sertifikalar.',
    q5:'Bulduğum bir tedarikçiyi kontrol edebilir misiniz?', a5:'Evet. Firmayı kontrol edebilir, numune isteyebilir ve malı yüklemeden önce denetleyebiliriz.',
    a7_t:'Teklifiniz',
    g0:'Adım ', g1:', ', g2:' firmasından yazıyorum, ülke: ', g3:'. Aradığım ürün: ', g4:', yaklaşık miktar: ', g5:', teslim yeri: ', g6:'. Bana ', g7:' üzerinden ulaşabilirsiniz.',
    l_name:'adınız', l_company:'şirket', l_country:'ülke', l_product:'ürün', l_volume:'miktar', l_dest:'varış noktası', l_contact:'telefon veya e-posta',
    l_kvkk:'Kişisel verilerimin ', l_kvkk_a:'KVKK aydınlatma metni', l_kvkk2:' kapsamında işlenmesini kabul ediyorum.',
    l_sign:'İstanbul · LACETTİ GLOBAL', l_send:'Mühürle ve gönder',
    l_hint:'Düğme, bu mektubu gönderilmeye hazır hâlde WhatsApp’ta veya e-posta uygulamanızda açar.',
    e_req:'Lütfen işaretli alanları doldurun: adınız, ürün ve size nasıl ulaşacağımız.',
    e_kvkk:'Onayınız olmadan mektubu kabul edemiyoruz.',
    e_cfg:'İletişim kanallarımız hazırlanıyor. Şimdilik lütfen ofisimizi ziyaret edin.',
    s_t:'Mühürlendi.', s_p:'Mektubunuz yeni bir pencerede açıldı. Orada gönder’e basın. İş günlerinde yanıt veriyoruz.', s_again:'Yeni bir mektup yazın',
    k_addr:'Ofis', k_phone:'Telefon', k_mail:'E-posta', v_wa:'Bize yazın',
    f_signed:'İstanbul’da imzalandı.', f_kvkk:'KVKK aydınlatma metni', f_top:'Kapağa dön ↑',
    nav_1:'Şirket', nav_2:'Ürünler ve pazarlar', nav_3:'Çalışma şeklimiz', nav_4:'İletişim', part:'Bölüm',
    ph2:'Ürünler ve bölge', ph2_l:'Neyin ticaretini yaptığımız ve İstanbul’dan nereye gittiği.',
    ph3:'Çalışma şeklimiz', ph3_l:'Talebinizden teslimata beş adım ve iş ortaklarının ilk sorduğu koşullar.',
    ph4:'Teklifiniz', ph4_l:'Aşağıdaki mektubu doldurun. İş günlerinde yanıt veriyoruz.',
    next:'Sayfayı çevirin', back:'Kapağa dön',
    hp_cap:'İstanbul, yolların başladığı yer', pin_cap:'Her anlaşma kâğıt üzerinde başlar.', pr_cap:'Kararlaştırıldı, imzalandı, mühürlendi.',
    msg_hi:'Merhaba LACETTİ GLOBAL,', msg_subj:'Web sitesinden talep'
  }
};

let lang = 'en';
const T = k => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? '';

function applyLang(l) {
  lang = I18N[l] ? l : 'en';
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(el => { const v = T(el.dataset.i); if (v) el.textContent = v; });
  $$('[data-i-html]').forEach(el => { el.innerHTML = T(el.dataset.iHtml); });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $$('.ink').forEach(splitWords);
  $$('.blank input').forEach(sizeInput);
  try { localStorage.setItem('lg-lang', lang); } catch (e) {}
}

/* split text into words (keeps <b>/<em>) for the ink reveal */
function splitWords(el) {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const s = document.createElement('span');
          s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part;
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('w')) walk(n);
    });
  };
  walk(el);
}

/* ---------------- contacts ---------------- */
function fillContacts() {
  const digits = (CONFIG.whatsapp || '').replace(/\D/g, '');
  const map = { phone: CONFIG.phone, whatsapp: digits, email: CONFIG.email };
  $$('[data-need]').forEach(el => el.classList.toggle('is-empty', !map[el.dataset.need]));
  $$('[data-c="tel"]').forEach(a => { if (CONFIG.phone) { a.href = 'tel:' + CONFIG.phone.replace(/[^\d+]/g, ''); a.textContent = CONFIG.phone; } });
  $$('[data-c="wa"]').forEach(a => { if (digits) a.href = 'https://wa.me/' + digits; });
  $$('[data-c="mail"]').forEach(a => { if (CONFIG.email) { a.href = 'mailto:' + CONFIG.email; a.textContent = CONFIG.email; } });
}

/* ---------------- cover: letters swell toward the cursor ---------------- */
function coverLetters() {
  const letters = $$('.word .l');
  letters.forEach((l, i) => l.style.setProperty('--i', i));
  if (reduce || !matchMedia('(pointer:fine)').matches) return;
  const cover = $('.cover');
  if (!cover) return;
  let raf = 0, mx = -9999, my = -9999;
  const paint = () => {
    raf = 0;
    const R = Math.max(220, innerWidth * .22);
    letters.forEach(l => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
      const k = clamp(1 - d / R, 0, 1);
      const e = k * k * (3 - 2 * k);
      l.style.setProperty('--w', Math.round(300 + 420 * e));
    });
  };
  cover.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(paint); });
  cover.addEventListener('pointerleave', () => { mx = my = -9999; if (!raf) raf = requestAnimationFrame(paint); });
}

/* ---------------- reveals ---------------- */
function reveals() {
  const targets = $$('.rv, .ink, .art, .proc, .letter, .ftr, .pin');
  if (reduce || !('IntersectionObserver' in window)) { targets.forEach(t => t.classList.add('in')); return; }
  // stagger siblings
  $$('.clauses, .reg, .regions, .terms, .contacts, .cols').forEach(g => $$(':scope > .rv, :scope > * > .rv', g).forEach((el, i) => el.style.setProperty('--d', (i % 6) * 0.09 + 's')));
  $$('.proc .pr').forEach((p, i) => p.style.setProperty('--i', i));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
  targets.forEach(t => io.observe(t));
}

/* ---------------- scroll-linked: sheets, goods, territory, header, toc ---------------- */
function scrollScene() {
  const hdr = $('#hdr');
  const toc = $('.toc');
  const tocLinks = $$('.toc a');
  const sheets = $$('.sheet');
  const goods = $$('.good');
  const ter = $('.territory');
  const rows = $$('.ter-row');
  const hero = $('.hero-photo'), pin = $('.pin'), band = $('.ter-band'), pw = $('.proc-wrap');
  const views = $$('.g-view img'), count = $('.g-count b');
  let gActive = 0, gHover = -1;
  const setGood = i => {
    if (i === gActive || i < 0) return;
    views.forEach(v => v.classList.remove('out'));
    views[gActive] && views[gActive].classList.replace('on', 'out');
    views[i] && views[i].classList.add('on');
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    gActive = i;
  };
  goods.forEach((g, i) => {
    g.addEventListener('pointerenter', () => { gHover = i; setGood(i); goods.forEach((o, k) => o.classList.toggle('lit', k === i)); });
    g.addEventListener('pointerleave', () => { gHover = -1; });
  });
  let lastY = scrollY, ticking = false, tops = [];

  const measure = () => { tops = sheets.map(s => s.offsetTop); };
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  document.fonts && document.fonts.ready.then(measure);

  const update = () => {
    ticking = false;
    const y = scrollY, vh = innerHeight;

    hdr.classList.toggle('is-scrolled', y > 40);
    hdr.classList.toggle('is-hidden', y > lastY && y > vh * .8);
    lastY = y;

    // index: the article currently under the reader
    let active = -1;
    sheets.forEach((s, i) => { if (tops[i] - y < vh * .45) active = i; });
    const ftr = document.querySelector('.ftr').getBoundingClientRect().top;
    const id = active >= 0 ? sheets[active].id : '';
    toc.classList.toggle('is-on', active >= 0 && ftr > vh * .75);
    tocLinks.forEach(a => a.classList.toggle('is-active', !!id && a.getAttribute('href').endsWith('#' + id)));
    const nextTop = tops[active + 1] === undefined ? Infinity : tops[active + 1];
    toc.classList.toggle('on-dark', active >= 0 && sheets[active].classList.contains('sheet--ink') && nextTop - y > vh * .5);

    // goods: the row nearest the centre lights up and swaps the photograph
    let best = -1, bestD = Infinity;
    goods.forEach((g, i) => {
      const r = g.getBoundingClientRect();
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      if (Math.abs(c) < bestD) { bestD = Math.abs(c); best = i; }
      if (!reduce && innerWidth > 980) g.style.setProperty('--x', (c * 40 * (i % 2 ? -1 : 1)).toFixed(1)); else g.style.setProperty('--x', 0);
    });
    if (gHover < 0 && bestD < .6) { goods.forEach((g, i) => g.classList.toggle('lit', i === best)); setGood(best); }

    if (!reduce) {
      // cover photo opens from a framed window to full bleed
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--hp', clamp(r.top / (vh * .85), 0, 1).toFixed(3));
        hero.style.setProperty('--py', Math.max(0, -r.top * .22).toFixed(1));
      }
      if (pin) {
        const r = pin.getBoundingClientRect(), c = (r.top + r.height / 2 - vh / 2) / vh;
        pin.style.setProperty('--py2', (c * -50).toFixed(1));
        pin.style.setProperty('--pp', clamp(1 - Math.abs(c) * 2.2, 0, 1).toFixed(3));
      }
      if (band) {
        const r = band.getBoundingClientRect();
        band.style.setProperty('--ty2', ((r.top + r.height / 2 - vh / 2) * -.18).toFixed(1));
      }
      if (pw) {
        const r = pw.getBoundingClientRect();
        $('.proc-photo').style.setProperty('--sp', clamp((vh - r.top) / (vh + r.height), 0, 1).toFixed(3));
      }
    }

    // territory: two lines slide in opposite directions
    if (ter && !reduce) {
      const r = ter.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      rows.forEach(row => {
        const max = Math.max(0, row.scrollWidth - innerWidth);
        const dir = Number(row.dataset.dir);
        row.style.setProperty('--tx', (dir > 0 ? -p * max : -(1 - p) * max).toFixed(1));
      });
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---------------- terms: smooth open/close ---------------- */
function terms() {
  $$('.terms details').forEach(d => {
    const s = $('summary', d), b = $('.tm-b', d);
    s.addEventListener('click', e => {
      if (reduce) return;
      e.preventDefault();
      if (d.dataset.busy) return;
      d.dataset.busy = '1';
      if (d.open) {
        const a = b.animate([{ height: b.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 450, easing: 'cubic-bezier(.7,0,.2,1)' });
        a.onfinish = () => { d.open = false; delete d.dataset.busy; };
      } else {
        d.open = true;
        const h = b.offsetHeight;
        const a = b.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 550, easing: 'cubic-bezier(.2,.7,.1,1)' });
        a.onfinish = () => { delete d.dataset.busy; };
      }
    });
  });
}

/* ---------------- the letter ---------------- */
function sizeInput(inp) {
  const label = inp.nextElementSibling ? inp.nextElementSibling.textContent.length * .62 : 6;
  inp.style.setProperty('--len', Math.max(inp.value.length + 1, Math.ceil(label), 5));
}

function letter() {
  const form = $('#letter'), err = $('#letterErr'), sent = $('#sent');
  if (!form) return;
  $$('.blank input', form).forEach(inp => {
    sizeInput(inp);
    inp.addEventListener('input', () => { sizeInput(inp); inp.parentElement.classList.remove('bad'); err.textContent = ''; });
  });

  const compose = () => {
    let txt = '';
    $$('.letter-text > *', form).forEach(n => {
      if (n.classList.contains('gap')) txt += n.textContent;
      else { const v = $('input', n).value.trim(); txt += v || '—'; }
    });
    return T('msg_hi') + '\n\n' + txt.replace(/\s+/g, ' ').trim();
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let bad = null;
    ['fName', 'fProduct', 'fContact'].forEach(id => {
      const inp = $('#' + id), ok = inp.value.trim().length > 1;
      inp.parentElement.classList.toggle('bad', !ok);
      inp.setAttribute('aria-invalid', String(!ok));
      if (!ok && !bad) bad = inp;
    });
    if (bad) { err.textContent = T('e_req'); bad.focus(); return; }
    if (!$('#fKvkk').checked) { err.textContent = T('e_kvkk'); $('#fKvkk').focus(); return; }

    const digits = (CONFIG.whatsapp || '').replace(/\D/g, '');
    const body = compose();
    if (digits) window.open('https://wa.me/' + digits + '?text=' + encodeURIComponent(body), '_blank', 'noopener');
    else if (CONFIG.email) location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(T('msg_subj')) + '&body=' + encodeURIComponent(body);
    else { err.textContent = T('e_cfg'); return; }

    err.textContent = '';
    form.classList.remove('sealed'); void form.offsetWidth;
    form.classList.add('sealed');
    $('#art-7').classList.add('shake');
    setTimeout(() => { $('#art-7').classList.remove('shake'); sent.hidden = false; }, 900);
  });

  $('#again').addEventListener('click', () => {
    form.reset(); form.classList.remove('sealed'); sent.hidden = true;
    $$('.blank input', form).forEach(sizeInput);
    $('#fName').focus();
  });
}

/* ---------------- footer: gold spotlight follows the cursor ---------------- */
function footerLight() {
  const fw = $('.ftr-word');
  if (!fw || reduce) return;
  // the gold shine runs only while the footer is on screen
  const shine = $('.fw-line');
  if (shine && shine.pauseAnimations && 'IntersectionObserver' in window) {
    shine.pauseAnimations();
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? shine.unpauseAnimations() : shine.pauseAnimations())).observe(fw);
  }
  let raf = 0, x = -999, y = -999;
  const set = () => { raf = 0; fw.style.setProperty('--mx', x + 'px'); fw.style.setProperty('--my', y + 'px'); };
  fw.addEventListener('pointermove', e => {
    const r = fw.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
    if (!raf) raf = requestAnimationFrame(set);
  });
  fw.addEventListener('pointerleave', () => { x = y = -999; if (!raf) raf = requestAnimationFrame(set); });
}

/* ---------------- boot ---------------- */
(function boot() {
  let saved = null;
  try { saved = localStorage.getItem('lg-lang'); } catch (e) {}
  applyLang(saved || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en'));
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    applyLang(b.dataset.lang);
    $$('.ink').forEach(el => el.classList.add('in'));
  }));
  fillContacts();
  const burger = $('.burger'), pnav = $('#pnav');
  if (burger && pnav) burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    pnav.classList.toggle('open', open);
  });
  coverLetters();
  reveals();
  scrollScene();
  terms();
  letter();
  footerLight();
  const ready = () => document.body.classList.add('is-ready');
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(ready);
  setTimeout(ready, 1500);
  setTimeout(() => { const c = $('.curtain'); if (c) c.remove(); }, document.documentElement.classList.contains('seen') ? 0 : 2400);
})();
