/* =========================================================
   SİTE İÇERİĞİ — Tüm metinler, tarihler, fotoğraflar buradan
   düzenlenir. "TASLAK" yazan yerler Hasan ile birlikte
   kişiselleştirilecek.
   ========================================================= */
window.SITE = {
  hitap: "Badem Şekerim",
  gonderen: "Hasan",

  /* Kilit ekranı: rakamlar karşılaştırılır (noktalar/boşluklar önemsiz) */
  sifreler: ["21082026", "210826"],
  sifreSoru: "Bizim günümüz hangisiydi?",
  sifreIpucu: "İpucu: İlk buluşmamızın tarihi — GG.AA.YYYY",

  baslangic: "2026-08-21T00:00:00",   // sevgililik + ilk date
  yeniYil:   "2027-01-01T00:00:00",   // geri sayım hedefi
  dilek: "Ömrüümm",

  /* ---------- İlişki zaman çizelgesi (TASLAK) ---------- */
  zamanCizelgesi: [
    { tarih: "21 Ağustos 2026", baslik: "Her şeyin başladığı gün",
      metin: "İlk buluşmamız ve 'biz' olduğumuz gün. O akşam eve dönerken bir şeylerin değiştiğini biliyordum.", ikon: "💞" },
    { tarih: "21 Eylül 2026", baslik: "İlk ayımız",
      metin: "Bir ay olmuş, hissi ise yıllardır tanışıyormuşuz gibi. (TASLAK: o ay yaptığımız bir şeyi yaz)", ikon: "🌙" },
    { tarih: "21 Ekim 2026", baslik: "İkinci ay",
      metin: "Kahkahalarımız, iç şakalarımız, bitmeyen sohbetlerimiz... (TASLAK)", ikon: "☕" },
    { tarih: "21 Kasım 2026", baslik: "Üçüncü ay",
      metin: "Seninle her gün biraz daha 'evde' hissediyorum. (TASLAK)", ikon: "🍂" },
    { tarih: "21 Aralık 2026", baslik: "Dördüncü ay",
      metin: "Yılın en uzun gecesinde bile aklım hep sendeydi. (TASLAK)", ikon: "❄️" },
    { tarih: "31 Aralık 2026", baslik: "İlk yılbaşımız",
      metin: "Birlikte girdiğimiz ilk yeni yıl. Daha nicelerine... ✨", ikon: "🥂" }
  ],

  /* ---------- Fotoğraf galerisi ----------
     Fotoğrafları assets/photos/ içine 1.jpg, 2.jpg, 3.jpg ... diye koy.
     "adet" kaç fotoğraf olduğunu söyler. */
  galeri: {
    klasor: "assets/photos/",
    adet: 60,
    uzanti: ".jpg",
    ilkGosterilen: 18,
    aciklamalar: {
      1: "İlk fotoğrafımız 💗"
      // 2: "Açıklama", ...
    }
  },

  /* ---------- Video klipler (assets/videos/) ---------- */
  videolar: [
    { src: "assets/videos/1.mp4", baslik: "Klip 1 (TASLAK)" },
    { src: "assets/videos/2.mp4", baslik: "Klip 2 (TASLAK)" },
    { src: "assets/videos/3.mp4", baslik: "Klip 3 (TASLAK)" },
    { src: "assets/videos/4.mp4", baslik: "Klip 4 (TASLAK)" }
  ],

  /* ---------- Anı haritası (TASLAK: gerçek konumları gir) ----------
     Konum = [enlem, boylam]. Google Maps'te yere sağ tıkla → koordinatları kopyala. */
  harita: {
    merkez: [41.0370, 28.9850],
    zoom: 12,
    anilar: [
      { ad: "İlk buluşma yeri", tarih: "21.08.2026", konum: [41.0370, 28.9850], not: "Her şeyin başladığı yer 💞" },
      { ad: "En sevdiğimiz kafe", tarih: "TASLAK", konum: [41.0430, 29.0070], not: "Saatlerce sohbet ettiğimiz yer ☕" },
      { ad: "Gün batımını izlediğimiz yer", tarih: "TASLAK", konum: [41.0250, 28.9740], not: "Gökyüzü pembeydi, sen daha güzeldin 🌅" },
      { ad: "İlk yılbaşımız", tarih: "31.12.2026", konum: [41.0600, 28.9870], not: "2027'ye birlikte merhaba 🥂" }
    ]
  },

  /* ---------- Seni sevmemin X nedeni (TASLAK) ---------- */
  nedenler: [
    "Gülüşün, en kötü günümü bile düzeltiyor.",
    "Bana 'biz' demeyi öğrettin.",
    "Yanındayken zaman çok hızlı akıyor.",
    "Gözlerin konuşurken kelimelere gerek kalmıyor.",
    "En saçma şakalarıma bile gülüyorsun.",
    "Kalbinin güzelliği yüzüne yansıyor.",
    "Seninle sessizlik bile huzurlu.",
    "Beni olduğum gibi seviyorsun.",
    "Eğlenceli halinle her ortamı neşelendiriyorsun.",
    "Sesini duymak günün en güzel anı.",
    "Bana kendimin en iyi halini hissettiriyorsun.",
    "Küçük şeyleri bile özel yapıyorsun.",
    "Sarılışın dünyanın en güvenli yeri.",
    "Hayallerimi seninle kurmak çok güzel.",
    "Kızdığında bile tatlısın, Badem Şekerim.",
    "Yeni şeyleri seninle denemek çok heyecanlı.",
    "Hep beni dinliyorsun, gerçekten dinliyorsun.",
    "Bir mesajınla bütün günüm güzelleşiyor.",
    "Seninle her gün bir kutlama gibi.",
    "Kalbimin tam ortasında yerin var.",
    "Çünkü sen sensin. Ömrüm. 💗"
  ],

  /* ---------- Mini quiz (TASLAK) ----------
     dogru: doğru şıkkın sırası (0'dan başlar). -1 = hepsi doğru :) */
  quiz: [
    { soru: "İlk buluşmamız hangi tarihteydi?",
      secenekler: ["14 Şubat", "21 Ağustos", "1 Ocak", "21 Eylül"], dogru: 1,
      evet: "Tabii ki biliyordun 💞", hayir: "Hmm... bunu unutmak yok! 21 Ağustos 😤" },
    { soru: "Sana en çok nasıl seslenirim?",
      secenekler: ["Badem Şekerim", "Hanımefendi", "Arkadaşım", "Komşu"], dogru: 0,
      evet: "Badem Şekerim 🍬", hayir: "Ciddi misin? Badem Şekerim tabii ki!" },
    { soru: "Seni ne kadar seviyorum?",
      secenekler: ["Çok", "Çok çok", "Sonsuz", "Ölçülemez"], dogru: -1,
      evet: "Hepsi doğru, hepsinden fazla 💗", hayir: "" },
    { soru: "Bu yılbaşı en çok ne istiyorum?",
      secenekler: ["Yeni telefon", "Seninle olmak", "Tatil", "Uyumak"], dogru: 1,
      evet: "Seninle olmak, başka hiçbir şey değil ✨", hayir: "Yanlış! Seninle olmak 🥺" },
    { soru: "2027 dileğim ne?",
      secenekler: ["Zengin olmak", "Ömrüümm", "Kilo vermek", "Dünya turu"], dogru: 1,
      evet: "Ömrüümm 💍", hayir: "Dileğim sensin: Ömrüümm 💗" }
  ],

  /* ---------- Uzun mektup (TASLAK) ---------- */
  mektup: {
    baslik: "Sevgili Badem Şekerim,",
    paragraflar: [
      "21 Ağustos 2026... Takvimde sıradan bir gün gibi duruyordu ama benim için her şeyin değiştiği gün oldu. O akşam karşımda oturup gülümsediğinde, hayatıma çok özel birinin girdiğini hissetmiştim. Yanılmamışım.",
      "Seninle geçen her gün, birbirinden güzel küçük anılarla doldu. Bazen bir kahve, bazen saatlerce süren bir sohbet, bazen hiçbir şey yapmadan sadece yan yana olmak... Hepsi benim için çok kıymetli.",
      "Sen eğlencenin, neşenin, kalabalık sofraların ve güzel kutlamaların insanısın. Yılbaşını bu kadar sevmen bu yüzden belki de: insanları bir araya getiren, ışıl ışıl, umut dolu bir gece. Sen de benim hayatıma tam olarak böyle girdin.",
      "Bu site, sana olan sevgimin küçük bir köşesi. Fotoğraflarımız, anılarımız, seni sevmemin nedenleri... Hepsi burada, istediğin zaman dönüp bakabilmen için. Çünkü bu hikaye daha yeni başlıyor.",
      "Yeni yılda sana dileğim; hep gülmen, hep mutlu olman ve her yeni yıla birlikte girmemiz. Seni çok seviyorum, ömrüm."
    ],
    imza: "Seni hep sevecek olan, Hasan"
  }
};
