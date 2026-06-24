// Update your social profile URLs below. Icons appear inactive until a url is set.
const NBH_CONTACT = {
  email: "info@nbhinternational.com",
  phones: [
    { display: "+971 6528 2501", tel: "+97165282501" },
    { display: "+971 52 375 7911", tel: "+971523757911" }
  ],
  whatsappUrl: "https://wa.me/971523757911"
};

function renderFooterPhoneLinks() {
  return NBH_CONTACT.phones
    .map(
      (phone) =>
        `<a class="with-icon" href="tel:${phone.tel}"><svg class="icon"><use href="#icon-phone"></use></svg>${phone.display}</a>`
    )
    .join("");
}

function initContactInfo() {
  document.querySelectorAll(".topbar__links").forEach((topbar) => {
    const emailLink = topbar.querySelector('a[href^="mailto:"]');
    if (!emailLink) return;

    topbar.querySelectorAll('a[href^="tel:"]').forEach((link) => link.remove());

    NBH_CONTACT.phones.forEach((phone) => {
      const link = document.createElement("a");
      link.className = emailLink.classList.contains("with-icon") ? "with-icon" : "";
      link.href = `tel:${phone.tel}`;
      link.innerHTML = link.classList.contains("with-icon")
        ? `<svg class="icon"><use href="#icon-phone"></use></svg>${phone.display}`
        : phone.display;
      topbar.insertBefore(link, emailLink);
    });
  });

  document.querySelectorAll("[data-contact-phones]").forEach((container) => {
    container.innerHTML = NBH_CONTACT.phones
      .map((phone) => `<a href="tel:${phone.tel}">${phone.display}</a>`)
      .join("<br>");
  });

  document.querySelectorAll("[data-contact-phones-inline]").forEach((container) => {
    container.innerHTML = NBH_CONTACT.phones
      .map((phone) => `<a href="tel:${phone.tel}">${phone.display}</a>`)
      .join(" · ");
  });
}

const SOCIAL_LINKS = [
  { icon: "icon-facebook", label: "Facebook", url: "" },
  { icon: "icon-whatsapp", label: "WhatsApp", url: NBH_CONTACT.whatsappUrl }
];

const products = [
  {
    code: "BRK",
    icon: "icon-shield",
    image: "assets/Parts/break.png",
    imageAlt: "Brake discs and pads for car service",
    name: "Brake Discs & Pads",
    category: "Service Parts",
    brands: "Toyota, BMW, Mercedes-Benz, Audi",
    description: "Genuine brake parts for daily service and fleet maintenance."
  },
  {
    code: "FLT",
    icon: "icon-wrench",
    image: "assets/Parts/oil.png",
    imageAlt: "Car air and cabin filter replacement parts",
    name: "Oil, Air & Cabin Filters",
    category: "Fast Moving",
    brands: "Japanese, European, Korean",
    description: "High-demand filter range for workshops and regular replacement orders."
  },
  {
    code: "LGT",
    icon: "icon-bolt",
    image: "assets/Parts/head.png",
    imageAlt: "Car headlight and tail lamp parts",
    name: "Headlights & Tail Lamps",
    category: "Body Parts & Lights",
    brands: "Toyota, Nissan, Range Rover, Porsche",
    description: "Exterior lighting, lamps, lenses, and replacement body-light assemblies."
  },
  {
    code: "SUS",
    icon: "icon-truck",
    image: "assets/Parts/suspension.png",
    imageAlt: "Car suspension and shock absorber parts",
    name: "Suspension Parts",
    category: "4x4 & Service",
    brands: "Land Cruiser, Patrol, BMW, Mercedes-Benz",
    description: "Shock absorbers, control arms, bushings, springs, and off-road suspension parts."
  },
  {
    code: "BDY",
    icon: "icon-car",
    image: "assets/Parts/Rename.png",
    imageAlt: "Car bumper grille and exterior body parts",
    name: "Bumpers, Grilles & Mirrors",
    category: "Body Kits",
    brands: "Luxury, Japanese, American",
    description: "Exterior body parts and accessories for replacement and upgrade requirements."
  },
  {
    code: "ENG",
    icon: "icon-wrench",
    image: "assets/Parts/Engine.png",
    imageAlt: "Car engine bay and mechanical service parts",
    name: "Engine Service Parts",
    category: "Mechanical",
    brands: "All major brands",
    description: "Belts, pulleys, mounts, pumps, gaskets, and regular mechanical spares."
  },
  {
    code: "ELC",
    icon: "icon-spark",
    image: "assets/Parts/Sensor.png",
    imageAlt: "Automotive electrical components and sensors",
    name: "Electrical & Sensors",
    category: "Electronics",
    brands: "European, Japanese, Korean",
    description: "Sensors, switches, modules, alternators, and starter-related parts."
  },
  {
    code: "WHL",
    icon: "icon-car",
    image: "assets/Parts/tyre.png",
    imageAlt: "Alloy wheels and car wheel accessories",
    name: "Wheels & Accessories",
    category: "Accessories",
    brands: "SUV, sedan, luxury",
    description: "Wheel accessories, trims, service items, and selected upgrade parts."
  }
];

