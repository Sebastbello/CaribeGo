// ==========================================================================
// CARIBE GO - Dynamic Engine (ES/EN/FR, Instant Theme, Filter, Booking, WA)
// ==========================================================================

const WHATSAPP_NUMBER = "18292703972";

const SVG_ICONS = {
  moon: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  clock: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  star: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  close: `<svg class="ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
};

// Local SVG data-URI fallback generator so images NEVER render as broken icons
function createFallbackIllustration(title, subtitle) {
  const safeTitle = String(title || "Caribe Go").replace(/[<>&'"]/g, "");
  const safeSub = String(subtitle || "Punta Cana • República Dominicana").replace(/[<>&'"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0369a1"/>
        <stop offset="55%" stop-color="#0d9488"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#bg)"/>
    <circle cx="960" cy="180" r="110" fill="#fde047" opacity="0.22"/>
    <path d="M0 560 Q 300 490 600 560 T 1200 540 L 1200 800 L 0 800 Z" fill="#ffffff" opacity="0.12"/>
    <path d="M0 630 Q 360 580 720 640 T 1200 610 L 1200 800 L 0 800 Z" fill="#ffffff" opacity="0.18"/>
    <text x="80" y="380" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="#ffffff">${safeTitle}</text>
    <text x="80" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="500" fill="#e2e8f0">${safeSub}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function attachImageFallback(imgEl, title, subtitle) {
  if (!imgEl || imgEl.dataset.fallbackBound) return;
  imgEl.dataset.fallbackBound = "1";
  const applyFallback = () => {
    if (imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = "1";
    imgEl.src = createFallbackIllustration(title, subtitle);
  };
  imgEl.addEventListener("error", applyFallback);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    applyFallback();
  }
}

const TOURS_DATA = [
  {
    id: "saona-vip",
    category: "acuaticas",
    offer: "-15% OFF",
    priceOld: 94,
    price: 79,
    duration: "Full Day (9h)",
    rating: "4.9",
    reviews: 128,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Acuáticas",
      title: "Isla Saona Catamarán & Piscina Natural",
      desc: "Navegación en catamarán con barra tropical, parada en la piscina natural cristalina, almuerzo buffet frente al mar y regreso en lancha rápida."
    },
    en: {
      badge: "Water",
      title: "Saona Island Catamaran & Natural Pool",
      desc: "Catamaran cruise with open bar, stop at the crystal-clear natural pool, beachfront buffet lunch, and speedboat return."
    },
    fr: {
      badge: "Aquatique",
      title: "Île Saona en Catamaran & Piscine Naturelle",
      desc: "Croisière en catamaran avec bar ouvert, arrêt à la piscine naturelle cristalline, déjeuner buffet en bord de mer et retour en vedette."
    }
  },
  {
    id: "buggies-macao",
    category: "aventuras",
    offer: "-15% OFF",
    priceOld: 65,
    price: 55,
    duration: "Half Day (4h)",
    rating: "4.8",
    reviews: 94,
    image: "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Aventuras",
      title: "Buggies Extreme & Cenote Esmeralda",
      desc: "Ruta off-road por senderos tropicales, visita a finca orgánica dominicana y baño refrescante en cenote subterráneo."
    },
    en: {
      badge: "Adventure",
      title: "Extreme Buggies & Emerald Cenote",
      desc: "Off-road jungle trail ride, local organic farm stop, and refreshing swim inside a limestone cenote."
    },
    fr: {
      badge: "Aventure",
      title: "Buggies Extrêmes & Cénote Émeraude",
      desc: "Parcours tout-terrain dans la jungle, halte dans une ferme locale et baignade rafraîchissante dans un cénote."
    }
  },
  {
    id: "catalina-snorkel",
    category: "buceo",
    offer: "-10% OFF",
    priceOld: 110,
    price: 99,
    duration: "Full Day (8h)",
    rating: "4.9",
    reviews: 76,
    image: "https://images.unsplash.com/photo-1582967788606-a17aaf493636?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Buceo & Snorkel",
      title: "Isla Catalina Arrecife & Snorkel",
      desc: "Explora jardines de coral y vida marina vibrante en 'The Wall' con equipo profesional, guías certificados y playa privada."
    },
    en: {
      badge: "Diving & Snorkel",
      title: "Catalina Island Reef & Snorkel",
      desc: "Explore vibrant coral reefs and marine life at 'The Wall' with pro gear, certified guides, and private beach time."
    },
    fr: {
      badge: "Plongée & Snorkel",
      title: "Île Catalina Récif & Snorkeling",
      desc: "Découvrez les récifs coralliens et la faune marine à 'The Wall' avec équipement pro, guides certifiés et plage privée."
    }
  },
  {
    id: "samana-whales",
    category: "eco",
    offer: "-18% OFF",
    priceOld: 169,
    price: 139,
    duration: "Full Day (12h)",
    rating: "5.0",
    reviews: 62,
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Eco Tours",
      title: "Samaná Avistamiento de Ballenas & Cayo",
      desc: "Observación responsable de ballenas jorobadas en el santuario de Samaná y escapada a isla paradisíaca con brisa caribeña."
    },
    en: {
      badge: "Eco Tours",
      title: "Samaná Whale Watching & Cayo Escape",
      desc: "Responsible humpback whale watching in Samaná Bay plus a scenic island stop with Caribbean views."
    },
    fr: {
      badge: "Éco-Tours",
      title: "Observation des Baleines à Samaná & Cayo",
      desc: "Observation responsable des baleines à bosse dans la baie de Samaná et escale sur un îlot paradisiaque."
    }
  },
  {
    id: "santo-domingo-city",
    category: "eco",
    offer: "-10% OFF",
    priceOld: 95,
    price: 85,
    duration: "Full Day (10h)",
    rating: "4.8",
    reviews: 51,
    image: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Cultura & Eco",
      title: "Santo Domingo Zona Colonial Histórica",
      desc: "Recorrido guiado por la primera ciudad del Nuevo Mundo, calles empedradas, plazas icónicas y gastronomía tradicional."
    },
    en: {
      badge: "Culture & Eco",
      title: "Santo Domingo Colonial Zone Tour",
      desc: "Guided walk through the historic heart of the Americas, cobblestone streets, iconic plazas, and local flavors."
    },
    fr: {
      badge: "Culture & Éco",
      title: "Visite de la Zone Coloniale de Saint-Domingue",
      desc: "Balade guidée dans le cœur historique des Amériques, ruelles pavées, places emblématiques et saveurs locales."
    }
  },
  {
    id: "parasail-bavaro",
    category: "acuaticas",
    offer: "-15% OFF",
    priceOld: 80,
    price: 68,
    duration: "2 Hours",
    rating: "4.9",
    reviews: 83,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    es: {
      badge: "Acuáticas",
      title: "Parasailing Panorámico en Bávaro",
      desc: "Vuela sobre las aguas turquesas de Bávaro y Punta Cana con vistas aéreas de 360 grados y despegue seguro desde lancha."
    },
    en: {
      badge: "Water",
      title: "Bávaro Panoramic Parasailing Flight",
      desc: "Soar above Bávaro and Punta Cana turquoise waters with 360-degree views and smooth boat launch & landing."
    },
    fr: {
      badge: "Aquatique",
      title: "Vol en Parachute Ascensionnel à Bávaro",
      desc: "Survolez les eaux turquoise de Bávaro et Punta Cana avec vue à 360° et décollage/atterrissage en bateau."
    }
  }
];

const GALLERY_ITEMS = [
  {
    src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1100&q=80",
    caption: "Playa Bávaro • Arena Blanca & Turquesa"
  },
  {
    src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1100&q=80",
    caption: "Catamarán Caribeño • Atardecer Tropical"
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1100&q=80",
    caption: "Resort & Transfers • Punta Cana RD"
  },
  {
    src: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1100&q=80",
    caption: "Aventura en la Costa • Exploración RD"
  }
];

const I18N = {
  es: {
    nav_tours: "Excursiones",
    nav_media: "Videos y Galería",
    nav_about: "Nosotros",
    nav_booking: "Reservas y WhatsApp",
    nav_account: "Cuenta / Registro",
    hero_eyebrow: "OPERADOR TURÍSTICO CERTIFICADO • PUNTA CANA & BÁVARO",
    hero_title_1: "Excursiones en Punta Cana con ",
    hero_title_2: "excelencia, seguridad y confort",
    hero_sub: "Descubre las mejores experiencias del Caribe dominicano con transporte privado desde tu hotel, guías certificados y confirmación inmediata vía WhatsApp al 829-270-3972.",
    hero_cta_tours: "Explorar Excursiones",
    hero_cta_wa: "Reservar por WhatsApp",
    metric_1: "Destinos Exclusivos",
    metric_2: "Asistencia Directa",
    metric_3: "Viajeros Satisfechos",
    tours_tag: "CATÁLOGO DE EXPERIENCIAS",
    tours_desc: "Filtra por categoría o busca tu destino ideal para cotizar y reservar de inmediato con nuestro equipo.",
    filter_all: "Todos",
    filter_acuaticas: "Acuáticas",
    filter_aventuras: "Aventuras",
    filter_buceo: "Buceo & Snorkel",
    filter_eco: "Eco & Cultura",
    search_placeholder: "Buscar tour o destino...",
    btn_book: "Reservar",
    btn_details: "Ver Foto",
    media_tag: "MULTIMEDIA EN ALTA DEFINICIÓN",
    media_title: "Videos y Galería de Destinos",
    media_desc: "Explora nuestros recorridos en video y captura visual de las playas, catamaranes y reservas naturales del Caribe.",
    about_tag: "NOSOTROS & COMPROMISO",
    about_title: "Por qué viajar con CARIBE GO",
    about_desc: "Somos especialistas en turismo receptivo en República Dominicana. Coordinamos cada detalle de tu excursión con puntualidad, transporte climatizado y atención personalizada antes, durante y después de tu viaje.",
    feat_1_t: "Seguridad Certificada",
    feat_1_d: "Embarcaciones inspeccionadas, equipos homologados y guías oficiales bilingües.",
    feat_2_t: "Atención Multilingüe",
    feat_2_d: "Soporte completo en Español, Inglés y Francés para viajeros internacionales.",
    feat_3_t: "Traslado Puerta a Puerta",
    feat_3_d: "Recogida puntual en el lobby de tu resort en Bávaro, Punta Cana o Bayahíbe.",
    feat_4_t: "Confirmación Inmediata",
    feat_4_d: "Cotización transparente sin cargos ocultos y soporte directo por WhatsApp.",
    comp_tag: "GARANTÍA DE SERVICIO",
    comp_title: "Experiencia CARIBE GO frente a reservas tradicionales",
    comp_col_1: "Beneficio",
    comp_col_2: "Agencia Estándar",
    comp_col_3: "CARIBE GO",
    booking_tag: "RESERVA DIRECTA POR WHATSAPP",
    booking_title: "Cotizador de Excursiones y Confirmación",
    booking_desc: "Selecciona tu excursión, fecha y cantidad de viajeros para generar tu solicitud personalizada y enviarla directo a nuestro equipo.",
    booking_panel_title: "Detalles de tu Reserva"
  },
  en: {
    nav_tours: "Tours",
    nav_media: "Videos & Gallery",
    nav_about: "About Us",
    nav_booking: "Booking & WhatsApp",
    nav_account: "Account / Register",
    hero_eyebrow: "CERTIFIED TOUR OPERATOR • PUNTA CANA & BÁVARO",
    hero_title_1: "Punta Cana Excursions with ",
    hero_title_2: "excellence, safety & comfort",
    hero_sub: "Discover the finest Caribbean experiences with private hotel transfers, certified bilingual guides, and instant WhatsApp confirmation at 829-270-3972.",
    hero_cta_tours: "Explore Tours",
    hero_cta_wa: "Book on WhatsApp",
    metric_1: "Exclusive Routes",
    metric_2: "Direct Support",
    metric_3: "Verified Travelers",
    tours_tag: "EXPERIENCE CATALOG",
    tours_desc: "Filter by category or search your ideal destination to quote and book immediately with our concierge team.",
    filter_all: "All",
    filter_acuaticas: "Water",
    filter_aventuras: "Adventures",
    filter_buceo: "Diving & Snorkel",
    filter_eco: "Eco & Culture",
    search_placeholder: "Search tour or destination...",
    btn_book: "Book Now",
    btn_details: "View Photo",
    media_tag: "HIGH-DEFINITION MEDIA",
    media_title: "Destination Videos & Gallery",
    media_desc: "Explore our curated video showcases and high-resolution photography across Punta Cana, Saona, and Samaná.",
    about_tag: "ABOUT US & COMMITMENT",
    about_title: "Why travel with CARIBE GO",
    about_desc: "We are inbound tourism specialists in the Dominican Republic, coordinating every detail with punctual air-conditioned transport and dedicated concierge care.",
    feat_1_t: "Certified Safety",
    feat_1_d: "Inspected vessels, homologated gear, and licensed bilingual tour guides.",
    feat_2_t: "Multilingual Support",
    feat_2_d: "Full assistance in Spanish, English, and French for international guests.",
    feat_3_t: "Door-to-Door Pickup",
    feat_3_d: "Punctual lobby pickup across Bávaro, Punta Cana, Cap Cana, and Bayahíbe.",
    feat_4_t: "Instant Confirmation",
    feat_4_d: "Transparent pricing with zero hidden fees and direct WhatsApp coordination.",
    comp_tag: "SERVICE GUARANTEE",
    comp_title: "CARIBE GO advantage vs. standard bookings",
    comp_col_1: "Benefit",
    comp_col_2: "Standard Agency",
    comp_col_3: "CARIBE GO",
    booking_tag: "DIRECT WHATSAPP BOOKING",
    booking_title: "Excursion Estimator & Instant Confirmation",
    booking_desc: "Select your tour, date, and group size to generate a structured reservation request sent directly to our team.",
    booking_panel_title: "Your Reservation Details"
  },
  fr: {
    nav_tours: "Excursions",
    nav_media: "Vidéos & Galerie",
    nav_about: "À Propos",
    nav_booking: "Réservation & WhatsApp",
    nav_account: "Compte / Inscription",
    hero_eyebrow: "OPÉRATEUR TOURISTIQUE CERTIFIÉ • PUNTA CANA & BÁVARO",
    hero_title_1: "Excursions à Punta Cana avec ",
    hero_title_2: "excellence, sécurité et confort",
    hero_sub: "Découvrez les plus belles expériences des Caraïbes avec transfert privé depuis votre hôtel, guides certifiés et confirmation immédiate via WhatsApp au 829-270-3972.",
    hero_cta_tours: "Explorer les Excursions",
    hero_cta_wa: "Réserver sur WhatsApp",
    metric_1: "Itinéraires Exclusifs",
    metric_2: "Assistance Directe",
    metric_3: "Voyageurs Satisfaits",
    tours_tag: "CATALOGUE D'EXPÉRIENCES",
    tours_desc: "Filtrez par catégorie ou recherchez votre destination idéale pour obtenir un devis immédiat avec notre équipe.",
    filter_all: "Tout",
    filter_acuaticas: "Aquatique",
    filter_aventuras: "Aventures",
    filter_buceo: "Plongée & Snorkel",
    filter_eco: "Éco & Culture",
    search_placeholder: "Rechercher un tour...",
    btn_book: "Réserver",
    btn_details: "Voir Photo",
    media_tag: "MÉDIAS HAUTE DÉFINITION",
    media_title: "Vidéos & Galerie des Destinations",
    media_desc: "Découvrez nos parcours en vidéo et nos photographies haute résolution des plages et réserves naturelles des Caraïbes.",
    about_tag: "À PROPOS & ENGAGEMENT",
    about_title: "Pourquoi voyager avec CARIBE GO",
    about_desc: "Spécialistes du tourisme réceptif en République Dominicaine, nous coordonnons chaque excursion avec ponctualité, transport climatisé et assistance personnalisée.",
    feat_1_t: "Sécurité Certifiée",
    feat_1_d: "Bateaux inspectés, équipements homologués et guides officiels multilingues.",
    feat_2_t: "Assistance Multilingue",
    feat_2_d: "Support complet en espagnol, anglais et français pour nos voyageurs.",
    feat_3_t: "Transfert Porte-à-Porte",
    feat_3_d: "Prise en charge ponctuelle à la réception de votre hôtel à Bávaro et Punta Cana.",
    feat_4_t: "Confirmation Immédiate",
    feat_4_d: "Tarifs transparents sans frais cachés et suivi direct par WhatsApp.",
    comp_tag: "GARANTIE DE SERVICE",
    comp_title: "L'avantage CARIBE GO face aux réservations classiques",
    comp_col_1: "Avantage",
    comp_col_2: "Agence Standard",
    comp_col_3: "CARIBE GO",
    booking_tag: "RÉSERVATION DIRECTE WHATSAPP",
    booking_title: "Estimateur d'Excursion & Confirmation",
    booking_desc: "Choisissez votre excursion, la date et le nombre de voyageurs pour envoyer votre demande personnalisée à notre équipe.",
    booking_panel_title: "Détails de votre Réservation"
  }
};

const state = {
  lang: localStorage.getItem("cg_lang") || "es",
  theme: localStorage.getItem("cg_theme") || "light",
  category: "all",
  search: "",
  selectedTourId: TOURS_DATA[0].id,
  activeAuthTab: "register",
  users: JSON.parse(localStorage.getItem("cg_users") || "[]"),
  currentUser: JSON.parse(localStorage.getItem("cg_session") || "null")
};

// Toast notification system
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span><button type="button" aria-label="Cerrar notificación" style="display:inline-flex;align-items:center;">${SVG_ICONS.close}</button>`;
  toast.querySelector("button").addEventListener("click", () => toast.remove());
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 180);
  }, 3400);
}

