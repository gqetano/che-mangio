// =============================================================
//  DATI DELLA MAPPA  —  questo è l'unico file da modificare
// =============================================================
//  BLOGGERS: un oggetto per ogni food blogger.
//  PLACES:   un oggetto per ogni locale. "blogger" = id del blogger.
//
//  Categorie valide: colazione, pranzo, cena, aperitivo,
//                    street-food, gelato, dolci, caffe
//
//  sample: true  => dato d'esempio, NON ancora verificato con i video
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
  {
    id: "demo2",
    name: "Blogger demo",
    handle: "@esempio",
    city: "Roma",
    instagram: "https://www.instagram.com/",
    color: "#2E86AB",
    bio: "Blogger finto, serve solo a mostrare la selezione multipla.",
    demo: true,
  },
];

window.PLACES = [
  // ---- Tomas (DATI D'ESEMPIO: sostituire con i locali dei suoi video) ----
  { blogger: "tomas", name: "Sant'Eustachio Il Caffè", category: "caffe", address: "Piazza di S. Eustachio 82", lat: 41.89826, lng: 12.47543, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Antico Forno Roscioli", category: "colazione", address: "Via dei Chiavari 34", lat: 41.89448, lng: 12.47372, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Pasticceria Regoli", category: "colazione", address: "Via dello Statuto 60", lat: 41.89462, lng: 12.50358, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Sciascia Caffè 1919", category: "colazione", address: "Via Fabio Massimo 80/A", lat: 41.90832, lng: 12.46213, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Pizzarium Bonci", category: "street-food", address: "Via della Meloria 43", lat: 41.90659, lng: 12.44663, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Trapizzino Testaccio", category: "street-food", address: "Via Giovanni Branca 88", lat: 41.87862, lng: 12.47521, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Mercato di Testaccio", category: "pranzo", address: "Via Lorenzo Ghiberti", lat: 41.87686, lng: 12.47497, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Supplì Roma", category: "street-food", address: "Via di S. Francesco a Ripa 137", lat: 41.88782, lng: 12.47043, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Da Enzo al 29", category: "cena", address: "Via dei Vascellari 29", lat: 41.88853, lng: 12.47745, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Armando al Pantheon", category: "pranzo", address: "Salita de' Crescenzi 31", lat: 41.89912, lng: 12.47633, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Salumeria Roscioli", category: "cena", address: "Via dei Giubbonari 21", lat: 41.89372, lng: 12.47342, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Forno Campo de' Fiori", category: "street-food", address: "Campo de' Fiori 22", lat: 41.89566, lng: 12.47205, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Gelateria del Teatro", category: "gelato", address: "Via dei Coronari 65", lat: 41.90028, lng: 12.46998, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Giolitti", category: "gelato", address: "Via degli Uffici del Vicario 40", lat: 41.90098, lng: 12.47781, video: "", year: 2023, sample: true, adv: true },
  { blogger: "tomas", name: "Pastificio Guerra", category: "pranzo", address: "Via della Croce 8", lat: 41.90597, lng: 12.47903, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Ai Tre Scalini", category: "aperitivo", address: "Via Panisperna 251", lat: 41.89603, lng: 12.49072, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Freni e Frizioni", category: "aperitivo", address: "Via del Politeama 4", lat: 41.89101, lng: 12.46971, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Bar del Fico", category: "aperitivo", address: "Piazza del Fico 26", lat: 41.89958, lng: 12.47061, video: "", year: 2024, sample: true },
  { blogger: "tomas", name: "Barnum Café", category: "colazione", address: "Via del Pellegrino 87", lat: 41.89627, lng: 12.47028, video: "", year: 2023, sample: true },
  { blogger: "tomas", name: "Pasticceria Andreotti", category: "dolci", address: "Via Ostiense 54/B", lat: 41.87393, lng: 12.48238, video: "", year: 2024, sample: true },

  // ---- Blogger demo (finto) ----
  { blogger: "demo2", name: "Bonci Panificio", category: "colazione", address: "Via Trionfale 36", lat: 41.91003, lng: 12.45285, video: "", year: 2024, sample: true },
  { blogger: "demo2", name: "Mercato Trionfale", category: "pranzo", address: "Via Andrea Doria 41", lat: 41.90848, lng: 12.44896, video: "", year: 2024, sample: true },
  { blogger: "demo2", name: "Fatamorgana Monti", category: "gelato", address: "Piazza degli Zingari 5", lat: 41.89548, lng: 12.49268, video: "", year: 2024, sample: true },
  { blogger: "demo2", name: "Roscioli Caffè", category: "colazione", address: "Piazza B. Cairoli 16", lat: 41.89414, lng: 12.47454, video: "", year: 2024, sample: true },
  { blogger: "demo2", name: "Da Cesare al Casaletto", category: "cena", address: "Via del Casaletto 45", lat: 41.86993, lng: 12.43911, video: "", year: 2024, sample: true },
];
