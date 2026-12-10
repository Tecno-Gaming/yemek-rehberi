/* YENİ YEMEK EKLEMEK İÇİN: aşağıdaki listede bir { ... }, bloğunu kopyala,
   yapıştır ve içini değiştir. Başka hiçbir dosyaya dokunmana gerek yok.
   id: adreste kullanılır (küçük harf, boşluksuz, Türkçe karakter yok). */
const YEMEKLER = [
{
  id: "keskek",
  ad: "Keşkek",
  bolge: "Anadolu",
  ozet: "Buğday ve et, saatlerce pişer; tek bir lokmada bütün bir köy toplanır.",
  renk: "#1f2a1d", vurgu: "#e6c36e",
  rozetler: ["UNESCO Somut Olmayan Kültürel Miras (2011)", "Pişirme: 4–6 saat"],
  giris: [
    "Keşkek, kabuğu soyulmuş ve dövülmüş buğdayın et ile uzun süre pişirilmesiyle yapılan geleneksel bir Türk yemeğidir. Pişince buğday ve et birbirine karışır, lifli, yoğun ve doyurucu bir kıvam alır.",
    "Yemeğin asıl yapıldığı yer mutfaktan çok meydandır: düğünlerde, bayramlarda, kurban ve mevlitlerde büyük kazanlarda pişirilir, herkese ikram edilir."
  ],
  alinti: "Keşkek yalnızca yenen bir yemek değil, birlikte yapılan bir törendir.",
  tarifNot: "Köy düğünlerinde kazanla yapılır; bu ölçüler yaklaşık 4–5 kişilik ev versiyonudur.",
  malzemeler: [
    ["Keşkeklik (dövme) buğday", "2 su bardağı"],
    ["Kemikli kuzu veya dana eti", "500 g"],
    ["Soğan", "1 adet"],
    ["Su", "8–9 su bardağı"],
    ["Tuz", "1 tatlı kaşığı"],
    ["Tereyağı (üzeri için)", "3 yemek kaşığı"],
    ["Pul biber", "1 tatlı kaşığı"]
  ],
  adimlar: [
    ["Buğdayı ıslat", "Buğdayı yıka ve bir gece soğuk suda beklet. Sabah süzüp tekrar yıka."],
    ["Eti haşla", "Eti, soğanla birlikte tencerede örtecek kadar suyla kısık ateşte yumuşayana kadar haşla. Köpüğünü al."],
    ["Buğdayı ekle", "Buğdayı ve gerekirse sıcak su ekle. Kapağı kapatıp çok kısık ateşte 3–4 saat pişir, ara ara karıştır."],
    ["Dövme zamanı", "Et kemiğinden ayrılınca kemikleri çıkar. Tahta kaşıkla veya el blenderiyle, buğday ve et birbirine karışıp lif lif olana kadar ez. Tuzunu ekle."],
    ["Yağını yak", "Tereyağını pul biberle eritip keşkeğin üzerine gezdir."]
  ],
  hikayeBaslik: "Bir yemekten fazlası",
  hikayeGiris: "2011’de UNESCO, “Keşkek Geleneği”ni İnsanlığın Somut Olmayan Kültürel Mirası Temsili Listesi’ne aldı. Önemi, yemeğin kendisi kadar hazırlanış töreninde yatıyor.",
  hikaye: [
    ["Birlikte hazırlanır", "Mahalle ve akrabalar buğdayı ayıklamak, odun getirmek ve kazanı başında beklemek için toplanır."],
    ["Ritimle dövülür", "Bazı yörelerde keşkek, uzun tahta tokmaklarla ve türkü eşliğinde dövülür; bu bölüm başlı başına bir gösteri sayılır."],
    ["Paylaşılarak yenir", "Yemek, davetliden komşuya kadar herkese ikram edilir; sofrada kimse dışarıda kalmaz."]
  ],
  servis: [
    ["Sıcak ve yağlı", "Keşkek en iyi sıcakken, üzerinde pul biberli tereyağıyla yenir. Yanına yoğurt ve turşu çok yakışır."],
    ["Küçük ipuçları", "Kemikli et kullanmak yemeğin lezzetini ve lifli yapısını artırır. Su azalırsa sıcak su ekle; soğuk su pişmeyi bozar."]
  ]
},
{
  id: "kayseri-mantisi",
  ad: "Kayseri Mantısı",
  bolge: "İç Anadolu",
  ozet: "Fındık büyüklüğünde, yoğurtlu, tereyağlı, sabırla katlanan bir Kayseri klasiği.",
  renk: "#3a1f2d", vurgu: "#f2b8a2",
  rozetler: ["Hazırlık: 1,5 saat", "Pişirme: 15 dakika"],
  giris: [
    "Mantı, ince açılmış hamurun içine az miktarda kıymalı harç konup katlanmasıyla yapılan bir yemektir. Kayseri mantısı bunun en küçük ve en titiz hâlidir.",
    "Haşlanan mantılar sarımsaklı yoğurtla, üzerine pul biberli tereyağı gezdirilerek servis edilir."
  ],
  alinti: "Mantı, hamuru açmak kadar sabrı da açmaktır.",
  tarifNot: "Yaklaşık 4 kişilik. Küçük küçük kesip katlamak zaman alır, birkaç kişiyle yapmak işi kolaylaştırır.",
  malzemeler: [
    ["Un", "2,5 su bardağı"],
    ["Yumurta", "1 adet"],
    ["Tuz (hamur için)", "1/2 tatlı kaşığı"],
    ["Kıyma", "200 g"],
    ["Soğan (rendelenmiş)", "1 küçük"],
    ["Yoğurt", "1 büyük kase"],
    ["Sarımsak", "2 diş"],
    ["Tereyağı", "2 yemek kaşığı"],
    ["Pul biber, nane", "1’er tatlı kaşığı"]
  ],
  adimlar: [
    ["Hamuru yoğur", "Un, yumurta, tuz ve az suyla sert bir hamur yoğur. 30 dakika dinlendir."],
    ["Harcı hazırla", "Kıyma, rendelenmiş soğan, tuz ve karabiberi karıştır."],
    ["Aç ve kes", "Hamuru çok ince aç, 2 cm’lik kareler kes. Her karenin ortasına az harç koy."],
    ["Katla", "Köşeleri birleştirip uçlarını sıkıca kapat."],
    ["Haşla ve servis et", "Tuzlu kaynar suda yüzene kadar pişir. Sarımsaklı yoğurtla servis et, üzerine pul biberli tereyağı ve nane ekle."]
  ],
  hikayeBaslik: "Neden Kayseri?",
  hikayeGiris: "Mantı, Orta Asya’dan Anadolu’ya uzanan bir yemek ailesine ait. Kayseri ise onu en ince işçilikle yapmasıyla bilinir.",
  hikaye: [
    ["Küçüklük işçiliktir", "Geleneksel anlatıya göre iyi mantı, bir kaşığa çok sayıda sığacak kadar küçük olur."],
    ["Yoğurt şart", "Mantının serinliği ve sıcaklığı yoğurt ile tereyağı arasındaki zıtlıktan gelir."],
    ["Evin işi", "Mantı çoğunlukla ev kadınlarının bir araya gelip birlikte yaptığı bir hazırlıktır."]
  ],
  servis: [
    ["Sıcak servis", "Yoğurdu mantıya servisten hemen önce ekle, mantı sıcak kalsın."],
    ["Küçük ipuçları", "Yağı bir tavada hafifçe köpürtüp pul biberi ocaktan alınca ekle; biber yanmasın."]
  ]
},
{
  id: "menemen",
  ad: "Menemen",
  bolge: "Türkiye geneli",
  ozet: "Domates, biber ve yumurta. Kahvaltının en çok tartışılan tek tavası.",
  renk: "#7a2414", vurgu: "#ffd27a",
  rozetler: ["Hazırlık: 10 dakika", "Pişirme: 15 dakika"],
  giris: [
    "Menemen, tereyağında veya zeytinyağında pişirilen sivri biber ve domatesin üzerine yumurta kırılarak yapılan bir kahvaltılık yemektir. Kısa sürede pişer ve tavasıyla servis edilir.",
    "Soğanlı mı soğansız mı olacağı yıllardır bitmeyen bir tartışmadır; ikisi de yapılır."
  ],
  alinti: "Menemen yemeğin kendisinden çok, tavanın etrafındaki sohbetle bilinir.",
  tarifNot: "2 kişilik. Tadı için tavayı iyi ısıt, domatesi ve biberi hızlı pişir.",
  malzemeler: [
    ["Yumurta", "3–4 adet"],
    ["Domates", "3 orta boy"],
    ["Sivri biber", "3–4 adet"],
    ["Tereyağı veya zeytinyağı", "2 yemek kaşığı"],
    ["Soğan (isteğe bağlı)", "1 küçük"],
    ["Tuz, karabiber", "Damak tadına"]
  ],
  adimlar: [
    ["Biberi kavur", "Yağı tavada ısıt, doğranmış biberi (ve soğanı) birkaç dakika kavur."],
    ["Domatesi ekle", "Küp doğranmış domatesi ekle, suyunu çekene kadar pişir."],
    ["Yumurtayı kır", "Yumurtaları doğrudan tavaya kır, tuz ve karabiber ekle."],
    ["Hafifçe karıştır", "Çok karıştırmadan, yumurta yarı akışkan kalırken ocaktan al."]
  ],
  hikayeBaslik: "Menemen hakkında",
  hikayeGiris: "Adı büyük olasılıkla İzmir’in Menemen ilçesinden geliyor, ancak yemek bugün Türkiye’nin her yerinde yapılır.",
  hikaye: [
    ["Soğan tartışması", "Bir tarafa göre menemen soğansız olur, diğerine göre soğan şart. Ortak payda: sıcakken yenmeli."],
    ["Tavada yenir", "Menemen çoğunlukla servis tabağına değil, tavasının içinden ekmekle yenir."],
    ["Çok yönlü", "Yöreye göre peynir, sucuk veya pastırma da eklenir."]
  ],
  servis: [
    ["Ekmekle", "Sıcak ekmek ve çay en klasik eşlikçidir."],
    ["Küçük ipuçları", "Domatesin kabuğunu soyarsan daha pürüzsüz bir sonuç alırsın; yumurta tavadan alındıktan sonra da pişmeye devam eder."]
  ]
}
];
