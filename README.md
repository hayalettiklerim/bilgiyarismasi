# 🏆 Canlı Bilgi Yarışması

Sınıf içinde **aynı anda**, **süreli** ve **sıralamalı** bilgi yarışması yapmak için hazırlanmış bir web uygulaması.
Öğrenciler telefon, tablet ya da bilgisayardan linke girip oda koduyla katılır. Öğretmen soruları akıllı tahtadan yönetir. Yarışma sonunda **1, 2, 3** kürsüsü ve tam sıralama açıklanır.

<p align="center">
  <a href="https://hayalettiklerim.github.io/bilgiyarismasi/"><b>🎮 Öğrenci Girişi</b></a>
  &nbsp;·&nbsp;
  <a href="https://hayalettiklerim.github.io/bilgiyarismasi/ogretmen.html"><b>👩‍🏫 Öğretmen Paneli</b></a>
</p>

![Öğretmen ekranında soru](ekran-goruntuleri/ogretmen-soru.png)

---

## ✨ Özellikler

### Öğrenciler için
- 🔑 **Kolay giriş:** Oda kodu ve ad yeterli. E-posta ya da şifre istenmez, kişisel veri alınmaz.
- ⏱️ **Herkese aynı anda gelen sorular:** Önce 3 saniyelik "Hazır ol" geri sayımı, ardından sayaçlı soru ekranı gelir.
- 🎨 **Renkli cevap düğmeleri:** ▲ ◆ ● ■ şekilleri sayesinde telefonda da rahat kullanılır.
- ✅ **Her sorudan sonra anında sonuç:** Doğru ya da yanlış olduğu, kazanılan puan, toplam puan ve sıra.
- ⚡ **En hızlı doğru cevap:** O soruyu en hızlı bilen ilk 3 kişi gösterilir.
- 🔄 **Kaldığı yerden devam:** Sayfa kapansa da öğrenci aynı yerden devam eder.

### Öğretmen için
- ✏️ **Soru hazırlama:** 2–4 şıklı sorular yazılabilir, her soruya ayrı süre verilebilir (5–120 sn).
- 📋 **Toplu ekleme:** Word'den kopyalanan sorular yapıştırılabilir, ya da **CSV / Excel** dosyasından yükleme yapılabilir.
- ∑ **Matematik ifadeleri:** Kesir, üs, kök, π, ≤, derece gibi ifadeler tek tıkla eklenir ve canlı önizlemeyle görülür. Öğrenci ekranında, tahtada ve raporlarda düzgün matematik yazısıyla gösterilir.
- 🖼️ **Görselli sorular:** Her soruya resim eklenebilir (dosyadan seçerek, sürükleyerek ya da Ctrl+V ile). Resim otomatik küçültülür ve ekrana göre boyutlanır. Öğrenciler dokunarak tam ekran büyütebilir.
- 🚪 **Oda açma:** 6 haneli kod, link ve **QR kod** ile katılım. Bekleme ekranında katılanlar canlı görünür.
- ⏰ **Zamanlı başlangıç:** Belirlenen saatte yarışma kendiliğinden başlar.
- 🔀 **Ayarlar:** Soru ve şık karıştırma, hız puanı açma/kapatma, otomatik ilerleme.
- 🛂 **Katılım onayı:** Öğrenciler öğretmen onaylamadan yarışamaz. Reddedilen kişi o cihazdan tekrar katılamaz. Geç gelenler yarışma sırasında da onaylanabilir.
- 🚫 **Uygunsuz ad filtresi:** Kaba ve hakaret içeren adlar engellenir, "5ik" ya da "s.i.k" gibi gizlenmiş yazımlar da yakalanır.
- ⚠️ **Sekme değiştirme takibi:** Soru sırasında başka sekmeye ya da uygulamaya geçen öğrenci tahtada ve raporda işaretlenir. Öğrenciler bu takip konusunda bilgilendirilir.
- 🔒 **Otomatik kilit:** Belirlenen sayıda (varsayılan 2) başka ekrana geçen öğrencinin yarışması kilitlenir. İlk geçişte öğrenci uyarılır, öğretmen kilidi açabilir.
- 👥 **Yarışma sırasında yönetim:** Tüm yarışmacılar tek panelde görünür. Öğrenci atılabilir, kilitlenebilir ya da kilidi açılabilir.
- 📊 **Canlı takip:** Kaç kişinin cevapladığı, her şıkkı kaç kişinin seçtiği, ara sıralama.

