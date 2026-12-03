// =====================================================================
//  FIREBASE AYARLARI — okul-bilgi-yarismasi projesi
// =====================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyAZvshbgVMeUC14e_H5qdUjPy-ufHt6Btk",
  authDomain: "okul-bilgi-yarismasi.firebaseapp.com",
  databaseURL: "https://okul-bilgi-yarismasi-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "okul-bilgi-yarismasi",
  storageBucket: "okul-bilgi-yarismasi.firebasestorage.app",
  messagingSenderId: "924220671062",
  appId: "1:924220671062:web:a4769a69aa46133e6ea7f7",
  measurementId: "G-0HVZPQKGE3"
};

// Öğretmen (yönetici) hesabının e-posta adresi — KÜÇÜK harflerle yazın.
// Firebase > Authentication > Users bölümüne eklediğiniz e-postanın AYNISI olmalı.
// Aynı adres Realtime Database > Rules (kurallar) içinde de yazmalı.
export const OGRETMEN_EPOSTA = "srdrspr@gmail.com";
