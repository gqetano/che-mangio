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
//  hours: orari DI QUELLA SEDE (non quelli di Google se mischia le sedi).
//    7 voci da lunedì a domenica: "chiuso", "7:30-15" oppure
//    "12-15, 19-23" (più fasce). Dopo mezzanotte: "19-1:30".
//  hoursChecked: quando li hai controllati, es. "dic 2026".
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
  // ---- DEMO: creator e locali di prova (demo: true), da togliere prima del lancio ----
  {"id": "demo-giulia", "name": "Giulia Forchetta", "handle": "@giulia.forchetta.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Pasta e trattorie (creator di prova)", "demo": true},
  {"id": "demo-marco", "name": "Marco Morso", "handle": "@marco.morso.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Street food (creator di prova)", "demo": true},
  {"id": "demo-sara", "name": "Sara Spuntino", "handle": "@sara.spuntino.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Colazioni (creator di prova)", "demo": true},
  {"id": "demo-luca", "name": "Luca Lievito", "handle": "@luca.lievito.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Pizza e forni (creator di prova)", "demo": true},
  {"id": "demo-chiara", "name": "Chiara Cucchiaio", "handle": "@chiara.cucchiaio.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Dolci (creator di prova)", "demo": true},
  {"id": "demo-davide", "name": "Davide Brindisi", "handle": "@davide.brindisi.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Aperitivi (creator di prova)", "demo": true},
  {"id": "demo-elena", "name": "Elena Gelata", "handle": "@elena.gelata.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Gelato (creator di prova)", "demo": true},
  {"id": "demo-paolo", "name": "Paolo Padella", "handle": "@paolo.padella.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Cene (creator di prova)", "demo": true},
  {"id": "demo-marta", "name": "Marta Moka", "handle": "@marta.moka.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Caffè (creator di prova)", "demo": true},
  {"id": "demo-andrea", "name": "Andrea Assaggio", "handle": "@andrea.assaggio.demo", "city": "Roma", "instagram": "https://www.instagram.com/", "color": "#555555", "bio": "Un po' di tutto (creator di prova)", "demo": true},
];