### Sonuçlar
- 🥇 **Kürsü (1-2-3)** ve tam sıralama.
- 📋 **Öğrenci cevapları:** Kimin hangi soruda hangi şıkkı seçtiği (✔ doğru, ✘ yanlış, – boş).
- ❓ **Soru analizi:** Her sorunun başarı yüzdesi.
- ⬇️ **Dışa aktarma:** Excel (CSV), PDF ve yedek dosyası (JSON).
- 📁 **Geçmiş sonuçlar:** Biten her yarışma otomatik olarak arşivlenir.

![Matematik ve görselli soru](ekran-goruntuleri/matematik-gorselli-soru.png)

| Öğrenci ekranı | Soru sonrası | Sonuç raporu |
|:---:|:---:|:---:|
| ![Öğrenci soru](ekran-goruntuleri/ogrenci-soru.png) | ![Öğrenci sonuç](ekran-goruntuleri/ogrenci-sonuc.png) | ![Sonuçlar](ekran-goruntuleri/sonuclar.png) |

---

## 🏅 Puanlama

| Durum | Puan |
|---|---|
| Doğru cevap (hız puanı açık) | **500–1000**: ne kadar hızlı, o kadar yüksek |
| Doğru cevap (hız puanı kapalı) | **1000** |
| Yanlış ya da boş | **0** |

Sıralama önce **toplam puana**, eşitlik olursa doğru cevapların **toplam süresine** (kısa olan önde) göre yapılır.

---

## 🚀 Nasıl kullanılır?

1. **Öğretmen Paneli**'ne giriş yapın.
2. **+ Yeni Yarışma** ile soruları hazırlayın ve kaydedin.
3. **▶ Yarışmayı Başlat → Odayı Aç** deyin.
4. Ekrandaki **oda kodunu**, linki ya da QR kodu öğrencilere gösterin.
5. Öğrenciler katıldıktan sonra **Yarışmayı Başlat** deyin.
6. Yarışma bitince sonuçları inceleyin ve indirin.

> Öğretmen sayfası yarışma boyunca açık kalmalıdır. Yanlışlıkla kapanırsa tekrar açıp **Devam et** demeniz yeterli.

Ayrıntılı kullanım için öğretmen panelindeki **❓ Yardım** bölümüne bakın.

---

## 📊 CSV ile toplu soru yükleme

Her satır bir sorudur. Sütunların sırası şöyle:

| Soru | A | B | C | D | Doğru | Süre |
|---|---|---|---|---|---|---|
| 1 bayt kaç bittir? | 4 | 8 | 16 | 32 | B | 15 |
| Klavye bir giriş birimidir. | Doğru | Yanlış | | | A | 10 |

- **Doğru** sütununa A–D harfi, 1–4 arası rakam ya da doğru şıkkın kendisi yazılabilir.
- **Süre** saniye cinsindendir. Boş bırakılırsa 20 sn olur.
- Matematik ifadeleri CSV'de de yazılabilir, örneğin `$\frac{3}{4}$` ya da `$2^{5}$`.
- Hazır şablon: [`soru-sablonu.csv`](soru-sablonu.csv). Excel'de doldurup **CSV UTF-8** olarak kaydedin.

---

## 🗂️ Dosyalar

| Dosya | Açıklama |
|---|---|
| `index.html` | Öğrenci sayfası |
| `ogretmen.html` | Öğretmen paneli |
| `common.js` | İki sayfanın ortak kodu |
| `style.css` | Tasarım |
| `firebase-config.js` | Firebase proje ayarları |
| `database.rules.json` | Firebase güvenlik kuralları (Firebase konsoluna yapıştırılır) |
| `soru-sablonu.csv` | Örnek soru şablonu |
| `KURULUM.md` | Adım adım kurulum rehberi |

---

## 🛠️ Teknik bilgi

- **Barındırma:** GitHub Pages
- **Gerçek zamanlı veri:** Firebase Realtime Database (ücretsiz Spark planı)
- **Giriş:** Firebase Authentication. Öğrenciler anonim, öğretmen e-posta/şifre ile girer.
- **Güvenlik:** Onaysız ve engellenmiş kullanıcılar sunucu kurallarıyla durdurulur. Doğru cevaplar süre bitmeden öğrencilere gönderilmez. Süre dolduktan sonra gelen cevaplar ve başkası adına verilen cevaplar sunucu kurallarıyla engellenir. Süre, öğrencinin cihaz saatine göre değil **sunucu saatine** göre tutulur.
- **Matematik yazımı:** [KaTeX](https://katex.org). İfadeler `$...$` arasına yazılır.
- **Kapasite:** Ücretsiz planda aynı anda yaklaşık 95 katılımcı.
- Kurulum gerektirmez. Tarayıcıda çalışır (Chrome, Edge, Safari, Firefox; telefon ve akıllı tahta dahil).

Kendi kopyanızı kurmak için **[KURULUM.md](KURULUM.md)** dosyasındaki adımları izleyin.
