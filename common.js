// Ortak yardımcılar: Firebase bağlantısı, sunucu saati, sıralama, sesler
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as A from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import * as D from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig, OGRETMEN_EPOSTA } from "./firebase-config.js";

export { A, D };
export const OGRETMEN = String(OGRETMEN_EPOSTA || "").trim().toLowerCase();

export const ayarTamam = !!(firebaseConfig && firebaseConfig.apiKey && firebaseConfig.databaseURL &&
  !/BURAYA/.test(firebaseConfig.apiKey) && !/BURAYA/.test(firebaseConfig.databaseURL));

let saatFarki = 0;
export let app = null, auth = null, db = null;
if (ayarTamam) {
  app = initializeApp(firebaseConfig);
  auth = A.getAuth(app);
  db = D.getDatabase(app);
  D.onValue(D.ref(db, ".info/serverTimeOffset"), s => { saatFarki = s.val() || 0; });
}
// Herkes aynı saati kullansın diye sunucu saati
export const serverNow = () => Date.now() + saatFarki;

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Puan (çok olan önde) → toplam süre (az olan önde) → katılma zamanı
export function sirala(oyuncular) {
  return Object.entries(oyuncular || {})
    .map(([uid, p]) => ({ uid, ...p }))
    .sort((a, b) => (b.score || 0) - (a.score || 0) || (a.time || 0) - (b.time || 0) || (a.joinedAt || 0) - (b.joinedAt || 0));
}

export const SEKIL = ["▲", "◆", "●", "■"];

export function kurulumUyarisi() {
  return `<div class="card narrow">
    <div class="logo">⚙️</div>
    <h1>Kurulum tamamlanmamış</h1>
    <p><b>firebase-config.js</b> dosyasına Firebase proje bilgileriniz henüz girilmemiş.</p>
    <p class="muted">KURULUM.md dosyasındaki adımları izleyin, sonra sayfayı yenileyin.</p>
  </div>`;
}

let ctx = null;
export function ses(tur) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const notalar = { tik: [[660, .06]], dogru: [[523, .1], [659, .1], [784, .18]], yanlis: [[300, .15], [220, .25]],
      basla: [[440, .08], [660, .12]], son: [[523, .12], [659, .12], [784, .12], [1047, .3]] }[tur] || [];
    let t = ctx.currentTime;
    for (const [f, d] of notalar) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d); t += d * .9;
    }
  } catch (e) { /* ses yoksa sorun değil */ }
}

export function konfeti(adet = 90) {
  const renk = ["#ff4d6d", "#ffd23f", "#3ec1d3", "#7bd389", "#a78bfa", "#ff9f1c"];
  for (let i = 0; i < adet; i++) {
    const s = document.createElement("span");
    s.className = "konfeti";
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = renk[i % renk.length];
    s.style.animationDelay = Math.random() * 1.5 + "s";
    s.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 5000);
  }
}

export function podyumHtml(liste) {
  const [b, i, u] = liste;
  const kutu = (p, sira, cls) => p ? `<div class="pod ${cls}">
      <div class="pod-ad">${esc(p.name)}</div>
      <div class="pod-puan">${p.score || 0} puan</div>
      <div class="pod-blok"><span>${sira}</span></div></div>` : `<div class="pod ${cls} bos"><div class="pod-blok"><span>${sira}</span></div></div>`;
  return `<div class="podyum">${kutu(i, 2, "ikinci")}${kutu(b, 1, "birinci")}${kutu(u, 3, "ucuncu")}</div>`;
}

// ---- Matematik: $...$ arasındaki ifadeleri KaTeX ile çizer
export function mat(el, deneme = 0) {
  if (!el) return;
  if (!window.renderMathInElement) { if (deneme < 40) setTimeout(() => mat(el, deneme + 1), 150); return; }
  try {
    window.renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false, ignoredClasses: ["matyok"] });
  } catch (e) { /* bozuk ifade olsa da sayfa çalışsın */ }
}