const productGrid = document.querySelector("#productGrid");
const searchForm = document.querySelector(".search-card");
const searchInput = document.querySelector("#partsSearch");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#navMenu");
const navDropdowns = [...document.querySelectorAll(".nav-dropdown")];
const quoteForm = document.querySelector("#quoteForm");
const formNote = document.querySelector("#formNote");

function t(key, vars = {}) {
  return window.NBH_I18N?.t(key, vars) ?? key;
}

function getCountryOptions() {
  const priority = window.NBH_COUNTRIES?.priority || [];
  const all = window.NBH_COUNTRIES?.all || [];
  const prioritySet = new Set(priority);
  return [...priority, ...all.filter((country) => !prioritySet.has(country)).sort((a, b) => a.localeCompare(b))];
}

function initCountrySelects() {
  const countries = getCountryOptions();

  document.querySelectorAll("[data-country-select]").forEach((select) => {
    const currentValue = select.value;

    if (!select.dataset.countryReady) {
      select.innerHTML = "";

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = t("form.selectCountry");
      placeholder.disabled = true;
      placeholder.selected = true;
      select.appendChild(placeholder);

      const priorityCount = window.NBH_COUNTRIES?.priority?.length || 0;
      countries.forEach((country, index) => {
        if (priorityCount && index === priorityCount) {
          const divider = document.createElement("option");
          divider.disabled = true;
          divider.textContent = "────────────────";
          select.appendChild(divider);
        }

        const option = document.createElement("option");
        option.value = country;
        option.textContent = country;
        select.appendChild(option);
      });

      select.dataset.countryReady = "true";
    } else {
      const placeholder = select.querySelector('option[value=""]');
      if (placeholder) {
        placeholder.textContent = t("form.selectCountry");
      }
    }

    if (currentValue) {
      select.value = currentValue;
    }
  });
}

function initSocialLinks() {
  document.querySelectorAll("[data-social-links]").forEach((container) => {
    container.innerHTML = SOCIAL_LINKS.map((link) => {
      const isActive = Boolean(link.url);
      const href = isActive ? link.url : "#";
      const inactiveClass = isActive ? "" : " footer__social-link--inactive";

      return `<a href="${href}" class="${inactiveClass.trim()}"${
        isActive ? ' target="_blank" rel="noopener noreferrer"' : ' aria-disabled="true" tabindex="-1"'
      } aria-label="${link.label}"><svg class="icon icon--filled" aria-hidden="true"><use href="#${link.icon}"></use></svg></a>`;
    }).join("");
  });
}

function initWhatsAppFloat() {
  const existing = document.querySelector(".whatsapp-float");
  if (existing) existing.remove();

  const link = document.createElement("a");
  link.className = "whatsapp-float";
  link.href = NBH_CONTACT.whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Chat on WhatsApp");
  link.innerHTML = `
    <svg class="whatsapp-float__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.23 8.23 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.25 8.24z"></path>
      <path fill="currentColor" d="M16.52 14.35c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.42-.54-.42-.14 0-.3-.02-.46-.02-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.55.58.2 1.03.32 1.38.41.58.15 1.1.13 1.52.08.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"></path>
    </svg>
    <span data-i18n="float.whatsapp">Chat on WhatsApp</span>
  `;
  document.body.appendChild(link);
  window.NBH_I18N?.applyTranslations?.();
}