// Instant Theme Handling (Zero lag, zero transition delay across all elements)
function applyTheme(theme, instant = true) {
  const root = document.documentElement;
  if (instant) {
    root.classList.add("theme-switching");
  }
  state.theme = theme === "dark" ? "dark" : "light";
  root.setAttribute("data-theme", state.theme);
  try {
    localStorage.setItem("cg_theme", state.theme);
  } catch (e) {}

  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.innerHTML = state.theme === "dark" ? SVG_ICONS.sun : SVG_ICONS.moon;
  }

  if (instant) {
    void root.offsetHeight;
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  }
}

// Language Handling
function applyLanguage(lang) {
  state.lang = I18N[lang] ? lang : "es";
  try {
    localStorage.setItem("cg_lang", state.lang);
  } catch (e) {}
  const dict = I18N[state.lang];

  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const searchInput = document.getElementById("tourSearch");
  if (searchInput) searchInput.placeholder = dict.search_placeholder;

  const langLabel = document.getElementById("langLabel");
  if (langLabel) langLabel.textContent = state.lang.toUpperCase();

  renderTours();
  populateTourSelect();
  updateWhatsAppPreview();
}

// Render Tours Grid
function renderTours() {
  const grid = document.getElementById("toursGrid");
  if (!grid) return;
  const dict = I18N[state.lang];
  const q = state.search.trim().toLowerCase();

  const filtered = TOURS_DATA.filter(tour => {
    const matchesCat = state.category === "all" || tour.category === state.category;
    const t = tour[state.lang] || tour.es;
    const matchesQuery = !q || t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="panel" style="grid-column: 1 / -1; text-align:center;">
      <p style="font-weight:700; margin-bottom:8px;">No se encontraron excursiones con ese criterio de búsqueda.</p>
      <button type="button" class="btn btn-secondary btn-sm" id="resetFiltersBtn">Mostrar todas las excursiones</button>
    </div>`;
    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.category = "all";
        state.search = "";
        document.getElementById("tourSearch").value = "";
        document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.cat === "all"));
        renderTours();
      });
    }
    return;
  }

  grid.innerHTML = filtered.map(tour => {
    const t = tour[state.lang] || tour.es;
    return `
      <article class="tour-card">
        <div class="tour-img-wrap">
          <img src="${tour.image}" alt="${t.title}" loading="lazy" data-fallback-title="${t.title}" data-fallback-sub="${t.badge} • Punta Cana">
          <span class="badge-pill">${t.badge}</span>
          ${tour.offer ? `<span class="badge-offer">${tour.offer}</span>` : ""}
        </div>
        <div class="tour-body">
          <div class="tour-meta">
            <span class="meta-inline">${SVG_ICONS.clock} ${tour.duration}</span>
            <span class="meta-inline">${SVG_ICONS.star} ${tour.rating} (${tour.reviews})</span>
          </div>
          <h3 class="tour-title">${t.title}</h3>
          <p class="tour-desc">${t.desc}</p>
          <div class="tour-footer">
            <div>
              ${tour.priceOld ? `<span class="price-old">$${tour.priceOld} USD</span>` : ""}
              <div class="price-now">$${tour.price} <span>/ pax</span></div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-secondary btn-sm" onclick="openLightbox('${tour.image}', '${t.title.replace(/'/g, "\'")}')">${dict.btn_details}</button>
              <button type="button" class="btn btn-primary btn-sm" onclick="selectTourForBooking('${tour.id}')">${dict.btn_book}</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("img[data-fallback-title]").forEach(img => {
    attachImageFallback(img, img.dataset.fallbackTitle, img.dataset.fallbackSub);
  });
}

// Render Gallery
function renderGallery() {
  const gal = document.getElementById("galleryGrid");
  if (!gal) return;
  gal.innerHTML = GALLERY_ITEMS.map(item => `
    <div class="gallery-item" onclick="openLightbox('${item.src}', '${item.caption.replace(/'/g, "\'")}')">
      <img src="${item.src}" alt="${item.caption}" loading="lazy" data-fallback-title="${item.caption}" data-fallback-sub="CARIBE GO • Galería Oficial">
      <div class="gallery-caption">${item.caption}</div>
    </div>
  `).join("");

  gal.querySelectorAll("img[data-fallback-title]").forEach(img => {
    attachImageFallback(img, img.dataset.fallbackTitle, img.dataset.fallbackSub);
  });
}

// Lightbox
function openLightbox(src, caption) {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  img.dataset.fallbackBound = "";
  img.dataset.fallbackApplied = "";
  img.src = src;
  attachImageFallback(img, caption, "CARIBE GO • Punta Cana");
  document.getElementById("lightboxCaption").textContent = caption;
  modal.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightboxModal").classList.remove("open");
}

// Booking & WhatsApp Live Preview
function populateTourSelect() {
  const select = document.getElementById("bookingTour");
  if (!select) return;
  select.innerHTML = TOURS_DATA.map(tour => {
    const t = tour[state.lang] || tour.es;
    return `<option value="${tour.id}">${t.title} ($${tour.price} USD)</option>`;
  }).join("");
  select.value = state.selectedTourId;
}

function selectTourForBooking(tourId) {
  state.selectedTourId = tourId;
  const select = document.getElementById("bookingTour");
  if (select) select.value = tourId;
  updateWhatsAppPreview();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  showToast("Excursión seleccionada en el cotizador", "success");
}

function getBookingSummary() {
  const tour = TOURS_DATA.find(item => item.id === (document.getElementById("bookingTour")?.value || state.selectedTourId)) || TOURS_DATA[0];
  const t = tour[state.lang] || tour.es;
  const guests = Math.max(1, parseInt(document.getElementById("bookingGuests")?.value || "2", 10));
  const date = document.getElementById("bookingDate")?.value || "2026-12-18";
  const hotel = (document.getElementById("bookingHotel")?.value || "Bávaro / Punta Cana Resort").trim();
  const name = (document.getElementById("bookingName")?.value || "Viajero").trim();
  const payment = document.getElementById("bookingPayment")?.value || "WhatsApp Directo (Confirmación Inmediata)";

  const subtotal = tour.price * guests;
  const discount = guests >= 4 ? Math.round(subtotal * 0.10) : 0;
  const total = subtotal - discount;

  const message =
`*CARIBE GO — SOLICITUD DE RESERVA*
• *Cliente:* ${name}
• *Excursión:* ${t.title}
• *Fecha:* ${date}
• *Viajeros:* ${guests}
• *Hotel / Recogida:* ${hotel}
• *Modalidad:* ${payment}
• *Subtotal:* $${subtotal} USD
${discount > 0 ? `• *Descuento Grupo (4+):* -$${discount} USD
` : ""}• *Total Estimado:* $${total} USD`;

  return { tour, t, guests, date, hotel, name, subtotal, discount, total, message };
}

function updateWhatsAppPreview() {
  const data = getBookingSummary();
  if (document.getElementById("sumUnitPrice")) {
    document.getElementById("sumUnitPrice").textContent = `$${data.tour.price} USD`;
    document.getElementById("sumGuests").textContent = `× ${data.guests}`;
    document.getElementById("sumDiscount").textContent = data.discount > 0 ? `-$${data.discount} USD` : "$0 USD";
    document.getElementById("sumTotal").textContent = `$${data.total} USD`;
  }
  const preview = document.getElementById("waMessagePreview");
  if (preview) preview.textContent = data.message;

  const sendLink = document.getElementById("sendWhatsAppBtn");
  if (sendLink) {
    sendLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.message)}`;
  }
}

// Account & Register Portal
function setFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function renderSessionStatus() {
  const box = document.getElementById("sessionBanner");
  if (!box) return;
  if (state.currentUser) {
    box.style.display = "flex";
    box.innerHTML = `
      <div>
        <strong>Sesión activa:</strong> ${state.currentUser.name} <span style="color:var(--text-muted);">(${state.currentUser.email})</span>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" id="logoutBtn">Cerrar sesión</button>
    `;
    document.getElementById("logoutBtn").addEventListener("click", () => {
      state.currentUser = null;
      localStorage.removeItem("cg_session");
      renderSessionStatus();
      showToast("Sesión cerrada correctamente", "info");
    });
  } else {
    box.style.display = "none";
    box.innerHTML = "";
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("regName");
  const emailInput = document.getElementById("regEmail");
  const phoneInput = document.getElementById("regPhone");
  const passInput = document.getElementById("regPass");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const phone = phoneInput.value.trim();
  const pass = passInput.value;

  let valid = true;
  setFieldError("errName", "");
  setFieldError("errEmail", "");
  setFieldError("errPhone", "");
  setFieldError("errPass", "");

  if (state.activeAuthTab === "register" && name.length < 2) {
    setFieldError("errName", "Ingresa tu nombre completo (mínimo 2 caracteres).");
    valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFieldError("errEmail", "Ingresa un correo electrónico válido.");
    valid = false;
  }

  if (state.activeAuthTab === "register" && phone.replace(/\D/g, "").length < 7) {
    setFieldError("errPhone", "Ingresa un número de teléfono o WhatsApp válido.");
    valid = false;
  }

  if (pass.length < 6) {
    setFieldError("errPass", "La contraseña debe tener al menos 6 caracteres.");
    valid = false;
  }

  if (!valid) {
    showToast("Verifica los campos marcados en el formulario", "error");
    return;
  }

  if (state.activeAuthTab === "register") {
    const newUser = { name, email, phone, createdAt: new Date().toISOString() };
    const existsIdx = state.users.findIndex(u => u.email === email);
    if (existsIdx >= 0) {
      state.users[existsIdx] = newUser;
    } else {
      state.users.push(newUser);
    }
    localStorage.setItem("cg_users", JSON.stringify(state.users));
    state.currentUser = newUser;
    localStorage.setItem("cg_session", JSON.stringify(newUser));
    renderSessionStatus();
    showToast(`Registro completado. Bienvenido, ${name}.`, "success");
    e.target.reset();
  } else {
    const found = state.users.find(u => u.email === email);
    const loggedUser = found || { name: email.split("@")[0], email, phone: "" };
    state.currentUser = loggedUser;
    localStorage.setItem("cg_session", JSON.stringify(loggedUser));
    renderSessionStatus();
    showToast(`Sesión iniciada como ${loggedUser.email}`, "success");
    e.target.reset();
  }
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(state.theme, true);
  applyLanguage(state.lang);
  renderGallery();
  populateTourSelect();
  updateWhatsAppPreview();
  renderSessionStatus();

  // Bind fallback on hero image as well
  const heroImg = document.querySelector(".hero-media img");
  if (heroImg) {
    attachImageFallback(heroImg, "CARIBE GO • Punta Cana", "Excursiones & Experiencias Exclusivas");
  }

  // Scroll Progress Bar
  window.addEventListener("scroll", () => {
    const winH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = winH > 0 ? (window.scrollY / winH) * 100 : 0;
    const bar = document.getElementById("scrollProgress");
    if (bar) bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // Instant Theme Toggle
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
    showToast(`Tema ${nextTheme === "dark" ? "oscuro" : "claro"} activado`, "info");
  });

  // Language Cycle (ES -> EN -> FR)
  document.getElementById("langToggle")?.addEventListener("click", () => {
    const order = ["es", "en", "fr"];
    const next = order[(order.indexOf(state.lang) + 1) % order.length];
    applyLanguage(next);
    showToast(`Idioma cambiado a ${next.toUpperCase()}`, "info");
  });

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  mobileBtn?.addEventListener("click", () => {
    mobileDrawer.classList.toggle("open");
  });
  mobileDrawer?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
  });

  // Category Chips
  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.category = chip.dataset.cat;
      renderTours();
    });
  });

  // Live Search
  document.getElementById("tourSearch")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderTours();
  });

  // Booking Inputs Live Sync
  ["bookingTour", "bookingGuests", "bookingDate", "bookingHotel", "bookingName", "bookingPayment"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", updateWhatsAppPreview);
    document.getElementById(id)?.addEventListener("change", updateWhatsAppPreview);
  });

  // Copy WhatsApp Message Button
  document.getElementById("copyWaBtn")?.addEventListener("click", async () => {
    const data = getBookingSummary();
    try {
      await navigator.clipboard.writeText(data.message);
      showToast("Mensaje copiado al portapapeles", "success");
    } catch {
      showToast("Listo para enviar por WhatsApp al 829-270-3972", "info");
    }
  });

  // Auth Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeAuthTab = btn.dataset.tab;
      const nameGroup = document.getElementById("nameFieldGroup");
      const phoneGroup = document.getElementById("phoneFieldGroup");
      const submitBtn = document.getElementById("authSubmitBtn");
      if (state.activeAuthTab === "register") {
        nameGroup.style.display = "flex";
        phoneGroup.style.display = "flex";
        submitBtn.textContent = "Crear Cuenta Gratis";
      } else {
        nameGroup.style.display = "none";
        phoneGroup.style.display = "none";
        submitBtn.textContent = "Iniciar Sesión";
      }
    });
  });

  // Auth Form Submit
  document.getElementById("authForm")?.addEventListener("submit", handleAuthSubmit);

  // Lightbox Close
  document.getElementById("closeLightboxBtn")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxModal")?.addEventListener("click", (e) => {
    if (e.target.id === "lightboxModal") closeLightbox();
  });
});
