const NBH_LANG_KEY = "nbh-lang";
const NBH_THEME_KEY = "nbh-theme";

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About Us",
    "nav.products": "Products",
    "nav.contact": "Contact",
    "nav.helpCenter": "Help Center",
    "nav.faq": "F.A.Q.",
    "nav.sendRequest": "Send Request",
    "nav.latestNews": "Latest News",
    "nav.contactUs": "Contact Us",
    "topbar.global": "Global auto spare parts sourcing and supply",
    "topbar.contact": "Contact NBH International FZ LLC",
    "topbar.about": "NBH International FZ LLC | Auto spare parts sourcing and supply",
    "topbar.faq": "NBH International help center",
    "topbar.catalog": "NBH International spare parts catalog",
    "topbar.news": "Global auto spare parts sourcing and supply",
    "theme.toggle": "Toggle light and dark mode",
    "lang.label": "Language",
    "footer.tagline": "Professional sourcing and supply of auto spare parts and accessories for global buyers.",
    "footer.catalogs": "Catalogs",
    "footer.company": "Company",
    "footer.help": "Help Center",
    "footer.contact": "Contact",
    "footer.japanese": "Japanese Parts",
    "footer.european": "European Parts",
    "footer.american": "American Parts",
    "footer.offroad": "4x4 Accessories",
    "footer.aboutUs": "About Us",
    "footer.rights": "© 2026 NBH International FZ LLC. All rights reserved.",
    "footer.uae": "United Arab Emirates",
    "contact.address": "FDRK4307, Compass Building, Al Shohada Road, AL Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates",
    "footer.followUs": "Follow Us",
    "footer.ctaEyebrow": "Ready to order?",
    "footer.ctaTitle": "Get a fast quote on genuine auto spare parts",
    "float.whatsapp": "Chat on WhatsApp",
    "btn.sendInquiry": "Send Inquiry",
    "btn.sendRequest": "Send Request",
    "btn.requestQuote": "Request Quote",
    "btn.sending": "Sending...",
    "btn.sent": "Sent",
    "btn.prepareInquiry": "Prepare Inquiry",
    "btn.exploreCatalogs": "Explore Catalogs",
    "btn.requestPartsQuote": "Request Parts Quote",
    "btn.selectCatalog": "Select Catalog",
    "btn.requestThisPart": "Request This Part",
    "btn.search": "Search",
    "form.name": "Name",
    "form.phone": "Phone / WhatsApp",
    "form.email": "Email",
    "form.country": "Country",
    "form.selectCountry": "Select country",
    "form.brand": "Car Brand",
    "form.model": "Model / Year",
    "form.vin": "VIN / Chassis Number",
    "form.part": "Part / OEM Number",
    "form.partType": "Part Type",
    "form.preference": "Supply Preference",
    "form.message": "Requirement Details",
    "form.urgency": "Urgency",
    "form.details": "Parts Details",
    "form.note": "Your request is sent to info@nbhinternational.com. A confirmation email will be sent to your inbox.",
    "form.sending": "Sending your inquiry to NBH International...",
    "form.success": "Thank you. Your inquiry has been sent. Please check your email for a confirmation.",
    "form.error": "Unable to send inquiry. Please try again.",
    "catalog.title": "Catalogs",
    "catalog.searchPlaceholder": "Search by VIN, Partnumber or Part name...",
    "catalog.interchanges": "Interchanges",
    "catalog.inquiryCart": "Inquiry Cart",
    "catalog.cart": "Cart",
    "hero.title": "Largest database of Auto Spare Parts and Accessories",
    "hero.support": "Inquiry support",
    "hero.matching": "Part matching",
    "hero.shipping": "Shipping support",
    "quote.eyebrow": "Request Quote",
    "quote.title": "Send your parts requirement to NBH.",
    "quote.text": "Share part details, vehicle information, OEM number or VIN/chassis number. The sales team can confirm availability and pricing.",
    "quote.tipTitle": "For faster response include:",
    "quote.tipText": "Car make, model, year, engine, VIN/chassis number, part photos, quantity, delivery country.",
    "news.eyebrow": "Latest News",
    "news.title": "New arrivals and product updates",
    "products.eyebrow": "Sample Catalog",
    "products.title": "Popular spare parts and accessories",
    "products.text": "These sample listings show how the catalog can look before adding the full product database.",
    "supply.eyebrow": "Global Supply",
    "supply.title": "Reliable sourcing, shipping and delivery worldwide.",
    "supply.text": "NBH International supports buyers with genuine parts, OEM number matching, and export-focused spare parts supply.",
    "brands.eyebrow": "Parts Catalogs",
    "brands.title": "Quick catalog selection",
    "brands.text": "Switch between OEM, truck, motorcycle, Catcar, and common catalogs before sending your part request.",
    "contact.hero.eyebrow": "Contact Us",
    "contact.hero.title": "Send your spare parts inquiry to NBH International.",
    "contact.hero.text": "Share the vehicle brand, model year, VIN or chassis number, OEM part number, quantity, and delivery country. Complete details help us prepare a faster and more accurate response.",
    "contact.reach.eyebrow": "Reach Our Team",
    "contact.reach.title": "Use the channel that works best for your request.",
    "contact.reach.text": "For the fastest response, include photos of the part, VIN plate, OEM number, and the delivery destination. Our team can review availability for genuine and OEM options.",
    "contact.email": "Email",
    "contact.phone": "Phone / WhatsApp",
    "contact.location": "Location",
    "contact.support": "Support",
    "contact.supportText": "Genuine parts inquiries",
    "contact.proof.collection": "Inquiry collection",
    "contact.proof.export": "Export",
    "contact.before.eyebrow": "Before You Send",
    "contact.before.title": "Details that help us quote correctly.",
    "contact.before.oem": "OEM Number",
    "contact.before.oemText": "Add the part number if available to reduce matching time and avoid fitment mistakes.",
    "contact.before.vehicle": "Vehicle Details",
    "contact.before.vehicleText": "Share brand, model, year, engine, VIN or chassis number, and market specification.",
    "contact.before.delivery": "Delivery Country",
    "contact.before.deliveryText": "Mention the destination and quantity so export and shipping options can be reviewed.",
    "about.hero.eyebrow": "About NBH International",
    "about.hero.title": "Reliable auto spare parts sourcing from the UAE to global buyers.",
    "about.hero.text": "NBH International FZ LLC supports workshops, traders, fleets, and export customers with genuine spare parts for Japanese, European, American, Korean, luxury, truck, and 4x4 vehicles.",
    "about.proof.oem": "Number matching support",
    "about.proof.uae": "Export-focused sourcing",
    "about.proof.global": "Delivery coordination",
    "about.story.eyebrow": "Who We Are",
    "about.story.title": "Built for accurate inquiries, fast sourcing, and dependable supply.",
    "about.story.lead": "Our workflow is designed around the details that matter in spare parts trading: VIN, chassis number, OEM part number, model year, brand, quantity, and delivery country.",
    "about.story.p1": "NBH International works as a sourcing partner for customers who need the right parts identified and supplied with clear availability, pricing, and delivery guidance. We help customers compare genuine and OEM options so they can choose the best fit for urgency and quality requirements.",
    "about.story.p2": "From passenger cars to trucks, motorcycles, and 4x4 accessories, the company website is structured to make brand selection and inquiry submission simple for buyers across different markets.",
    "about.handle.eyebrow": "What We Handle",
    "about.handle.title": "Parts supply coverage for major vehicle families.",
    "about.handle.passenger": "Passenger Vehicles",
    "about.handle.passengerText": "Japanese, European, American, Korean, luxury, and performance car spare parts.",
    "about.handle.trucks": "Trucks and Fleets",
    "about.handle.trucksText": "Heavy-duty vehicle parts, fleet maintenance requirements, and export orders.",
    "about.handle.accessories": "Accessories and Body Parts",
    "about.handle.accessoriesText": "Lighting, service items, body kits, wheels, off-road accessories, and common catalog items.",
    "about.standards.eyebrow": "Our Standards",
    "about.standards.title": "Clear information before every quote.",
    "about.standards.fitment": "Correct Fitment",
    "about.standards.fitmentText": "Requests are checked against vehicle details and part numbers wherever possible.",
    "about.standards.sourcing": "Global Sourcing",
    "about.standards.sourcingText": "Support for local UAE supply and export-focused customer requirements.",
    "about.standards.response": "Fast Response",
    "about.standards.responseText": "Complete inquiries help the sales team reply with availability and options faster.",
    "about.standards.support": "Customer Support",
    "about.standards.supportText": "Communication by email, phone, or WhatsApp for parts requests and follow-up.",
    "faq.eyebrow": "F.A.Q.",
    "faq.title": "Common questions before sending a request.",
    "faq.text": "Complete vehicle and part details help the team confirm fitment, availability, pricing, and delivery options faster.",
    "faq.q1": "What details should I send for a spare parts quote?",
    "faq.a1": "Please share the vehicle brand, model, year, VIN or chassis number, OEM part number if available, quantity, photos of the part, and delivery country.",
    "faq.q2": "Can NBH help if I do not know the OEM part number?",
    "faq.a2": "Yes. Send the VIN or chassis number, model details, and part photos. The team can use those details to help identify the correct part.",
    "faq.q3": "Do you supply genuine and OEM parts?",
    "faq.a3": "NBH can support genuine and OEM options depending on availability, urgency, and customer requirements.",
    "faq.q4": "Which vehicle categories do you support?",
    "faq.a4": "We support Japanese, European, American, Korean, luxury, 4x4, truck, motorcycle, service, body, lighting, and accessory part inquiries.",
    "faq.q5": "Can you help with export or delivery outside the UAE?",
    "faq.a5": "Yes. Share your delivery country and quantity so the team can review sourcing and delivery coordination options.",
    "faq.q6": "Where do I send a request?",
    "faq.a6": "Use the Help Center dropdown and choose Send Request, or open the Contact page and complete the inquiry form.",
    "news.page.title": "New arrivals and product updates",
    "news.page.text": "Follow the latest spare parts arrivals from NBH International FZ LLC and send an inquiry for availability.",
    "modal.success": "Request sent successfully.",
    "modal.error": "Request could not be sent.",
    "modal.successText": "your request for {brand} parts has been sent to info@nbhinternational.com. Please check your email for a confirmation.",
    "products.requestQuote": "Request Quote",
    "title.home": "NBH International FZ LLC | Auto Spare Parts & Accessories",
    "title.contact": "Contact Us | NBH International FZ LLC",
    "title.about": "About Us | NBH International FZ LLC",
    "title.faq": "F.A.Q. | NBH International FZ LLC",
    "title.news": "Latest News | NBH International FZ LLC",
    "title.catalog": "Catalogs | NBH International FZ LLC",
    "title.category": "Category Catalog | NBH International FZ LLC"
  },
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.products": "Produits",
    "nav.contact": "Contact",
    "nav.helpCenter": "Centre d'aide",
    "nav.faq": "F.A.Q.",
    "nav.sendRequest": "Envoyer une demande",
    "nav.latestNews": "Actualités",
    "nav.contactUs": "Nous contacter",
    "topbar.global": "Approvisionnement mondial en pièces détachées automobiles",
    "topbar.contact": "Contactez NBH International FZ LLC",
    "topbar.about": "NBH International FZ LLC | Approvisionnement en pièces détachées",
    "topbar.faq": "Centre d'aide NBH International",
    "topbar.catalog": "Catalogue de pièces NBH International",
    "topbar.news": "Approvisionnement mondial en pièces détachées automobiles",
    "theme.toggle": "Basculer entre mode clair et sombre",
    "lang.label": "Langue",
    "footer.tagline": "Approvisionnement professionnel en pièces détachées et accessoires automobiles pour les acheteurs internationaux.",
    "footer.catalogs": "Catalogues",
    "footer.company": "Entreprise",
    "footer.help": "Centre d'aide",
    "footer.contact": "Contact",
    "footer.japanese": "Pièces japonaises",
    "footer.european": "Pièces européennes",
    "footer.american": "Pièces américaines",
    "footer.offroad": "Accessoires 4x4",
    "footer.aboutUs": "À propos",
    "footer.rights": "© 2026 NBH International FZ LLC. Tous droits réservés.",
    "footer.uae": "Émirats arabes unis",
    "contact.address": "FDRK4307, Compass Building, Al Shohada Road, zone industrielle AL Hamra-FZ, Ras Al Khaimah, Émirats arabes unis",
    "footer.followUs": "Suivez-nous",
    "footer.ctaEyebrow": "Prêt à commander ?",
    "footer.ctaTitle": "Obtenez un devis rapide pour pièces d'origine et OEM",
    "float.whatsapp": "Discuter sur WhatsApp",
    "btn.sendInquiry": "Envoyer la demande",
    "btn.sendRequest": "Envoyer la demande",
    "btn.requestQuote": "Demander un devis",
    "btn.sending": "Envoi...",
    "btn.sent": "Envoyé",
    "btn.prepareInquiry": "Préparer la demande",
    "btn.exploreCatalogs": "Explorer les catalogues",
    "btn.requestPartsQuote": "Demander un devis",
    "btn.selectCatalog": "Choisir un catalogue",
    "btn.requestThisPart": "Demander cette pièce",
    "btn.search": "Rechercher",
    "form.name": "Nom",
    "form.phone": "Téléphone / WhatsApp",
    "form.email": "E-mail",
    "form.country": "Pays",
    "form.selectCountry": "Sélectionner un pays",
    "form.brand": "Marque du véhicule",
    "form.model": "Modèle / Année",
    "form.vin": "N° VIN / Châssis",
    "form.part": "Pièce / N° OEM",
    "form.partType": "Type de pièce",
    "form.preference": "Préférence d'approvisionnement",
    "form.message": "Détails de la demande",
    "form.urgency": "Urgence",
    "form.details": "Détails des pièces",
    "form.note": "Votre demande est envoyée à info@nbhinternational.com. Un e-mail de confirmation vous sera envoyé.",
    "form.sending": "Envoi de votre demande à NBH International...",
    "form.success": "Merci. Votre demande a été envoyée. Veuillez vérifier votre e-mail pour la confirmation.",
    "form.error": "Impossible d'envoyer la demande. Veuillez réessayer.",
    "catalog.title": "Catalogues",
    "catalog.searchPlaceholder": "Rechercher par VIN, numéro de pièce ou nom...",
    "catalog.interchanges": "Équivalences",
    "catalog.inquiryCart": "Panier de demande",
    "catalog.cart": "Panier",
    "hero.title": "La plus grande base de données de pièces détachées et accessoires auto",
    "hero.support": "Support demandes",
    "hero.matching": "Correspondance pièces",
    "hero.shipping": "Support expédition",
    "quote.eyebrow": "Demande de devis",
    "quote.title": "Envoyez votre besoin en pièces à NBH.",
    "quote.text": "Indiquez les détails de la pièce, les informations du véhicule, le numéro OEM ou le VIN/châssis. L'équipe commerciale confirmera la disponibilité et le prix.",
    "quote.tipTitle": "Pour une réponse plus rapide, incluez :",
    "quote.tipText": "Marque, modèle, année, moteur, VIN/châssis, photos de la pièce, quantité, pays de livraison.",
    "news.eyebrow": "Actualités",
    "news.title": "Nouveautés et mises à jour produits",
    "products.eyebrow": "Catalogue exemple",
    "products.title": "Pièces détachées et accessoires populaires",
    "products.text": "Ces exemples montrent à quoi peut ressembler le catalogue avant l'ajout de la base complète.",
    "supply.eyebrow": "Approvisionnement mondial",
    "supply.title": "Approvisionnement, expédition et livraison fiables dans le monde entier.",
    "supply.text": "NBH International accompagne les acheteurs avec des pièces d'origine, la correspondance OEM et un approvisionnement orienté export.",
    "brands.eyebrow": "Catalogues de pièces",
    "brands.title": "Sélection rapide de catalogue",
    "brands.text": "Basculez entre catalogues OEM, poids lourds, moto, Catcar et communs avant d'envoyer votre demande.",
    "contact.hero.eyebrow": "Contactez-nous",
    "contact.hero.title": "Envoyez votre demande de pièces détachées à NBH International.",
    "contact.hero.text": "Indiquez la marque, l'année du modèle, le VIN ou numéro de châssis, le numéro OEM, la quantité et le pays de livraison. Des informations complètes permettent une réponse plus rapide et précise.",
    "contact.reach.eyebrow": "Joindre notre équipe",
    "contact.reach.title": "Utilisez le canal le plus pratique pour votre demande.",
    "contact.reach.text": "Pour une réponse plus rapide, incluez des photos de la pièce, la plaque VIN, le numéro OEM et la destination de livraison. Notre équipe peut vérifier la disponibilité des pièces d'origine et OEM.",
    "contact.email": "E-mail",
    "contact.phone": "Téléphone / WhatsApp",
    "contact.location": "Localisation",
    "contact.support": "Support",
    "contact.supportText": "Demandes pièces d'origine",
    "contact.proof.collection": "Collecte des demandes",
    "contact.proof.export": "Export",
    "contact.before.eyebrow": "Avant d'envoyer",
    "contact.before.title": "Les détails qui nous aident à établir un devis précis.",
    "contact.before.oem": "Numéro OEM",
    "contact.before.oemText": "Ajoutez le numéro de pièce si disponible pour réduire le temps de correspondance et éviter les erreurs d'ajustement.",
    "contact.before.vehicle": "Détails du véhicule",
    "contact.before.vehicleText": "Indiquez marque, modèle, année, moteur, VIN ou numéro de châssis et spécification du marché.",
    "contact.before.delivery": "Pays de livraison",
    "contact.before.deliveryText": "Mentionnez la destination et la quantité pour que les options d'export et d'expédition puissent être étudiées.",
    "about.hero.eyebrow": "À propos de NBH International",
    "about.hero.title": "Approvisionnement fiable en pièces détachées depuis les EAU vers le monde.",
    "about.hero.text": "NBH International FZ LLC accompagne ateliers, négociants, flottes et clients export avec des pièces d'origine pour véhicules japonais, européens, américains, coréens, luxe, poids lourds et 4x4.",
    "about.proof.oem": "Support de correspondance OEM",
    "about.proof.uae": "Approvisionnement orienté export",
    "about.proof.global": "Coordination de livraison",
    "about.story.eyebrow": "Qui nous sommes",
    "about.story.title": "Conçu pour des demandes précises, un sourcing rapide et un approvisionnement fiable.",
    "about.story.lead": "Notre processus repose sur les détails essentiels du commerce de pièces détachées : VIN, numéro de châssis, numéro OEM, année du modèle, marque, quantité et pays de livraison.",
    "about.story.p1": "NBH International agit comme partenaire d'approvisionnement pour les clients qui ont besoin d'identifier et de fournir les bonnes pièces avec une disponibilité, un prix et des conseils de livraison clairs. Nous aidons à comparer les options d'origine et OEM selon l'urgence et les exigences de qualité.",
    "about.story.p2": "Des voitures particulières aux poids lourds, motos et accessoires 4x4, le site est structuré pour simplifier la sélection de marque et l'envoi de demandes pour les acheteurs internationaux.",
    "about.handle.eyebrow": "Ce que nous couvrons",
    "about.handle.title": "Couverture d'approvisionnement pour les principales familles de véhicules.",
    "about.handle.passenger": "Véhicules particuliers",
    "about.handle.passengerText": "Pièces détachées pour voitures japonaises, européennes, américaines, coréennes, luxe et performance.",
    "about.handle.trucks": "Poids lourds et flottes",
    "about.handle.trucksText": "Pièces pour véhicules utilitaires, maintenance de flotte et commandes export.",
    "about.handle.accessories": "Accessoires et carrosserie",
    "about.handle.accessoriesText": "Éclairage, consommables, kits carrosserie, jantes, accessoires tout-terrain et catalogues courants.",
    "about.standards.eyebrow": "Nos standards",
    "about.standards.title": "Des informations claires avant chaque devis.",
    "about.standards.fitment": "Ajustement correct",
    "about.standards.fitmentText": "Les demandes sont vérifiées selon les détails du véhicule et les numéros de pièces lorsque possible.",
    "about.standards.sourcing": "Approvisionnement mondial",
    "about.standards.sourcingText": "Support pour l'approvisionnement aux EAU et les besoins clients orientés export.",
    "about.standards.response": "Réponse rapide",
    "about.standards.responseText": "Des demandes complètes permettent à l'équipe commerciale de répondre plus vite avec disponibilité et options.",
    "about.standards.support": "Support client",
    "about.standards.supportText": "Communication par e-mail, téléphone ou WhatsApp pour les demandes et le suivi.",
    "faq.eyebrow": "F.A.Q.",
    "faq.title": "Questions fréquentes avant d'envoyer une demande.",
    "faq.text": "Des détails complets sur le véhicule et la pièce aident l'équipe à confirmer l'ajustement, la disponibilité, le prix et les options de livraison.",
    "faq.q1": "Quels détails dois-je envoyer pour un devis de pièces détachées ?",
    "faq.a1": "Veuillez indiquer la marque, le modèle, l'année, le VIN ou numéro de châssis, le numéro OEM si disponible, la quantité, des photos de la pièce et le pays de livraison.",
    "faq.q2": "NBH peut-il aider si je ne connais pas le numéro OEM ?",
    "faq.a2": "Oui. Envoyez le VIN ou le numéro de châssis, les détails du modèle et des photos de la pièce. L'équipe peut utiliser ces informations pour identifier la bonne pièce.",
    "faq.q3": "Fournissez-vous des pièces d'origine et OEM ?",
    "faq.a3": "NBH peut proposer des options d'origine et OEM selon la disponibilité, l'urgence et les exigences du client.",
    "faq.q4": "Quelles catégories de véhicules prenez-vous en charge ?",
    "faq.a4": "Nous prenons en charge les demandes pour véhicules japonais, européens, américains, coréens, luxe, 4x4, poids lourds, moto, entretien, carrosserie, éclairage et accessoires.",
    "faq.q5": "Pouvez-vous aider pour l'export ou la livraison hors des EAU ?",
    "faq.a5": "Oui. Indiquez le pays de livraison et la quantité afin que l'équipe puisse étudier les options d'approvisionnement et de coordination logistique.",
    "faq.q6": "Où envoyer une demande ?",
    "faq.a6": "Utilisez le menu Centre d'aide et choisissez Envoyer une demande, ou ouvrez la page Contact et complétez le formulaire.",
    "news.page.title": "Nouveautés et mises à jour produits",
    "news.page.text": "Suivez les dernières arrivées de pièces NBH International FZ LLC et envoyez une demande de disponibilité.",
    "modal.success": "Demande envoyée avec succès.",
    "modal.error": "La demande n'a pas pu être envoyée.",
    "modal.successText": "votre demande de pièces {brand} a été envoyée à info@nbhinternational.com. Veuillez vérifier votre e-mail pour la confirmation.",
    "products.requestQuote": "Demander un devis",
    "title.home": "NBH International FZ LLC | Pièces détachées auto",
    "title.contact": "Contact | NBH International FZ LLC",
    "title.about": "À propos | NBH International FZ LLC",
    "title.faq": "F.A.Q. | NBH International FZ LLC",
    "title.news": "Actualités | NBH International FZ LLC",
    "title.catalog": "Catalogues | NBH International FZ LLC",
    "title.category": "Catalogue catégorie | NBH International FZ LLC"
  }
};

