const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const langButtons = document.querySelectorAll(".lang-btn");
const i18nNodes = document.querySelectorAll("[data-i18n]");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
const galleryItems = document.querySelectorAll(".gallery-item");
const revealNodes = document.querySelectorAll(".reveal");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function runDoorIntro() {
  if (!document.body || sessionStorage.getItem("treviso_intro_seen") === "1") return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const intro = document.createElement("div");
  intro.className = "intro-door";
  intro.innerHTML = `
    <div class="intro-door__panel intro-door__panel--left"></div>
    <div class="intro-door__panel intro-door__panel--right"></div>
    <div class="intro-door__particles" aria-hidden="true"></div>
    <div class="intro-door__center">
      <img src="assets/logo-treviso.png" alt="Treviso Hotel">
    </div>
  `;

  const particlesWrap = intro.querySelector(".intro-door__particles");
  if (particlesWrap) {
    for (let i = 0; i < 22; i += 1) {
      const dot = document.createElement("span");
      dot.className = "intro-door__particle";
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 100}%`;
      dot.style.animationDelay = `${Math.random() * 1.2}s`;
      dot.style.animationDuration = `${1.3 + Math.random() * 1.6}s`;
      particlesWrap.appendChild(dot);
    }
  }

  document.body.appendChild(intro);
  document.body.classList.add("has-intro-lock");

  const start = () => {
    if (reduceMotion) {
      intro.remove();
      document.body.classList.remove("has-intro-lock");
      sessionStorage.setItem("treviso_intro_seen", "1");
      return;
    }

    requestAnimationFrame(() => intro.classList.add("is-opening"));
    setTimeout(() => {
      intro.classList.add("is-hidden");
      document.body.classList.remove("has-intro-lock");
      sessionStorage.setItem("treviso_intro_seen", "1");
      setTimeout(() => intro.remove(), 500);
    }, 1800);
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.finally(start);
  } else {
    setTimeout(start, 100);
  }
}

runDoorIntro();

const dictionary = {
  fr: {
    nav_hotel: "L'hotel",
    nav_rooms: "Chambres",
    nav_gallery: "Galerie",
    nav_rates: "Tarifs",
    nav_contact: "Contact",
    hero_eyebrow: "Luxury private day hotel",
    hero_title: "Bienvenue à l'Hôtel Treviso",
    hero_text: "DISCRÉTION, CHARME ET VOLUPTÉ",
    hero_cta_book: "Reserver maintenant",
    hero_cta_visit: "Visiter les chambres",
    hotel_eyebrow: "L'hotel",
    hotel_title: "Une adresse historique, renovee dans un esprit palace prive",
    hotel_card1_title: "Atmosphere feutree",
    hotel_card1_text: "C'est derriere la facade d'une belle maison bourgeoise du quartier Louise, un des endroits les plus chics et les plus populaires de Bruxelles, que se niche le Treviso Hotel. Depuis plus de 40 ans, il est un lieu charge d'histoire dont les murs ont ete les temoins anonymes des recits les plus passionnes et les plus evocateurs des nombreux couples qui y ont trouve refuge.",
    hotel_card2_title: "Service conciergerie",
    hotel_card2_text: "Plus qu'un simple lieu de rencontre, le Treviso Hotel est bien plus qu'un hotel de jour, il est un espace de vie pour se poser, un concept qui permet de rompre avec la routine et ses contraintes. Le Treviso Hotel est un lieu privilegie pour s'offrir une occasion ludique d'agrementer ou pimenter sa vie intime, un endroit cosy et raffine ou l'on se retrouve pour une heure ou pour quelques heures, en journee comme en soiree.",
    rooms_eyebrow: "Les chambres",
    rooms_title: "Trois experiences signatures",
    room1_title: "Chambres Privilege",
    room1_text: "6 chambres climatisees, lit king size boxspring et salle de bain privative.",
    room2_title: "Chambre Jacuzzi",
    room2_text: "Jacuzzi 2 personnes, litterie premium, chambre climatisee.",
    room3_title: "Chambre Boudoir",
    room3_text: "Univers sensuel et mobilier haut de gamme pour une parenthese unique.",
    gallery_eyebrow: "Galerie immersive",
    gallery_title: "Plongez dans l'atmosphere Treviso",
    concept_card1_title: "Discretion, rapidite, simplicite",
    concept_card1_text: "Reservation par telephone. Paiement en especes ou via Payconiq. Etablissement gay friendly. Les visites sans reservation sont possibles selon disponibilite.",
    concept_card2_title: "Conditions & flexibilite",
    concept_card2_text: "Chambres prevues pour 2 personnes. Supplement de 20 EUR par personne supplementaire. Prolongation possible: +20 EUR/heure.",
    rates_eyebrow: "Horaires & Tarifs",
    rates_title: "Informations pratiques",
    hours_title: "Horaires",
    hours_text1: "Lundi a samedi: 10h00 - 23h00.",
    hours_text3: "Du lundi au vendredi: 10h00 - 00h00. Le samedi: 12h00 - 20h00.",
    hours_text2: "En fevrier, ouverture le dimanche de 10h00 a 00h00.",
    hours_note: "L'heure de fermeture correspond a la derniere admission.",
    hours_text4: "Derniere admission: 22h00 en semaine et 20h00 le samedi.",
    rates_rooms_title: "Tarifs chambres",
    rate_privilege: "Privilege: 85 EUR / 2h - 90 EUR / 3h - 95 EUR / 4h",
    rate_jacuzzi: "Jacuzzi: 105 EUR / 3h",
    rate_boudoir: "Boudoir: 110 EUR / 3h",
    rates_note: "Duree: Privilege (2h/3h/4h), Jacuzzi et Boudoir (3h). Prolongation: +20 EUR/heure.",
    rates_note2: "Chambres prevues pour 2 personnes. +20 EUR par personne supplementaire.",
    offers_title: "Formules",
    offer_1: "Privilege 3h + Moet & Chandon 75cl: 150 EUR",
    offer_2: "Privilege 3h + Cava Hola 75cl: 115 EUR",
    offer_note: "Carte boissons disponible en chambre.",
    bank_info: "Paiement de reservation possible par virement: BE65 0019 4532 5296 (Fortis).",
    contact_eyebrow: "Contact",
    contact_title: "Votre moment d'exception commence ici",
    contact_addr: "32, rue de la Longue Haie, 1050 Bruxelles (Quartier Louise)",
    contact_note: "Reservations par telephone uniquement (pas de SMS / WhatsApp / e-mail).",
    parking_title: "Parkings proches:",
    parking_1: "Parking Concorde (150m), rue de la Concorde, 1050 Bruxelles",
    parking_2: "Parking Stefanie-Louise (300m), avenue Louise 83a, 1050 Bruxelles",
    parking_cta_text: "Consultez les cartes et l'emplacement precis sur la page Horaires et Tarifs.",
    parking_cta_btn: "Voir les parkings",
    float_book: "Reserver",
    footer_top: "Retour en haut"
  },
  en: {
    nav_hotel: "Hotel",
    nav_rooms: "Rooms",
    nav_gallery: "Gallery",
    nav_rates: "Rates",
    nav_contact: "Contact",
    hero_eyebrow: "Luxury private day hotel",
    hero_title: "Welcome to Treviso Hotel",
    hero_text: "DISCRETION, CHARM AND VOLUPTUOUSNESS",
    hero_cta_book: "Book now",
    hero_cta_visit: "Visit rooms",
    hotel_eyebrow: "Hotel",
    hotel_title: "A historic address, renovated in a private palace spirit",
    hotel_card1_title: "Cosy atmosphere",
    hotel_card1_text: "Behind the facade of a beautiful bourgeois house in the Louise district, one of the chicest and most popular areas of Brussels, lies Treviso Hotel. For more than 40 years, it has been a place full of history, whose walls have been the anonymous witnesses of the most passionate and evocative stories of the many couples who found refuge there.",
    hotel_card2_title: "Concierge service",
    hotel_card2_text: "More than a simple meeting place, Treviso Hotel is much more than a day hotel: it is a living space to pause, a concept that helps break routine and its constraints. Treviso Hotel is a privileged place to offer yourself a playful opportunity to enhance or spice up your intimate life, a cosy and refined place where you can meet for one hour or for a few hours, by day as well as by night.",
    rooms_eyebrow: "Rooms",
    rooms_title: "Three signature experiences",
    room1_title: "Privilege Rooms",
    room1_text: "6 air-conditioned rooms with king-size boxspring bed and private bathroom.",
    room2_title: "Jacuzzi Room",
    room2_text: "2-person Jacuzzi, premium bedding and air conditioning.",
    room3_title: "Boudoir Room",
    room3_text: "Sensual universe and high-end furniture for a unique escape.",
    gallery_eyebrow: "Immersive gallery",
    gallery_title: "Dive into the Treviso atmosphere",
    concept_card1_title: "Discretion, speed, simplicity",
    concept_card1_text: "Booking by phone. Payment in cash or via Payconiq. Gay friendly establishment. Walk-in visits are possible depending on availability.",
    concept_card2_title: "Conditions & flexibility",
    concept_card2_text: "Rooms are intended for 2 people. Supplement of 20 EUR per additional person. Extension possible: +20 EUR/hour.",
    rates_eyebrow: "Schedules & rates",
    rates_title: "Practical information",
    hours_title: "Schedules",
    hours_text1: "Monday to Saturday: 10:00 - 23:00.",
    hours_text3: "Monday to Friday: 10:00 - 00:00. Saturday: 12:00 - 20:00.",
    hours_text2: "In February, also open on Sundays from 10:00 to midnight.",
    hours_note: "Closing time refers to the last admission.",
    hours_text4: "Last admission: 22:00 on weekdays and 20:00 on Saturdays.",
    rates_rooms_title: "Room rates",
    rate_privilege: "Privilege: 85 EUR / 2h - 90 EUR / 3h - 95 EUR / 4h",
    rate_jacuzzi: "Jacuzzi: 105 EUR / 3h",
    rate_boudoir: "Boudoir: 110 EUR / 3h",
    rates_note: "Duration: Privilege (2h/3h/4h), Jacuzzi and Boudoir (3h). Extension: +20 EUR/hour.",
    rates_note2: "Rooms are for 2 people. +20 EUR per extra guest.",
    offers_title: "Packages",
    offer_1: "Privilege 3h + Moet & Chandon 75cl: 150 EUR",
    offer_2: "Privilege 3h + Cava Hola 75cl: 115 EUR",
    offer_note: "Drinks menu available in the room.",
    bank_info: "Reservation payment possible by bank transfer: BE65 0019 4532 5296 (Fortis).",
    contact_eyebrow: "Contact",
    contact_title: "Your exceptional moment starts here",
    contact_addr: "32 rue de la Longue Haie, 1050 Brussels (Louise district)",
    contact_note: "Reservations by phone only (no SMS / WhatsApp / e-mail).",
    parking_title: "Nearby parking:",
    parking_1: "Parking Concorde (150m), rue de la Concorde, 1050 Brussels",
    parking_2: "Parking Stefanie-Louise (300m), avenue Louise 83a, 1050 Brussels",
    parking_cta_text: "See maps and exact location on the Schedules & Rates page.",
    parking_cta_btn: "View parking",
    float_book: "Book",
    footer_top: "Back to top"
  },
  nl: {
    nav_hotel: "Hotel",
    nav_rooms: "Kamers",
    nav_gallery: "Galerij",
    nav_rates: "Tarieven",
    nav_contact: "Contact",
    hero_eyebrow: "Luxe prive daghotel",
    hero_title: "Welkom bij Treviso Hotel",
    hero_text: "DISCRETIE, CHARME EN WELLUST",
    hero_cta_book: "Nu reserveren",
    hero_cta_visit: "Kamers bezoeken",
    hotel_eyebrow: "Het hotel",
    hotel_title: "Een historisch adres, gerenoveerd in een private-palace stijl",
    hotel_card1_title: "Sfeervolle elegantie",
    hotel_card1_text: "Achter de gevel van een mooi burgerhuis in de Louizawijk, een van de chicste en populairste wijken van Brussel, ligt Treviso Hotel. Al meer dan 40 jaar is het een plek vol geschiedenis, waarvan de muren de anonieme getuigen waren van de meest passionele en veelzeggende verhalen van de vele koppels die er een toevlucht vonden.",
    hotel_card2_title: "Conciergeservice",
    hotel_card2_text: "Meer dan een eenvoudige ontmoetingsplek is Treviso Hotel veel meer dan een daghotel: het is een leefruimte om te pauzeren, een concept dat helpt om te breken met routine en beperkingen. Treviso Hotel is een bevoorrechte plek om jezelf een speelse gelegenheid te bieden om je intieme leven te verrijken of pittiger te maken, een gezellige en verfijnde plek waar je elkaar ontmoet voor een uur of voor enkele uren, overdag en 's avonds.",
    rooms_eyebrow: "Kamers",
    rooms_title: "Drie signature-ervaringen",
    room1_title: "Privilege kamers",
    room1_text: "6 kamers met airco, kingsize boxspring en prive badkamer.",
    room2_title: "Jacuzzi kamer",
    room2_text: "Jacuzzi voor 2 personen, premium beddengoed en airco.",
    room3_title: "Boudoir kamer",
    room3_text: "Sensuele sfeer en hoogwaardig meubilair voor een unieke beleving.",
    gallery_eyebrow: "Immersieve galerij",
    gallery_title: "Ontdek de Treviso sfeer",
    concept_card1_title: "Discretie, snelheid, eenvoud",
    concept_card1_text: "Reservatie per telefoon. Betaling contant of via Payconiq. Gay friendly etablissement. Bezoeken zonder reservatie zijn mogelijk volgens beschikbaarheid.",
    concept_card2_title: "Voorwaarden & flexibiliteit",
    concept_card2_text: "Kamers voorzien voor 2 personen. Toeslag van 20 EUR per extra persoon. Verlenging mogelijk: +20 EUR/uur.",
    rates_eyebrow: "Uren & tarieven",
    rates_title: "Praktische info",
    hours_title: "Openingsuren",
    hours_text1: "Maandag tot zaterdag: 10:00 - 23:00.",
    hours_text3: "Maandag tot vrijdag: 10:00 - 00:00. Zaterdag: 12:00 - 20:00.",
    hours_text2: "In februari ook open op zondag van 10:00 tot 00:00.",
    hours_note: "Sluitingsuur is het uur van laatste toegang.",
    hours_text4: "Laatste toegang: 22:00 op weekdagen en 20:00 op zaterdag.",
    rates_rooms_title: "Kamertarieven",
    rate_privilege: "Privilege: 85 EUR / 2u - 90 EUR / 3u - 95 EUR / 4u",
    rate_jacuzzi: "Jacuzzi: 105 EUR / 3u",
    rate_boudoir: "Boudoir: 110 EUR / 3u",
    rates_note: "Duur: Privilege (2u/3u/4u), Jacuzzi en Boudoir (3u). Verlenging: +20 EUR/uur.",
    rates_note2: "Kamers zijn voorzien voor 2 personen. +20 EUR per extra persoon.",
    offers_title: "Formules",
    offer_1: "Privilege 3u + Moet & Chandon 75cl: 150 EUR",
    offer_2: "Privilege 3u + Cava Hola 75cl: 115 EUR",
    offer_note: "Drankenkaart beschikbaar op de kamer.",
    bank_info: "Betaling van reservatie mogelijk via overschrijving: BE65 0019 4532 5296 (Fortis).",
    contact_eyebrow: "Contact",
    contact_title: "Jouw uitzonderlijk moment begint hier",
    contact_addr: "Langehaagstraat 32, 1050 Brussel (Louizawijk)",
    contact_note: "Reservatie enkel telefonisch (geen sms / WhatsApp / e-mail).",
    parking_title: "Parkeren in de buurt:",
    parking_1: "Parking Concorde (150m), Concordestraat, 1050 Brussel",
    parking_2: "Parking Stefanie-Louise (300m), Louizalaan 83a, 1050 Brussel",
    parking_cta_text: "Bekijk kaarten en exacte locatie op de pagina Uren & tarieven.",
    parking_cta_btn: "Bekijk parking",
    float_book: "Reserveer",
    footer_top: "Terug naar boven"
  }
};

function setLanguage(lang) {
  const selected = dictionary[lang] || dictionary.fr;
  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (selected[key]) node.textContent = selected[key];
  });

  langButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));
  document.documentElement.lang = lang;
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage("fr");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );
  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => node.classList.add("visible"));
}

if (lightbox && lightboxImage && lightboxClose) {
  const gallerySources = Array.from(galleryItems)
    .map((item) => item.dataset.full)
    .filter(Boolean);
  let currentIndex = 0;

  const prevButton = document.createElement("button");
  prevButton.className = "lightbox-nav lightbox-prev";
  prevButton.setAttribute("aria-label", "Image precedente");
  prevButton.textContent = "<";

  const nextButton = document.createElement("button");
  nextButton.className = "lightbox-nav lightbox-next";
  nextButton.setAttribute("aria-label", "Image suivante");
  nextButton.textContent = ">";

  const showImageAt = (index) => {
    if (!gallerySources.length) return;
    const normalized = (index + gallerySources.length) % gallerySources.length;
    currentIndex = normalized;
    lightboxImage.src = gallerySources[currentIndex];
  };

  if (gallerySources.length > 1) {
    lightbox.appendChild(prevButton);
    lightbox.appendChild(nextButton);
    prevButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showImageAt(currentIndex - 1);
    });
    nextButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showImageAt(currentIndex + 1);
    });
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      showImageAt(index);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft" && lightbox.classList.contains("open")) showImageAt(currentIndex - 1);
    if (event.key === "ArrowRight" && lightbox.classList.contains("open")) showImageAt(currentIndex + 1);
  });
}

const filterButtons = document.querySelectorAll("[data-filter-group]");

if (filterButtons.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.filterGroup;
      const value = button.dataset.filterValue;
      if (!group || !value) return;

      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((btn) => {
        btn.classList.toggle("is-active", btn === button);
      });

      const container = document.querySelector(`[data-filter-container="${group}"]`);
      if (!container) return;

      container.querySelectorAll("[data-filter-item]").forEach((item) => {
        const itemValue = item.dataset.filterItem;
        const match = value === "all" || itemValue === value;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });
}

