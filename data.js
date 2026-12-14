// =============================================================
//  DATI DELLA MAPPA  —  questo è l'unico file da modificare
// =============================================================
//  BLOGGERS: un oggetto per ogni food blogger.
//  PLACES:   un oggetto per ogni locale. "blogger" = id del blogger.
//
//  Categorie valide: colazione, pranzo, cena, aperitivo,
//                    street-food, gelato, dolci, caffe
//
//                   del blogger. Toglilo quando hai controllato.
//  adv: true     => il video era una collaborazione/ADV.
//
//  Per aggiungere un locale senza scrivere coordinate a mano,
//  apri admin.html: cerchi l'indirizzo, clicchi, copi la riga.
// =============================================================

window.BLOGGERS = [
  {
    id: "tomas",
    name: "Tomas Hill",
    handle: "@tomassshill",
    city: "Roma",
    instagram: "https://www.instagram.com/tomassshill/",
    color: "#E4572E",
    bio: "Colazioni, street food e posti veri per mangiare a Roma.",
  },
];

window.PLACES = [
  // ---- Tomas: locali veri dai suoi reel ----
  { blogger: "tomas", name: "Santi Sebastiano e Valentino", category: "colazione", address: "Via Tirso 107", lat: 41.91666, lng: 12.50086, video: "https://www.instagram.com/reel/DgzkhAlxIkB/", year: 2026, note: "Forno · sede storica" },
  { blogger: "tomas", name: "Santi Sebastiano e Valentino", category: "colazione", address: "Via Numanzia 6", lat: 41.87415, lng: 12.51147, video: "https://www.instagram.com/reel/DgzkhAlxIkB/", year: 2026, note: "Forno · nuova sede Appio Latino" },


];
