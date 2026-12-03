// =====================================================================
//  FIREBASE AYARLARI — Bu dosyayı KENDİ bilgilerinizle doldurun.
//  Firebase Konsolu > Proje Ayarları > Genel > "Uygulamalarınız" bölümündeki
//  firebaseConfig kutusundaki değerleri aşağıya aynen kopyalayın.
// =====================================================================

export const firebaseConfig = {
  apiKey: "BURAYA_API_KEY",
  authDomain: "BURAYA_PROJE.firebaseapp.com",
  databaseURL: "BURAYA_VERITABANI_ADRESI",   // örn: https://proje-default-rtdb.europe-west1.firebasedatabase.app
  projectId: "BURAYA_PROJE",
  storageBucket: "BURAYA_PROJE.appspot.com",
  messagingSenderId: "BURAYA",
  appId: "BURAYA"
};

// Öğretmen (yönetici) hesabının e-posta adresi — KÜÇÜK harflerle yazın.
// Aynı adresi Firebase Kurallarına (database.rules.json) da yazmalısınız.
export const OGRETMEN_EPOSTA = "ogretmen@ornek.com";