window.PLACES = [
  // ---- Tomas: ultimi aggiunti ----
  { blogger: "tomas", name: "Libera Pasticceria Caffetteria", category: "colazione", address: "Via Luigi Tosti 54", lat: 41.87296, lng: 12.51924, video: "https://www.instagram.com/reel/Dd_NtKDI6P2/", year: 2026, note: "Pasticceria a base vegetale · Appio Latino",
    hours: ["chiuso", "chiuso", "chiuso", "9:30-19:30", "9:30-19:30", "9:30-19:30", "9:30-15"], hoursChecked: "dic 2026" },
  // ---- Tomas: locali veri dai suoi reel ----
  { blogger: "tomas", name: "Santi Sebastiano e Valentino", category: "colazione", address: "Via Tirso 107", lat: 41.91666, lng: 12.50086, video: "https://www.instagram.com/reel/DgzkhAlxIkB/", year: 2026, note: "Forno · sede storica",
    hours: ["7:30-15", "7:30-23", "7:30-23", "7:30-23", "7:30-23", "7:30-23", "8-15"], hoursChecked: "dic 2026" },
  { blogger: "tomas", name: "Santi Sebastiano e Valentino", category: "colazione", address: "Via Numanzia 6", lat: 41.87415, lng: 12.51147, video: "https://www.instagram.com/reel/DgzkhAlxIkB/", year: 2026, note: "Forno · nuova sede Appio Latino",
    hours: ["chiuso", "7-15", "7-15", "7-15", "7-15", "7-15", "7-15"], hoursChecked: "dic 2026" },
  // ---- DEMO: locali di prova (demo: true), da togliere prima del lancio ----
  {"blogger": "demo-giulia", "name": "Forno La Piazzetta", "category": "pranzo", "address": "Largo di Prova 7", "lat": 41.87862, "lng": 12.49251, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-giulia", "name": "Bar Lupa", "category": "colazione", "address": "Via Immaginaria 55", "lat": 41.87796, "lng": 12.49458, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-giulia", "name": "Gelateria del Ponte", "category": "pranzo", "address": "Via Esempio 6", "lat": 41.90283, "lng": 12.46432, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marco", "name": "Enoteca Sette Sale", "category": "street-food", "address": "Via Esempio 14", "lat": 41.90408, "lng": 12.49972, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marco", "name": "Osteria Il Cortile", "category": "street-food", "address": "Via dei Prova 80", "lat": 41.8853, "lng": 12.50263, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marco", "name": "Friggitoria del Gatto", "category": "pranzo", "address": "Vicolo Demo 39", "lat": 41.88742, "lng": 12.46758, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-sara", "name": "Caffè Vecchia Roma", "category": "colazione", "address": "Piazza Finta 37", "lat": 41.90545, "lng": 12.46012, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-sara", "name": "Gelateria del Ponte", "category": "pranzo", "address": "Via Esempio 6", "lat": 41.90283, "lng": 12.46432, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-sara", "name": "Enoteca Sette Sale", "category": "street-food", "address": "Via Esempio 14", "lat": 41.90408, "lng": 12.49972, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-sara", "name": "Osteria Monti Bassi", "category": "colazione", "address": "Via Immaginaria 102", "lat": 41.91877, "lng": 12.47696, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-sara", "name": "Friggitoria del Gatto", "category": "colazione", "address": "Via dei Prova 108", "lat": 41.87968, "lng": 12.4739, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-luca", "name": "Osteria Il Cortile", "category": "street-food", "address": "Via dei Prova 80", "lat": 41.8853, "lng": 12.50263, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-luca", "name": "Pasticceria Al Vicolo", "category": "gelato", "address": "Largo di Prova 50", "lat": 41.91935, "lng": 12.47929, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-luca", "name": "Bar Lupa", "category": "colazione", "address": "Via Immaginaria 55", "lat": 41.87796, "lng": 12.49458, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Osteria Il Cortile", "category": "street-food", "address": "Via dei Prova 80", "lat": 41.8853, "lng": 12.50263, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Enoteca Sette Sale", "category": "street-food", "address": "Via Esempio 14", "lat": 41.90408, "lng": 12.49972, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Pasticceria Lupa", "category": "dolci", "address": "Via Esempio 58", "lat": 41.89508, "lng": 12.47445, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Enoteca Al Vicolo", "category": "dolci", "address": "Largo di Prova 54", "lat": 41.92432, "lng": 12.50279, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Osteria Sora Pina", "category": "cena", "address": "Via Esempio 30", "lat": 41.90793, "lng": 12.45584, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-chiara", "name": "Bottega Sora Pina", "category": "colazione", "address": "Piazza Finta 69", "lat": 41.89346, "lng": 12.49464, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Enoteca La Piazzetta", "category": "aperitivo", "address": "Piazza Finta 52", "lat": 41.89471, "lng": 12.48871, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Enoteca Sette Sale", "category": "street-food", "address": "Via Esempio 14", "lat": 41.90408, "lng": 12.49972, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Osteria Tre Archi", "category": "aperitivo", "address": "Via Immaginaria 7", "lat": 41.88012, "lng": 12.49467, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Friggitoria del Ponte", "category": "aperitivo", "address": "Via dei Prova 112", "lat": 41.8854, "lng": 12.48134, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Friggitoria Tre Archi", "category": "caffe", "address": "Piazza Finta 16", "lat": 41.88077, "lng": 12.48916, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-davide", "name": "Osteria Sora Pina", "category": "cena", "address": "Via dei Prova 96", "lat": 41.89213, "lng": 12.47353, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-elena", "name": "Enoteca Tre Archi", "category": "gelato", "address": "Via Esempio 89", "lat": 41.90216, "lng": 12.45689, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-elena", "name": "Osteria Vecchia Roma", "category": "gelato", "address": "Vicolo Demo 67", "lat": 41.89333, "lng": 12.46669, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-elena", "name": "Friggitoria dei Fiori", "category": "gelato", "address": "Via Esempio 105", "lat": 41.89503, "lng": 12.51123, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-paolo", "name": "Bottega del Ponte", "category": "caffe", "address": "Vicolo Demo 61", "lat": 41.88796, "lng": 12.50348, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-paolo", "name": "Caffè Tre Archi", "category": "cena", "address": "Via dei Prova 29", "lat": 41.88011, "lng": 12.48791, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-paolo", "name": "Friggitoria del Ponte", "category": "cena", "address": "Piazza Finta 117", "lat": 41.90765, "lng": 12.51098, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-paolo", "name": "Gelateria Vecchia Roma", "category": "cena", "address": "Via Esempio 62", "lat": 41.91945, "lng": 12.48537, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-paolo", "name": "Gelateria Vecchia Roma", "category": "cena", "address": "Via dei Prova 93", "lat": 41.88294, "lng": 12.52452, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Forno Il Cortile", "category": "caffe", "address": "Via Immaginaria 61", "lat": 41.90786, "lng": 12.47953, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Forno La Piazzetta", "category": "pranzo", "address": "Largo di Prova 7", "lat": 41.87862, "lng": 12.49251, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Osteria Monti Bassi", "category": "caffe", "address": "Largo di Prova 120", "lat": 41.88196, "lng": 12.52406, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Bottega Al Vicolo", "category": "caffe", "address": "Via Esempio 38", "lat": 41.90006, "lng": 12.50846, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Forno del Ponte", "category": "dolci", "address": "Largo di Prova 46", "lat": 41.91989, "lng": 12.50137, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-marta", "name": "Enoteca Sora Pina", "category": "caffe", "address": "Via Immaginaria 20", "lat": 41.90118, "lng": 12.45631, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-andrea", "name": "Forno Sora Pina", "category": "colazione", "address": "Via Esempio 61", "lat": 41.90596, "lng": 12.46342, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-andrea", "name": "Enoteca Monti Bassi", "category": "colazione", "address": "Via Immaginaria 62", "lat": 41.91421, "lng": 12.46243, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-andrea", "name": "Trattoria del Ponte", "category": "pranzo", "address": "Via dei Prova 65", "lat": 41.89761, "lng": 12.45695, "video": "", "year": 2026, "demo": true},
  {"blogger": "demo-andrea", "name": "Friggitoria Monti Bassi", "category": "caffe", "address": "Via Immaginaria 66", "lat": 41.88497, "lng": 12.4744, "video": "", "year": 2026, "demo": true},


];
