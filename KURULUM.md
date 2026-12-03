# Canlı Bilgi Yarışması — Kurulum Rehberi

Toplam süre yaklaşık 15 dakikadır ve bu işlem yalnızca bir kez yapılır.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Öğrenci sayfası: oda kodu ve adla giriş, soruları cevaplama |
| `ogretmen.html` | Öğretmen paneli: soru hazırlama, oda açma, yarışmayı yönetme, sonuçlar |
| `firebase-config.js` | **Sizin dolduracağınız** ayar dosyası |
| `database.rules.json` | Firebase güvenlik kuralları (kopyalanıp Firebase'e yapıştırılır) |
| `common.js`, `style.css` | Ortak kod ve tasarım. Dokunmanıza gerek yok. |

---

## 1. Firebase projesi oluşturun
1. https://console.firebase.google.com adresine Google hesabınızla girin.
2. **"Proje oluştur"** düğmesine tıklayın, bir ad verin (örn. `okul-bilgi-yarismasi`) ve **Devam** deyin.
3. Google Analytics'i **kapatabilirsiniz**. Sonra **Proje oluştur** deyin.

## 2. Realtime Database'i açın
1. Sol menüden **Derleme (Build) → Realtime Database** bölümüne girin ve **Veritabanı oluştur** deyin.
2. Konum olarak **Belçika (europe-west1)** seçin (Türkiye'ye en yakın seçenek).
3. **"Kilitli modda başlat"** seçeneğini seçip **Etkinleştir** deyin.
4. Üstte görünen veritabanı adresini kopyalayıp bir kenara not edin.
   Örnek: `https://okul-bilgi-yarismasi-default-rtdb.europe-west1.firebasedatabase.app`

## 3. Güvenlik kurallarını yapıştırın
1. Realtime Database sayfasında **Kurallar (Rules)** sekmesine geçin.
2. Oradaki her şeyi silin.
3. `database.rules.json` dosyasını Not Defteri ile açın. İçindeki her `ogretmen@ornek.com` yazısını **kendi öğretmen e-postanızla** değiştirin. Bu yazı 12 yerde geçiyor; Not Defteri'nde **Düzen → Değiştir → Tümünü değiştir** komutunu kullanabilirsiniz. E-postayı **küçük harflerle** yazın.
4. Dosyanın tamamını kopyalayıp Firebase'e yapıştırın ve **Yayınla (Publish)** deyin.

> Bu kurallar öğrencilerin doğru cevapları görmesini, başkasının yerine cevap vermesini ve süre bittikten sonra cevap göndermesini engeller.

## 4. Giriş yöntemlerini açın
1. Sol menüden **Derleme → Authentication** bölümüne girin ve **Başlayın** deyin.
2. **Oturum açma yöntemi (Sign-in method)** sekmesinde iki yöntemi açın:
   - **Anonim (Anonymous)** → Etkinleştir → Kaydet *(öğrenciler bununla girer, e-posta gerekmez)*
   - **E-posta/Şifre** → Etkinleştir → Kaydet *(öğretmen bununla girer)*
3. **Kullanıcılar (Users)** sekmesinde **Kullanıcı ekle** deyin. 3. adımda yazdığınız e-postayı ve kendinize bir şifre girin.
4. **Ayarlar (Settings) → Yetkili alan adları (Authorized domains)** bölümünde **Alan adı ekle** deyin ve `KULLANICIADINIZ.github.io` yazın.

## 5. Ayar kodunu alın
1. Sol üstteki ⚙️ simgesinden **Proje ayarları**na girin.
2. Aşağıdaki **"Uygulamalarınız"** bölümünde **`</>` (Web)** simgesine tıklayın.
3. Uygulamaya bir ad verin (örn. `yarisma`). Hosting kutusunu **işaretlemeyin**. Sonra **Uygulamayı kaydet** deyin.
4. Ekranda `const firebaseConfig = { ... }` şeklinde bir kod görünecek.
5. `firebase-config.js` dosyasını açın ve içindeki değerleri bu kodla değiştirin:
   - `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId` ve `appId` değerlerini kopyalayın.
   - **`databaseURL`** değeri kodda yoksa, 2. adımda not ettiğiniz adresi elle yazın. **Bu satır mutlaka dolu olmalı.**
   - En alttaki `OGRETMEN_EPOSTA` değerine 3. adımdaki e-postanın aynısını yazın.

## 6. GitHub'a yükleyin
1. https://github.com adresinde **New repository** deyin. Bir ad verin (örn. `bilgi-yarismasi`), depoyu **Public** yapın ve **Create** deyin.
2. **"uploading an existing file"** bağlantısına tıklayın. Tüm dosyaları (`index.html`, `ogretmen.html`, `common.js`, `style.css`, `firebase-config.js`) sürükleyip bırakın ve **Commit changes** deyin.
3. **Settings → Pages** bölümüne girin. **Branch** olarak `main` ve `/ (root)` seçip **Save** deyin.
4. 1–2 dakika sonra siteniz şu adreste açılır:
   - Öğretmen: `https://KULLANICIADINIZ.github.io/bilgi-yarismasi/ogretmen.html`
   - Öğrenci: `https://KULLANICIADINIZ.github.io/bilgi-yarismasi/`

> Dosyaları bilgisayarınızda çift tıklayarak açarsanız **çalışmaz**. Uygulamayı GitHub linkinden açın.

---

## Yarışma günü nasıl kullanılır?
1. `ogretmen.html` sayfasını açın ve giriş yapın.
2. Yeni bir yarışma oluşturun ya da **Örnek yarışmayı ekle** ile deneyin. Her soru için ayrı süre seçebilirsiniz. Soruları **"Toplu soru yapıştır"** ile hızlıca da ekleyebilirsiniz.
3. **▶ Yarışmayı Başlat** düğmesine basıp ayarları seçin ve **Odayı Aç** deyin.
   - İsterseniz bir **başlama saati** girin. Yarışma o saatte kendiliğinden başlar.
4. Ekranda çıkan **6 haneli kodu, linki veya QR kodu** öğrencilere gösterin. Öğrenciler katıldıkça isimleri ekrana gelir.
5. **Başlat** düğmesine basın. Her soru öğrencilerin ekranına aynı anda gelir (3 sn "Hazır ol" geri sayımıyla).
6. Süre biter ya da herkes cevaplarsa doğru cevap ve sıralama gösterilir, ardından otomatik olarak sonraki soruya geçilir.
7. Yarışma sonunda **1-2-3 kürsüsü** ve tam sıralama çıkar. Sonuçları **Excel (CSV)** olarak indirebilirsiniz.

**Puanlama:** Doğru cevap 500–1000 puan getirir; ne kadar hızlı cevap verilirse puan o kadar yüksek olur. Eşit puanda doğru cevaplarını daha kısa toplam sürede veren öne geçer. Yanlış cevap veya boş bırakılan soru 0 puandır.

## Önemli notlar
- **Öğretmen sayfası yarışma boyunca açık kalmalı**, çünkü yarışmayı o sayfa yönetir. Sayfa yanlışlıkla kapanırsa tekrar açın ve **"Devam et"** deyin.
- Öğrencinin sayfası yenilenirse aynı yerden devam eder.
- Ücretsiz Firebase planında **aynı anda en fazla 100 bağlantı** olabilir. Yaklaşık 95 öğrenciye kadar sorunsuz çalışır.
- Öğrenciden e-posta veya şifre istenmez. Yalnızca girdikleri ad kaydedilir.
- Öğrenci ekranını kendi bilgisayarınızda denemek için **gizli pencere** kullanın, çünkü normal pencerede öğretmen olarak giriş yapmış olursunuz.

## Sorun giderme
| Belirti | Çözüm |
|---|---|
| "Kurulum tamamlanmamış" yazıyor | `firebase-config.js` dosyası doldurulmamış ya da `databaseURL` boş. |
| Öğretmen panelinde "Veriler okunamadı" yazıyor | Kurallardaki e-posta, `firebase-config.js` dosyasındaki e-posta ve giriş yaptığınız e-posta aynı mı? Hepsi küçük harfle mi yazılmış? |
| Öğrenci "Bağlanılamadı" görüyor | Authentication'da **Anonim** giriş açık mı? |
| Değişiklik siteye yansımadı | GitHub Pages 1–2 dakika gecikebilir. Sayfayı Ctrl+F5 ile yenileyin. |