function renderFooter() {
  const footer = document.querySelector("[data-render-footer]");
  if (!footer) return;

  if (document.body.dataset.pageTitle === "title.home") {
    footer.id = "contact";
  }

  footer.innerHTML = `
    <div class="container footer__grid">
      <div>
        <a class="brand brand--footer" href="index.html">
          <img class="brand__logo brand__logo--full" src="assets/nbh-logo-full.png" alt="NBH International FZ LLC">
          <img class="brand__logo brand__logo--mark" src="assets/nbh-logo-mark.png" alt="NBH International FZ LLC">
        </a>
        <p data-i18n="footer.tagline">Professional sourcing and supply of auto spare parts and accessories for global buyers.</p>
        <h3 class="footer__social-heading" data-i18n="footer.followUs">Follow Us</h3>
        <div class="footer__social" data-social-links aria-label="Social media"></div>
      </div>
      <div>
        <h3 data-i18n="footer.company">Company</h3>
        <a href="about.html" data-i18n="footer.aboutUs">About Us</a>
        <a href="catalog.html" data-i18n="footer.catalogs">Catalogs</a>
        <a href="index.html#products" data-i18n="nav.products">Products</a>
        <a href="faq.html" data-i18n="nav.faq">F.A.Q.</a>
        <a href="contact.html#quote" data-i18n="btn.requestQuote">Request Quote</a>
      </div>
      <div>
        <h3 data-i18n="footer.contact">Contact</h3>
        <a class="with-icon" href="mailto:${NBH_CONTACT.email}"><svg class="icon"><use href="#icon-mail"></use></svg>${NBH_CONTACT.email}</a>
        ${renderFooterPhoneLinks()}
        <a class="with-icon" href="contact.html"><svg class="icon"><use href="#icon-location"></use></svg><span data-i18n="contact.address">FDRK4307, Compass Building, Al Shohada Road, AL Hamra Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates</span></a>
      </div>
    </div>
    <div class="container footer__bottom">
      <span data-i18n="footer.rights">© 2026 NBH International FZ LLC. All rights reserved.</span>
      <span><a href="index.html" data-i18n="nav.home">Home</a> <a href="about.html" data-i18n="footer.aboutUs">About Us</a> <a href="contact.html" data-i18n="nav.contact">Contact</a></span>
    </div>
  `;
}

function formDataToObject(form) {
  return Object.fromEntries(
    [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()])
  );
}

async function sendInquiry(source, fields) {
  const response = await fetch("/api/send-inquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ source, fields })
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Unable to send inquiry. Please try again.");
  }

  return result;
}

function showSentButtonState(button, originalText) {
  if (!button) return;

  button.textContent = t("btn.sent");
  setTimeout(() => {
    button.textContent = originalText || t("btn.sendInquiry");
  }, 1800);
}