function getLang() {
  try {
    const stored = localStorage.getItem(NBH_LANG_KEY);
    if (stored === "fr" || stored === "en") return stored;
  } catch {
    // ignore
  }
  return "en";
}

function t(key, vars = {}) {
  const lang = getLang();
  let value = translations[lang]?.[key] ?? translations.en[key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replace(`{${name}}`, replacement);
  });
  return value;
}

function applyTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = t(key);
    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      if (element.hasAttribute("placeholder")) {
        element.placeholder = value;
      } else {
        element.value = value;
      }
    } else if (element.tagName === "OPTION") {
      element.textContent = value;
    } else {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    document.title = t(element.dataset.i18nTitle);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });

  const pageTitle = document.body?.dataset.pageTitle;
  if (pageTitle) {
    document.title = t(pageTitle);
  }

  document.querySelectorAll(".lang-switch__btn").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });

  document.dispatchEvent(new CustomEvent("nbh:langchange", { detail: { lang } }));
}

function setLang(lang) {
  if (lang !== "en" && lang !== "fr") return;
  try {
    localStorage.setItem(NBH_LANG_KEY, lang);
  } catch {
    // ignore
  }
  applyTranslations();
}

function getTheme() {
  try {
    const stored = localStorage.getItem(NBH_THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // ignore
  }
  return "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }
}

function setTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  try {
    localStorage.setItem(NBH_THEME_KEY, nextTheme);
  } catch {
    // ignore
  }
  applyTheme(nextTheme);
}

