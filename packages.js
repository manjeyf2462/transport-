// ============================================================
//  GLOBALTRACK — BASE DE DONNÉES DES COLIS
//  Ajoutez / modifiez vos colis ici OU utilisez admin.html
// ============================================================

var PACKAGES = {

  "MLK243RDC": {
    tracking: "MLK243RDC",
    status: "En transit — Dédouanement en cours",
    stepIndex: 3,
    origin: "Istanbul, Turquie",
    destination: "Lubumbashi, RDC",
    transport: "Sea Freight (Bateau)",
    eta: "20 jours (29 Mai 2026)",
    item: "Véhicule RAV4",
    weight: "1 499 kg (Voiture RAV4)",
    vessel: "FIH",
    amount: "1 650 USD",
    recipient: {
      name: "Mwilambwe Lusaka Daniel",
      phone: "+243993382670",
      pays: "RDC",
      ville: "Lubumbashi",
      adresse: "AV/Sila Simba, Q/Taba Congo, C/Kampemba"
    },
    timeline: [
      { event: "Commande confirmée", date: "09 Mai 2026", done: true },
      { event: "Colis pris en charge à Istanbul", date: "09 Mai 2026", done: true },
      { event: "Départ depuis le port d'Istanbul", date: "09 Mai 2026", done: true },
      { event: "En transit — Mer Méditerranée", date: "12 Mai 2026", done: true },
      { event: "Dédouanement en cours", date: "14 Mai 2026", done: false },
      { event: "Arrivée prévue au port de Dar es Salaam", date: "25 Mai 2026", done: false },
      { event: "Acheminement vers Lubumbashi", date: "27 Mai 2026", done: false },
      { event: "Livraison au destinataire", date: "Prévue le 29 Mai 2026", done: false }
    ]
  },

  "JOE243": {
    tracking: "JOE243",
    status: "En transit",
    stepIndex: 2,
    origin: "Istanbul",
    destination: "Congo Kinshasa",
    transport: "Air Freight",
    eta: "4 jours",
    item: "Colis standard",
    weight: "0,17 kg",
    vessel: "FIH",
    amount: "—",
    recipient: {
      name: "—",
      phone: "—",
      pays: "RDC",
      ville: "Kinshasa",
      adresse: "—"
    },
    timeline: [
      { event: "Shipment picked up in Istanbul", date: "11 Mai 2026", done: true },
      { event: "Departed from Istanbul Airport (IST)", date: "11 Mai 2026", done: true },
      { event: "En transit", date: "12 Mai 2026", done: false },
      { event: "Livraison prévue", date: "15 Mai 2026", done: false }
    ]
  }

  // Ajoutez d'autres colis ici en suivant le même format...
};