const categoryCatalogs = {
  japanese: {
    crumb: "Japanese Parts",
    title: "Body Parts & Lights for Japanese cars.",
    count: "5,794 products",
    intro: "Browse Japanese vehicle makes and send the brand with your spare parts request.",
    brands: [
      ["Honda", "assets/logos/honda-real.png"],
      ["Lexus", "assets/logos/lexus-real.png"],
      ["Mazda", "assets/logos/mazda-real.png"],
      ["Mitsubishi", "assets/logos/mitsubishi-real.png"],
      ["Nissan", "assets/logos/nissan-real.png"],
      ["Subaru", "assets/logos/subaru-real.png"],
      ["Suzuki", "assets/logos/suzuki-real.png"],
      ["Toyota", "assets/logos/toyota-real.png"]
    ]
  },
  european: {
    crumb: "European Parts",
    title: "Body Parts & Lights for European cars.",
    count: "15,622 products",
    intro: "Select a European make for body parts, lights, service items, and accessories.",
    brands: [
      ["Audi", "assets/logos/audi-real.png"],
      ["BMW", "assets/logos/bmw-real.png"],
      ["Land Rover", "assets/logos/land-rover-real.png"],
      ["Mercedes-Benz", "assets/logos/mercedes-real.png"],
      ["MINI", "assets/logos/mini-real.png"],
      ["Peugeot", "assets/logos/peugeot-real.png"],
      ["Porsche", "assets/logos/porsche-real.png"],
      ["Renault", "assets/logos/renault-real.png"],
      ["Volkswagen", "assets/logos/volkswagen-real.png"],
      ["Volvo", "assets/logos/volvo-real.png"]
    ]
  },
  american: {
    crumb: "American Parts",
    title: "Body Parts & Lights for American cars.",
    count: "985 products",
    intro: "Browse American vehicle brands for body, lighting, mechanical, and 4x4 part requests.",
    brands: [
      ["Cadillac", "assets/logos/cadillac-real.png"],
      ["Chevrolet", "assets/logos/chevrolet-real.png"],
      ["Chrysler", "assets/logos/chrysler-real.png"],
      ["Dodge", "assets/logos/dodge-real.png"],
      ["Ford", "assets/logos/ford-real.png"],
      ["GMC", "assets/logos/gmc-real.png"],
      ["Jeep", "assets/logos/jeep-real.png"],
      ["Plymouth", "assets/logos/plymouth-real.png"],
      ["Pontiac", "assets/logos/pontiac-real.png"]
    ]
  },
  korean: {
    crumb: "Korean Parts",
    title: "Body Parts & Lights for Korean cars.",
    count: "560 products",
    intro: "Choose a Korean make for fast-moving service parts, electrical items, lights, and body components.",
    brands: [
      ["Hyundai", "assets/logos/hyundai-real.png"],
      ["Kia", "assets/logos/kia-real.png"],
      ["SsangYong", "assets/logos/ssangyong-real.png"]
    ]
  },
  luxury: {
    crumb: "Luxury Catalog",
    title: "Luxury Body Parts & Lights.",
    count: "Premium catalog",
    intro: "Browse premium makes for body panels, lighting, accessories, and service parts.",
    brands: [
      ["Bentley", "assets/logos/bentley-real.png"],
      ["Jaguar", "assets/logos/jaguar-real.png"],
      ["Land Rover", "assets/logos/land-rover-real.png"],
      ["MINI", "assets/logos/mini-real.png"],
      ["Porsche", "assets/logos/porsche-real.png"],
      ["Rolls-Royce", "assets/logos/rolls-royce-real.png"]
    ]
  },
  kits: {
    crumb: "Body Kits",
    title: "Body Kits & Accessories.",
    count: "146 products",
    intro: "Choose a body kit or accessories family and share details for availability.",
    brands: [
      ["Body Kits"],
      ["Bumpers"],
      ["Grilles"],
      ["Mirrors"],
      ["Spoilers"],
      ["Exterior Trims"],
      ["Lighting Upgrades"],
      ["Accessories"]
    ]
  },
  offroad: {
    crumb: "Off-Road 4x4",
    title: "Off-Road 4x4 Parts & Accessories.",
    count: "Toyota catalog",
    intro: "Select Toyota for off-road 4x4 suspension, recovery, lighting, and accessories requests.",
    brands: [
      ["Toyota", "assets/logos/toyota-real.png"]
    ]
  },
  wheels: {
    crumb: "Wheels",
    title: "Wheels, tyres & accessories.",
    count: "101,013 products",
    intro: "Browse wheel and tyre-related product families for replacement or upgrade inquiries.",
    brands: [
      ["Alloy Wheels"],
      ["Tyres"],
      ["Wheel Caps"],
      ["TPMS Sensors"],
      ["Wheel Bolts"],
      ["Spacers"],
      ["Trims"],
      ["Accessories"]
    ]
  },
  truck: {
    crumb: "Truck Parts",
    title: "Commercial truck parts catalogs.",
    count: "2,480 products",
    intro: "Choose a truck make for commercial vehicle sourcing and export supply requests.",
    brands: [
      ["DAF", "assets/logos/daf-real.png"],
      ["Hino Heavy", "assets/logos/hino-real.png"],
      ["Hino Light", "assets/logos/hino-real.png"],
      ["Iveco", "assets/logos/iveco-real.png"],
      ["MAN", "assets/logos/man-real.png"],
      ["Mercedes-Benz", "assets/logos/mercedes-real.png"],
      ["Mitsubishi", "assets/logos/mitsubishi-real.png"],
      ["Renault Truck", "assets/logos/renault-real.png"],
      ["Scania", "assets/logos/scania-real.png"],
      ["Volvo Trucks", "assets/logos/volvo-real.png"]
    ]
  }
};

