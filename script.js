// ---------- Language switch (EN / IT) ----------
// Every translatable element in the HTML has a data-i18n="key" attribute.
// The text written in the HTML is the English default.

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About us",
    "nav.services": "Services",
    "nav.reviews": "Reviews",
    "nav.book": "Book"
  },
  it: {
    "nav.home": "Home",
    "nav.about": "Chi siamo",
    "nav.services": "Servizi",
    "nav.reviews": "Recensioni",
    "nav.book": "Prenota"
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