// ---- Soru görseli (yalnızca data:image kabul edilir)
export function gorselHtml(src, ek = "") {
  if (!src || !/^data:image\//.test(src)) return "";
  return `<div class="soru-gorsel ${ek}"><img src="${src}" alt="Soru görseli" class="buyutulebilir"></div>`;
}

// Görsele tıklayınca tam ekran göster
document.addEventListener("click", e => {
  const img = e.target.closest && e.target.closest("img.buyutulebilir");
  const acik = document.querySelector(".buyut");
  if (acik) { acik.remove(); return; }
  if (!img) return;
  const d = document.createElement("div");
  d.className = "buyut"; d.innerHTML = `<img src="${img.src}" alt=""><span>Kapatmak için dokunun</span>`;
  document.body.appendChild(d);
});

// ---- Uygunsuz ad filtresi
const sadelestir = s => String(s || "").toLocaleLowerCase("tr")
  .replace(/[0134578@$€]/g, c => ({ 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", 8: "b", "@": "a", "$": "s", "€": "e" }[c]))
  .replace(/[ıîì]/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/[üû]/g, "u").replace(/ö/g, "o").replace(/ç/g, "c").replace(/[âà]/g, "a")
  .replace(/(.)\1+/g, "$1");
// Kelimenin içinde geçmesi yeterli olanlar (uzun, başka kelimeyle karışmayan kökler)
const YASAK_KOK = ["orospu", "orspu", "kahpe", "pezeven", "yarrak", "dalyarak", "sikis", "sikik", "siktir", "sikerim", "sikeyim", "sikiyim", "sikim",
  "sokarim", "sokayim", "amcik", "aminak", "aminako", "aminakoy", "anasini", "ananisik", "ananiz", "bacini", "gotveren", "gotune", "gotunu", "yavsak",
  "kaltak", "fahise", "surtuk", "gerizekali", "dangalak", "serefsiz", "pezevenk", "kerhane", "godos", "gavat", "ibnetor", "puseng",
  "fuck", "bitch", "shit", "porno", "nigga", "nigger", "penis", "vajina", "dildo", "hitler"].map(sadelestir);
// Ancak tek başına kelime olarak yasak olanlar (isimlerin içinde geçebilecek kısa kelimeler)
const YASAK_KELIME = ["sik", "sg", "amk", "aq", "mk", "oc", "got", "pic", "am", "bok", "mal", "salak", "aptal", "esek", "hiyar", "angut", "ibne",
  "pust", "yarak", "sikko", "pezo", "sex", "seks", "dick", "ass", "gay", "lez", "oe", "pic", "kopek", "domuz", "ayi", "inek", "keko", "dangoz", "embesil"].map(sadelestir);

export function adKontrol(ad) {
  const a = String(ad || "").trim();
  if (a.length < 2) return "Adın en az 2 harf olmalı.";
  if ((a.match(/\p{L}/gu) || []).length < 2) return "Adında en az 2 harf olmalı.";
  if (/(https?:|www\.|\.com)/i.test(a)) return "Ad olarak bağlantı yazılamaz.";
  if (/(.)\1{3,}/u.test(a)) return "Lütfen gerçek adını yaz.";
  const n = sadelestir(a), parca = n.split(/[^a-z]+/).filter(Boolean), bitisik = parca.join("");
  // "s.i.k" gibi harf harf ayrılmış yazımları birleştir
  const kelimeler = [];
  parca.forEach((k, i) => { if (k.length === 1 && i > 0 && parca[i - 1].length === 1) kelimeler[kelimeler.length - 1] += k; else kelimeler.push(k); });
  kelimeler.push(...parca);
  if (YASAK_KOK.some(k => bitisik.includes(k)) || kelimeler.some(k => YASAK_KELIME.includes(k)))
    return "Bu ad uygun değil. Lütfen gerçek adını yaz.";
  return "";
}

// Onaylı oyuncular (oda onay istemiyorsa herkes)
export function onayliOyuncular(oda, oyuncular) {
  if (!oda || !oda.onay) return oyuncular || {};
  return Object.fromEntries(Object.entries(oyuncular || {}).filter(([, p]) => p.ok));
}