const wheelCatalogueItems = [
  {
    name: "Alloy Wheel FR Design 16x7",
    type: "Alloy Wheels",
    image: "assets/Wheels/15020c574a08fbe47562ef7eb9c93083.jpg",
    specs: [
      ["Diameter", "16"],
      ["Width", "7J"],
      ["PCD", "5x114.3"],
      ["ET", "40"],
      ["CB", "67.1"]
    ]
  },
  {
    name: "Silver OEM Style Wheel 17x7.5",
    type: "Alloy Wheels",
    image: "assets/Wheels/42ce8e45739c81fe917b9943844f2a09.jpg",
    specs: [
      ["Diameter", "17"],
      ["Width", "7.5J"],
      ["PCD", "5x120"],
      ["ET", "35"],
      ["CB", "72.6"]
    ]
  },
  {
    name: "Multi Spoke Performance Wheel",
    type: "Performance Wheels",
    image: "assets/Wheels/a3de5c699a91aabaccc0819d497bf97b.jpg",
    specs: [
      ["Diameter", "18"],
      ["Width", "8J"],
      ["PCD", "5x112"],
      ["ET", "42"],
      ["CB", "66.6"]
    ]
  },
  {
    name: "Premium Machine Face Wheel",
    type: "Luxury Wheels",
    image: "assets/Wheels/698eddb70caf09cbd55b46dc42ccb577.jpg",
    specs: [
      ["Diameter", "19"],
      ["Width", "8.5J"],
      ["PCD", "5x120"],
      ["ET", "38"],
      ["CB", "72.6"]
    ]
  },
  {
    name: "SUV Replacement Alloy Wheel",
    type: "SUV Wheels",
    image: "assets/Wheels/55927b49380dc744712007e6be78b0b0.jpg",
    specs: [
      ["Diameter", "18"],
      ["Width", "8J"],
      ["PCD", "6x139.7"],
      ["ET", "25"],
      ["CB", "106.1"]
    ]
  },
  {
    name: "Classic Five Spoke Wheel",
    type: "Alloy Wheels",
    image: "assets/Wheels/481dbaf1c7a7575519682f90183121c0.jpg",
    specs: [
      ["Diameter", "16"],
      ["Width", "6.5J"],
      ["PCD", "5x100"],
      ["ET", "45"],
      ["CB", "57.1"]
    ]
  },
  {
    name: "Dark Finish Sport Wheel",
    type: "Performance Wheels",
    image: "assets/Wheels/ab13847637acdc228ccb677fc3a553f3.jpg",
    specs: [
      ["Diameter", "20"],
      ["Width", "9J"],
      ["PCD", "5x112"],
      ["ET", "35"],
      ["CB", "66.6"]
    ]
  },
  {
    name: "Off-Road Utility Wheel",
    type: "SUV Wheels",
    image: "assets/Wheels/d712f32d4755e8d73f634a337e8fd857.jpg",
    specs: [
      ["Diameter", "17"],
      ["Width", "8J"],
      ["PCD", "6x139.7"],
      ["ET", "20"],
      ["CB", "110.1"]
    ]
  }
];

function renderProducts(items) {
  if (!productGrid) return;

  productGrid.innerHTML = items.map((item) => `
    <article class="product-card">
      <div class="product-card__image">
        <img src="${item.image}" alt="${item.imageAlt}" loading="lazy">
      </div>
      <div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>
      <div class="product-card__meta">
        <span>${item.category}</span>
        <span>${item.brands}</span>
      </div>
      <a class="button button--ghost" href="#quote" data-part="${item.name}">${t("products.requestQuote")}</a>
    </article>
  `).join("");

  document.querySelectorAll("[data-part]").forEach((link) => {
    link.addEventListener("click", () => {
      const partInput = quoteForm?.elements.part;
      if (partInput) {
        partInput.value = link.dataset.part;
      }
    });
  });
}

function filterProducts(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    renderProducts(products);
    return;
  }

  const filtered = products.filter((item) => {
    return [item.name, item.category, item.brands, item.description, item.code]
      .join(" ")
      .toLowerCase()
      .includes(normalized);
  });

  renderProducts(filtered.length ? filtered : products);
}

