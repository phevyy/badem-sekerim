/* =========================================================
   SİTE İÇERİĞİ — Tüm metinler, tarihler, fotoğraflar buradan
   düzenlenir. "TASLAK" yazan yerler Hasan ile birlikte
   kişiselleştirilecek.
   ========================================================= */
window.SITE = {
  hitap: "Badem Şekerim",
  gonderen: "Talha",

  /* Kilit ekranı: rakamlar karşılaştırılır (noktalar/boşluklar önemsiz) */
  sifreler: ["21082026", "210826"],
  sifreSoru: "Bizim günümüz hangisiydi?",
  sifreIpucu: "İpucu: İlk buluşmamızın tarihi — GG.AA.YYYY",

  baslangic: "2026-08-21T00:00:00",   // sevgililik + ilk date
  yeniYil:   "2027-01-01T00:00:00",   // geri sayım hedefi
  dilek: "Ömrüümm",

  /* ---------- İlişki zaman çizelgesi (TASLAK) ---------- */
  zamanCizelgesi: [
    {"tarih": "21 Ağustos 2026", "baslik": "Her şeyin başladığı gün", "metin": "İlk buluşmamız ve 'biz' olduğumuz gün. O akşam eve dönerken bir şeylerin değiştiğini biliyordum.", "ikon": "💞"},
    {"tarih": "21 Eylül 2026", "baslik": "İlk ayımız", "metin": "Bir ay olmuş, hissi ise yıllardır tanışıyormuşuz gibi.", "ikon": "🌙"},
    {"tarih": "21 Ekim 2026", "baslik": "İkinci ay", "metin": "Kahkahalarımız, iç şakalarımız, bitmeyen sohbetlerimiz...", "ikon": "☕"},
    {"tarih": "21 Kasım 2026", "baslik": "Üçüncü ay", "metin": "Seninle her gün biraz daha 'evde' hissediyorum.", "ikon": "🍂"},
    {"tarih": "21 Aralık 2026", "baslik": "Dördüncü ay", "metin": "Yılın en uzun gecesinde bile aklım hep sendeydi.", "ikon": "❄️"},
    {"tarih": "31 Aralık 2026", "baslik": "İlk yılbaşımız", "metin": "Birlikte girdiğimiz ilk yeni yıl. Seni çok ama çok seviyoruuumm. Daha nicelerineeee... ✨", "ikon": "🥂"}
  ],

  /* ---------- Fotoğraf galerisi ----------
     Fotoğrafları assets/photos/ içine 1.jpg, 2.jpg, 3.jpg ... diye koy.
     "adet" kaç fotoğraf olduğunu söyler. */
  galeri: {
    klasor: "assets/photos/",
    adet: 66,
    uzanti: ".jpg",
    ilkGosterilen: 18,
    // Her fotoğrafın yükseklik/genişlik oranı (sırayla). Yer baştan ayrılır, sayfa kaymaz.
    oranlar: [0.562,1.778,1.333,0.667,1.5,0.75,0.75,1.334,1.227,1.333,1.333,0.75,0.75,1.333,0.75,1.333,0.75,0.75,0.75,1.333,1.333,1.5,1.333,1.333,1.333,1.333,1.333,1.333,1.333,1.333,1.5,1.333,1.333,1.333,1.333,0.667,1.5,0.75,0.75,0.75,0.75,0.75,1.0,1.0,1.333,1.333,1.778,1.333,1.333,1.333,1.333,1.333,1.333,0.75,0.75,1.333,0.75,0.75,0.75,0.75,0.667,0.75,0.567,0.75,0.75,0.658],
    aciklamalar: {}
  },

  /* ---------- Video klipler (assets/videos/) ---------- */
  videolar: [
    {"src": "assets/videos/1.mp4", "baslik": "İlk peşinden koşuşum değil😍"},
    {"src": "assets/videos/2.mp4", "baslik": "Aşk kadınııımm"},
    {"src": "assets/videos/3.mp4", "baslik": "Kültür Bakanlığı aşkım şubesi"},
    {"src": "assets/videos/4.mp4", "baslik": "Piyasaya yön veren çift olmamız"}
  ],

  /* ---------- Anı haritası (TASLAK: gerçek konumları gir) ----------
     Konum = [enlem, boylam]. Google Maps'te yere sağ tıkla → koordinatları kopyala. */
  harita: {
    merkez: [37.84, 32.22],
    zoom: 10,
    anilar: [
      {"ad": "Ömrüm diyeceğim kadını ilk görüşüm", "tarih": "21.08.2026", "konum": [37.862342, 32.424924], "not": "Her şeyin başladığı yer 💞"},
      {"ad": "Gün batımını izlediğimiz yer", "tarih": "23.08.2026", "konum": [37.67782, 31.718925], "not": "Gökyüzü pembeydi, sen daha güzeldin 🌅"},
      {"ad": "İlk yılbaşımız", "tarih": "31.12.2026", "konum": [37.969037, 32.509902], "not": "2027'ye birlikte merhaba 🥂"}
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
    {"soru": "İlk buluşmamız hangi tarihteydi?", "secenekler": ["14 Şubat", "21 Ağustos", "1 Ocak", "21 Eylül"], "dogru": 1, "evet": "Tabii ki biliyordun 💞", "hayir": "Hmm... bunu unutmak yok! 21 Ağustos 😤"},
    {"soru": "Sana en çok nasıl seslenirim?", "secenekler": ["Hanımım", "Hanımefendi", "Arkadaşım", "Komşu"], "dogru": 0, "evet": "Hanımııııımmmm", "hayir": "Ciddi misin? Badem Şekerim tabii ki!"},
    {"soru": "Seni ne kadar seviyorum?", "secenekler": ["Çok", "Çok çok", "Sonsuz", "Ölçülemez"], "dogru": -1, "evet": "Hepsi doğru, hepsinden fazla 💗", "hayir": ""},
    {"soru": "Bu yılbaşı en çok ne istiyorum?", "secenekler": ["Yeni telefon", "Seninle olmak", "Tatil", "Uyumak"], "dogru": 1, "evet": "Seninle olmak, başka hiçbir şey değil ✨", "hayir": "Yanlış! Seninle olmak 🥺"},
    {"soru": "2027 dileğim ne?", "secenekler": ["Zengin olmak", "Seninle bir ömüürrr🥹", "Kilo vermek", "Dünya turu"], "dogru": 1, "evet": "Seninle bir ömüüürr🥹", "hayir": "Dileğim sensin: Ömrüümm 💗"}
  ],

  /* ---------- Uzun mektup (TASLAK) ---------- */
  mektup: {"baslik": "Sevgili Badem Şekerim,", 
    "paragraflar": ["21 Ağustos 2026... Takvimde sıradan bir gün gibi duruyordu ama benim için her şeyin değiştiği gün oldu. O akşam karşımda oturup gülümsediğinde, hayatıma çok özel birinin girdiğini hissetmiştim. Yanılmamışım.",
      "Seninle geçen her gün, birbirinden güzel küçük anılarla doldu. Bazen bir kahve, bazen saatlerce süren bir sohbet, bazen hiçbir şey yapmadan sadece yan yana olmak... Hepsi benim için çok kıymetli.",
      "Sen eğlencenin, neşenin, kalabalık sofraların ve güzel kutlamaların insanısın. Yılbaşını bu kadar sevmen bu yüzden belki de: insanları bir araya getiren, ışıl ışıl, umut dolu bir gece. Sen de benim hayatıma tam olarak böyle girdin.",
      "Bu site, sana olan sevgimin küçük bir köşesi. Fotoğraflarımız, anılarımız, seni sevmemin nedenleri... Hepsi burada, istediğin zaman dönüp bakabilmen için. Çünkü bu hikaye daha yeni başlıyor.",
      "Yeni yılda sana dileğim; hep gülmen, hep mutlu olman ve her yeni yıla birlikte girmemiz. Seni çok seviyorum, ömrümmmm."], "imza": "Seni hep sevecek olan, Yakışıklııınn"}
};