function toggleTheme() {
  setTheme(getTheme() === "dark" ? "light" : "dark");
}

function ensureThemeIcons() {
  if (document.getElementById("theme-icon-sprite")) return;

  const sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sprite.id = "theme-icon-sprite";
  sprite.setAttribute("aria-hidden", "true");
  sprite.setAttribute("focusable", "false");
  sprite.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  sprite.innerHTML = `
    <symbol id="icon-sun" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4.2"></circle>
      <path d="M12 2.8v2.4M12 18.8v2.4M4.4 4.4l1.7 1.7M17.9 17.9l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.4 19.6l1.7-1.7M17.9 6.1l1.7-1.7"></path>
    </symbol>
    <symbol id="icon-moon" viewBox="0 0 24 24">
      <path d="M20.2 14.8A8.4 8.4 0 0 1 9.2 3.8a8.4 8.4 0 1 0 11 11Z"></path>
    </symbol>
    <symbol id="icon-mail" viewBox="0 0 24 24">
      <path d="M4 6.5h16v11H4z"></path>
      <path d="m4.5 7 7.5 6 7.5-6"></path>
    </symbol>
    <symbol id="icon-phone" viewBox="0 0 24 24">
      <path d="M7.4 4.5 9.2 8c.3.6.2 1.2-.3 1.7l-1 1c1.1 2.1 2.8 3.8 5 5l1-1c.5-.5 1.2-.6 1.7-.3l3.5 1.8c.7.3 1 1 .8 1.8l-.5 2.1c-.2.7-.8 1.2-1.6 1.2C9.5 21.3 2.7 14.5 2.7 6.2c0-.8.5-1.4 1.2-1.6L6 4.1c.7-.2 1.4.1 1.8.8Z"></path>
    </symbol>
    <symbol id="icon-location" viewBox="0 0 24 24">
      <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"></path>
      <circle cx="12" cy="10" r="2.4"></circle>
    </symbol>
    <symbol id="icon-facebook" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
    </symbol>
    <symbol id="icon-whatsapp" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"></path>
    </symbol>
  `;
  document.body.prepend(sprite);
}

function initPreferences() {
  ensureThemeIcons();
  applyTheme(getTheme());
  applyTranslations();

  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  document.querySelectorAll(".lang-switch__btn").forEach((button) => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });
}

window.NBH_I18N = { t, getLang, setLang, getTheme, setTheme, applyTranslations };

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPreferences);
} else {
  initPreferences();
}