function rotateBanners() {
  const slides = [...document.querySelectorAll(".banner-slider__image")];
  if (slides.length < 2) return;

  let activeIndex = 0;
  const showSlide = (nextIndex) => {
    slides[activeIndex].classList.remove("is-active");
    activeIndex = (nextIndex + slides.length) % slides.length;
    slides[activeIndex].classList.add("is-active");
  };

  document.querySelector(".banner-control--prev")?.addEventListener("click", () => {
    showSlide(activeIndex - 1);
  });

  document.querySelector(".banner-control--next")?.addEventListener("click", () => {
    showSlide(activeIndex + 1);
  });

  setInterval(() => {
    showSlide(activeIndex + 1);
  }, 3600);
}

function initCatalogTabs() {
  document.querySelectorAll(".catalog-browser").forEach((browser) => {
    const tabs = [...browser.querySelectorAll("[data-catalog-tab]")];
    const panels = [...browser.querySelectorAll("[data-catalog-panel]")];
    if (!tabs.length || !panels.length) return;

    const activateTab = (tab) => {
      const target = tab.dataset.catalogTab;

      tabs.forEach((item) => {
        const isActive = item === tab;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));
        item.tabIndex = isActive ? 0 : -1;
      });

      panels.forEach((panel) => {
        const isActive = panel.dataset.catalogPanel === target;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
      });
    };

    tabs.forEach((tab) => {
      tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = !panel.classList.contains("is-active");
    });

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateTab(tab);
      });

      tab.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;

        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (tabs.indexOf(tab) + direction + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        activateTab(tabs[nextIndex]);
      });
    });
  });
}

function getCatalogLinkName(link) {
  const img = link.querySelector("img");
  if (img?.alt) {
    return img.alt
      .replace(/\s+motorcycle\s+logo/i, "")
      .replace(/\s+logo/i, "")
      .trim();
  }

  return link.textContent.trim();
}

function brandLookupUrl(name, type = "oem") {
  return `brand-lookup.html?type=${encodeURIComponent(type)}&brand=${encodeURIComponent(name)}`;
}

function initBrandLookupLinks() {
  const linkGroups = [
    [".oem-brand-grid a", "oem"],
    ['[data-catalog-panel="truck"] .catalog-link-index a', "truck"],
    [".moto-catalog-grid a", "moto"]
  ];

  linkGroups.forEach(([selector, type]) => {
    document.querySelectorAll(selector).forEach((link) => {
      const name = getCatalogLinkName(link);
      if (!name) return;
      link.href = brandLookupUrl(name, type);
    });
  });
}

