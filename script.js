// ---------- Language switch (EN / IT) ----------
// Every translatable element in the HTML has a data-i18n="key" attribute.
// The text written in the HTML is the English default.

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About us",
    "nav.services": "Services",
    "nav.reviews": "Reviews",
    "nav.book": "Book",     "nav.book": "Book",
    "hero.eyebrow": "Milan apartment",
    "hero.text": "An entire, light-filled apartment in Milan, all to yourselves. Two bedrooms, room for four, and the city on your doorstep.",
    "hero.badge1": "2 bedrooms",
    "hero.badge2": "Sleeps 4",     "hero.badge2": "Sleeps 4",     "hero.badge3": "Entire apartment",
    "cta.whatsapp": "Ask us on WhatsApp",
    "cta.check": "Check availability",
    "wa.message": "Hello CasaMia! We would like to check availability.", "photo.living": "Living area",
    "photo.kitchen": "Kitchen",
    "photo.bedroom": "Bedroom",
    "photo.balcony": "Balcony",
    "photo.bedroom1": "First bedroom",
    "photo.bedroom2": "Second bedroom",
    "photo.bathroom": "Bathroom",
     "concept.eyebrow": "Your home in Milan",
    "concept.title1": "A little nest,",
    "concept.title2": "all of it yours.",
    "concept.p1": "CasaMia is not a hotel room and not a shared flat. It is a whole apartment that is yours for as long as you stay: your own keys, your own kitchen, your own balcony over the city.",
    "concept.p2": "Close the door behind you and it feels like coming home, only in Milan, between the Navigli and the universities."
  },
  it: {
    "nav.home": "Home",
    "nav.about": "Chi siamo",
    "nav.services": "Servizi",
    "nav.reviews": "Recensioni",
    "nav.book": "Prenota",     "nav.book": "Prenota",
    "hero.eyebrow": "Appartamento a Milano",
    "hero.text": "Un appartamento intero e luminoso a Milano, tutto per voi. Due camere da letto, posto per quattro e la città a due passi.",
    "hero.badge1": "2 camere da letto",
    "hero.badge2": "4 posti letto",     "hero.badge2": "4 posti letto",     "hero.badge3": "Appartamento intero", 
    "cta.whatsapp": "Scrivici su WhatsApp",
    "cta.check": "Verifica disponibilità",
    "wa.message": "Ciao CasaMia! Vorremmo verificare la disponibilità.",  "photo.living": "Zona giorno",
    "photo.kitchen": "Cucina",
    "photo.bedroom": "Camera da letto",
    "photo.balcony": "Balcone",
    "photo.bedroom1": "Prima camera",
    "photo.bedroom2": "Seconda camera",
    "photo.bathroom": "Bagno",
     "concept.title1": "Un piccolo rifugio,",
    "concept.title2": "tutto per te.",
    "concept.p1": "CasaMia non è una camera d'albergo e non è un appartamento condiviso. È una casa intera che è tua per tutto il tempo del soggiorno: le tue chiavi, la tua cucina, il tuo balcone sulla città.",
    "concept.p2": "Chiudi la porta alle tue spalle e ti senti a casa, solo che sei a Milano, tra i Navigli e le università."
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
    // Update every WhatsApp link with the message in the chosen language
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = "https://wa.me/393925213921?text=" +
      encodeURIComponent(translations[lang]["wa.message"]);
  });

  // The button shows the language you can switch TO
  const button = document.getElementById("lang-toggle");
  button.textContent = lang === "en" ? "IT" : "EN";

  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // storage not available: the site still works
  }
}

document.getElementById("lang-toggle").addEventListener("click", function () {
  const current = document.documentElement.lang;
  setLanguage(current === "en" ? "it" : "en");
});

// Restore the language chosen on a previous visit
let saved = "en";
try {
  saved = localStorage.getItem("lang") || "en";
} catch (e) {}
setLanguage(saved);