function renderCategoryPage() {
  const grid = document.querySelector("#categoryGrid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const key = params.get("type") || "japanese";
  const catalog = categoryCatalogs[key] || categoryCatalogs.japanese;
  const title = document.querySelector("#categoryTitle");
  const intro = document.querySelector("#categoryIntro");
  const crumb = document.querySelector("#categoryCrumb");
  const sidebar = document.querySelector("#categorySidebar");
  const quoteButton = document.querySelector("#categoryQuoteButton");

  document.title = `${catalog.title} | NBH International FZ LLC`;
  if (title) title.innerHTML = `${catalog.title} <span>${catalog.count}</span>`;
  if (intro) intro.textContent = catalog.intro;
  if (crumb) crumb.textContent = catalog.crumb;
  if (quoteButton) quoteButton.dataset.requestBrand = catalog.title.replace(/\.$/, "");

  if (key === "wheels") {
    const wheelTypes = ["All wheels", ...new Set(wheelCatalogueItems.map((item) => item.type))];
    const renderWheelCatalogue = (type = "All wheels", query = "") => {
      const normalizedQuery = query.trim().toLowerCase();
      const filteredItems = wheelCatalogueItems.filter((item) => {
        const matchesType = type === "All wheels" || item.type === type;
        const matchesQuery = !normalizedQuery || [item.name, item.type, ...item.specs.flat()]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
        return matchesType && matchesQuery;
      });

      if (sidebar) {
        sidebar.innerHTML = wheelTypes
          .map((wheelType) => `<a href="#" class="${wheelType === type ? "is-active" : ""}" data-wheel-type="${wheelType}">${wheelType}</a>`)
          .join("");
      }

      grid.className = "category-wheel-catalog";
      grid.innerHTML = `
        <div class="wheel-filter-panel">
          <div class="wheel-filter-panel__head">
            <strong>Filter wheels</strong>
            <span>${filteredItems.length} results</span>
          </div>
          <div class="wheel-filter-panel__grid">
            <label>
              Wheel type
              <select data-wheel-select>
                ${wheelTypes.map((wheelType) => `<option ${wheelType === type ? "selected" : ""}>${wheelType}</option>`).join("")}
              </select>
            </label>
            <label>
              Diameter
              <select>
                <option>All diameters</option>
                <option>16 inch</option>
                <option>17 inch</option>
                <option>18 inch</option>
                <option>19 inch</option>
                <option>20 inch</option>
              </select>
            </label>
            <label>
              PCD
              <select>
                <option>All PCD</option>
                <option>5x112</option>
                <option>5x114.3</option>
                <option>5x120</option>
                <option>6x139.7</option>
              </select>
            </label>
            <label>
              Search
              <input type="search" value="${query}" placeholder="Search wheel, size, PCD..." data-wheel-search>
            </label>
          </div>
        </div>
        <div class="wheel-result-list">
          ${filteredItems.map((item, index) => `
            <article class="wheel-result-card">
              <div class="wheel-result-card__image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
              </div>
              <div class="wheel-result-card__body">
                <h3>${item.name}</h3>
                <span>${item.type}</span>
                <table>
                  <thead>
                    <tr>
                      ${item.specs.map(([label]) => `<th>${label}</th>`).join("")}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      ${item.specs.map(([, value]) => `<td>${value}</td>`).join("")}
                    </tr>
                    <tr>
                      ${item.specs.map(([, value], specIndex) => `<td>${specIndex === 0 ? Number(value) + 1 || value : value}</td>`).join("")}
                    </tr>
                  </tbody>
                </table>
              </div>
              <a class="wheel-result-card__request" href="#categoryRequest" data-request-brand="${item.name}">Request</a>
            </article>
          `).join("") || `<p class="wheel-empty">No wheels found for this filter.</p>`}
        </div>
      `;

      grid.querySelector("[data-wheel-select]")?.addEventListener("change", (event) => {
        renderWheelCatalogue(event.target.value, grid.querySelector("[data-wheel-search]")?.value || "");
      });

      grid.querySelector("[data-wheel-search]")?.addEventListener("input", (event) => {
        renderWheelCatalogue(grid.querySelector("[data-wheel-select]")?.value || type, event.target.value);
      });
    };

    sidebar?.addEventListener("click", (event) => {
      const link = event.target.closest("[data-wheel-type]");
      if (!link) return;
      event.preventDefault();
      renderWheelCatalogue(link.dataset.wheelType, grid.querySelector("[data-wheel-search]")?.value || "");
    });

    renderWheelCatalogue();
    return;
  }

  if (sidebar) {
    sidebar.innerHTML = catalog.brands
      .map(([name]) => `<a href="#categoryRequest" data-request-brand="${name}">${name}</a>`)
      .join("");
  }

  grid.innerHTML = catalog.brands.map(([name, logo]) => {
    const media = logo
      ? `<img src="${logo}" alt="${name} logo" loading="lazy">`
      : `<strong>${name}</strong>`;
    return `<a href="#categoryRequest" data-request-brand="${name}">${media}<span>${name}</span></a>`;
  }).join("");
}

function initCategoryRequestModal() {
  const modal = document.querySelector("#categoryRequestModal");
  if (!modal) return;

  const form = document.querySelector("#categoryRequestForm");
  const success = document.querySelector("#categoryRequestSuccess");
  const successTitle = success?.querySelector("strong");
  const summary = document.querySelector("#categoryRequestSummary");
  const brandInput = document.querySelector("#requestBrand");
  const modalTitle = document.querySelector("#requestModalTitle");
  const modalText = document.querySelector("#requestModalText");

  const openModal = (brand) => {
    const selectedBrand = brand || "Selected catalog";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (brandInput) brandInput.value = selectedBrand;
    if (modalTitle) modalTitle.textContent = `Request ${selectedBrand} parts`;
    if (modalText) {
      modalText.textContent = `Tell us what you need for ${selectedBrand}. Include OEM number, part name, quantity, and vehicle details where possible.`;
    }
    success.hidden = true;
    form.hidden = false;
    form.querySelector("input[name='name']")?.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    form.reset();
    success.hidden = true;
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-request-brand]");
    if (!link) return;
    event.preventDefault();
    openModal(link.dataset.requestBrand);
  });

  modal.querySelectorAll("[data-request-close]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = formDataToObject(form);
    const submitButton = form.querySelector("button[type='submit']");
    const originalButtonText = submitButton?.textContent;
    let sentSuccessfully = false;

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = t("btn.sending");
    }

    try {
      await sendInquiry("Catalog parts request", fields);
      success.hidden = false;
      if (successTitle) {
        successTitle.textContent = t("modal.success");
      }
      if (summary) {
        const name = fields.name || (t("form.name") === "Nom" ? "Client" : "Customer");
        summary.textContent = `${name}, ${t("modal.successText", { brand: fields.brand || "selected catalog" })}`;
      }
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      form.reset();
      if (brandInput) brandInput.value = fields.brand || "";
      sentSuccessfully = true;
    } catch (error) {
      success.hidden = false;
      if (successTitle) {
        successTitle.textContent = t("modal.error");
      }
      if (summary) {
        summary.textContent = error.message;
      }
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        if (sentSuccessfully) {
          showSentButtonState(submitButton, originalButtonText);
        } else {
          submitButton.textContent = originalButtonText;
        }
      }
    }
  });
}

function renderBrandLookupPage() {
  const brandTarget = document.querySelector("#lookupBrand");
  if (!brandTarget) return;

  const params = new URLSearchParams(window.location.search);
  const brand = params.get("brand") || "Vehicle brand";
  const type = params.get("type") || "oem";
  const card = document.querySelector("#lookupBrandCard");
  const quoteLink = document.querySelector("#lookupQuoteLink");

  document.title = `${brand} Model Lookup | NBH International FZ LLC`;
  brandTarget.innerHTML = `${brand} <em>selected</em>`;

  if (card) {
    card.innerHTML = `
      <strong>${brand}</strong>
      <span>${type.toUpperCase()} catalog</span>
    `;
  }

  if (quoteLink) {
    quoteLink.href = `contact.html#quote`;
  }
}

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

function closeNavDropdowns(exceptDropdown) {
  navDropdowns.forEach((dropdown) => {
    if (dropdown === exceptDropdown) return;
    dropdown.classList.remove("is-open");
    dropdown.querySelector(".nav-dropdown__toggle")?.setAttribute("aria-expanded", "false");
  });
}

navDropdowns.forEach((dropdown) => {
  const toggle = dropdown.querySelector(".nav-dropdown__toggle");
  if (!toggle) return;

  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !dropdown.classList.contains("is-open");
    closeNavDropdowns(dropdown);
    dropdown.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

document.addEventListener("click", () => {
  closeNavDropdowns();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavDropdowns();
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    closeNavDropdowns();
  });
});

searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  filterProducts(searchInput.value);
  document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
});

searchInput?.addEventListener("input", () => {
  filterProducts(searchInput.value);
});

quoteForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = formDataToObject(quoteForm);
  const submitButton = quoteForm.querySelector("button[type='submit']");
  const originalButtonText = submitButton?.textContent;
  let sentSuccessfully = false;

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = t("btn.sending");
  }
  if (formNote) {
    formNote.textContent = t("form.sending");
    formNote.style.color = "#096dff";
  }

  try {
    await sendInquiry("Quote request", fields);
    if (formNote) {
      formNote.textContent = t("form.success");
      formNote.style.color = "#147a36";
    }
    quoteForm.reset();
    sentSuccessfully = true;
  } catch (error) {
    if (formNote) {
      formNote.textContent = error.message;
      formNote.style.color = "#b42318";
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      if (sentSuccessfully) {
        showSentButtonState(submitButton, originalButtonText);
      } else {
        submitButton.textContent = originalButtonText;
      }
    }
  }
});

if (productGrid) {
  renderProducts(products);
}
renderCategoryPage();
initCategoryRequestModal();
renderBrandLookupPage();
initCatalogTabs();
initBrandLookupLinks();
rotateBanners();
renderFooter();
initContactInfo();
initWhatsAppFloat();
initCountrySelects();
initSocialLinks();

document.addEventListener("nbh:langchange", () => {
  if (productGrid) {
    filterProducts(searchInput?.value || "");
  }
  renderCategoryPage();
  initCountrySelects();
  initWhatsAppFloat();
});
