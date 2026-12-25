/* M&S Onsite portfolio interactions */

const projects = [
  {
    id: 1,
    title: "Vuurtoreninspectie",
    result: "Volledige beelddocumentatie voor de restauratie",
    location: "Breskens, Nederland",
    categories: ["Inspecties"],
    description:
      "Een historische vuurtoren in Breskens die dringend geïnspecteerd moest worden, maar waar traditionele inspectiemethoden te gevaarlijk waren. Met onze drone vlogen we rondom de toren en legden elk detail vast. De restauratieplanners kregen een complete visuele documentatie die precies liet zien wat er aan de hand was, zonder dat iemand een voet op het dak hoefde te zetten.",
    tasks: [
      "Rondom de vuurtoren vliegen met hoge-resolutie camera's",
      "Elk structureel detail van dichtbij vastleggen",
      "Een complete 360° visuele documentatie samenstellen",
      "Rapportage opstellen die de restauratieplanners direct kunnen gebruiken",
    ],
    previewVideo: "videos/vuurtoren-web.mp4",
    images: [
      "images/web/project-1/vuurtorenfoto.webp",
      "images/web/project-1/vuurtoreninspectie.webp",
      "images/web/project-1/inspectieanalyse2.webp",
      "images/web/project-1/inspectieanalyse1.webp",
    ],
  },
  {
    id: 2,
    title: "Volumetrische meting",
    result: "3D-model met volumes binnen enkele uren",
    location: "Houthulst, België",
    categories: ["Opmetingen"],
    description:
      "Hoeveel zand ligt er nu eigenlijk op die hoop? In plaats van dagenlang met meetstokken rondlopen, vlogen we er even overheen. Binnen een paar uur had de klant een nauwkeurig 3D-model met exacte volumes. Transport kon direct gepland worden, zonder giswerk.",
    tasks: [
      "Over het materiaal vliegen en honderden foto's maken",
      "Die foto's verwerken tot een nauwkeurige 3D-puntenwolk",
      "Met software de exacte volumes berekenen",
      "Duidelijke rapportage met visualisaties opstellen",
    ],
    preview: "images/web/project-2/previewimageproject2.webp",
    images: [
      "images/web/project-2/puntenwolk.webp",
      "images/web/project-2/gradientkaart.webp",
      "images/web/project-2/volumeberekeningen.webp",
    ],
  },
  {
    id: 3,
    title: "As-built plan",
    result: "Alle leidingen ingetekend, klaar voor CAD",
    location: "Hamme-Mille, België",
    categories: ["Opmetingen"],
    description:
      "Na een bodemsanering lagen er overal sleuven en leidingen door elkaar. De vraag: waar ligt alles precies? We maakten een complete luchtfoto en tekenden alle leidingtracés in. Nu heeft de opdrachtgever een helder plan dat direct gebruikt kan worden voor verdere werkzaamheden of controle.",
    tasks: [
      "Het hele terrein vanuit de lucht fotograferen",
      "De foto's verwerken tot een gedetailleerde 3D-puntenwolk",
      "Alle leidingtracés digitaal intekenen op de luchtfoto",
      "Het plan exporteren naar DXF-formaat voor gebruik in CAD-software",
    ],
    preview: "images/web/project-3/orthofoto.webp",
    images: [
      "images/web/project-3/orthofoto.webp",
      "images/web/project-3/leidingtrace.webp",
      "images/web/project-3/dxf-export.webp",
    ],
  },
  {
    id: 4,
    title: "Bodemsanering",
    result: "Elke fase in beeld, van begin tot as-built",
    location: "Sint-Truiden, België",
    categories: ["Werfopvolging"],
    description:
      "Tijdens een bodemsanering in Sint-Truiden volgden we het hele proces op. We begonnen met de beginsituatie, vlogen regelmatig over tijdens de werkzaamheden en eindigden met een complete as-built documentatie. Elke fase werd vastgelegd: hoeveel grond werd verplaatst, welke oppervlaktes werden behandeld, en hoe het terrein er uiteindelijk uitzag. De opdrachtgever had zo altijd een actueel beeld van de voortgang.",
    tasks: [
      "Vastleggen van de beginsituatie van het terrein",
      "Regelmatig overvliegen tijdens de saneringswerkzaamheden",
      "3D-modellen opbouwen van elke fase",
      "Berekenen hoeveel grond verplaatst werd en welke oppervlaktes behandeld werden",
      "Complete as-built documentatie van het eindresultaat",
      "Voortgangsrapportage zodat de opdrachtgever altijd op de hoogte was",
    ],
    preview: "images/web/project-4/previewimageproject4.webp",
    images: [
      "images/web/project-4/beginsituatie-terrein.webp",
      "images/web/project-4/drone-opmeting-uitvoering.webp",
      "images/web/project-4/puntenwolk-terrein.webp",
      "images/web/project-4/oppervlakteberekeningen.webp",
      "images/web/project-4/volume-analyse.webp",
      "images/web/project-4/eindresultaat.webp",
      "images/web/project-4/asbuilt-plan.webp",
    ],
  },
  {
    id: 5,
    title: "Monitoring waterbeheersing",
    result: "Drie maanden lang gevolgd hoe het water zakte",
    location: "Rijmenam, België",
    categories: ["Monitoring"],
    description:
      "Drie maanden lang monitorden we overstromingsgebieden in Rijmenam. Elke paar weken vlogen we over het gebied en zagen we precies hoe het water zich terugtrok. Door de beelden naast elkaar te leggen, ontstond er een duidelijk beeld van de waterdynamiek. Die data hielp bij het nemen van beslissingen over waterbeheer en gebiedsherstel.",
    tasks: [
      "Elke paar weken over de overstromingsgebieden vliegen",
      "De opnames verwerken tot gedetailleerde orthofoto's en 3D-modellen",
      "Analyseren hoe het wateroppervlak veranderde en zich terugtrok",
      "Kaarten en modellen opstellen die helpen bij waterbeheerbeslissingen",
    ],
    preview: "images/web/project-5/waterbeheersingbanner.webp",
    images: [
      "images/web/project-5/2024-02-29-origineel.webp",
      "images/web/project-5/2024-02-29-opmeting.webp",
      "images/web/project-5/2024-03-25-origineel.webp",
      "images/web/project-5/2024-03-25-opmeting.webp",
      "images/web/project-5/2024-04-22-origineel.webp",
      "images/web/project-5/2024-04-22-opmeting.webp",
    ],
  },
  {
    id: 6,
    title: "Dakinspectie",
    result: "Losse dakpannen en schade aangeduid",
    location: "Izegem, België",
    categories: ["Inspecties"],
    description:
      "Een dak inspecteren zonder erop te moeten klimmen? We vlogen er overheen, maakten honderden foto's en stelden daar één scherpe orthofoto van samen. Onze software markeerde automatisch alle probleemzones: losse dakpannen, een beschadigd raam, zelfs nestvorming. De klant kreeg een duidelijk rapport met precies aangegeven wat er moet gebeuren, zonder dat iemand het dak op hoefde.",
    tasks: [
      "Over het dak vliegen en honderden foto's maken",
      "Die foto's samenvoegen tot één scherpe orthofoto van het hele dak",
      "Met 3D-software automatisch alle probleemzones markeren",
      "Een visueel rapport opstellen met duidelijke aanbevelingen",
    ],
    preview: "images/web/project-6/analysezone.webp",
    images: [
      "images/web/project-6/analysezone.webp",
      "images/web/project-6/observatiepunten.webp",
      "images/web/project-6/detail-schouw.webp",
      "images/web/project-6/identificatie-losse-dakpannen.webp",
      "images/web/project-6/detail-nestvorming.webp",
      "images/web/project-6/detail-raam.webp",
    ],
  },
  {
    id: 7,
    title: "Meting stockdepot",
    result: "Alle stockvolumes binnen een dag",
    location: "Brugge, België",
    categories: ["Opmetingen"],
    description:
      "Een zand- en grinddepot in Brugge dat regelmatig geïnventariseerd moet worden. In plaats van dagenlang meten, vliegen we er even overheen. Binnen een dag heeft de klant een nauwkeurig overzicht van alle stockvolumes, met duidelijke visualisaties. Zo kunnen ze hun voorraadbeheer en planning veel beter afstemmen.",
    tasks: [
      "Flexibel inplannen wanneer de opmeting het beste uitkomt",
      "Over het hele depot vliegen en alle stocks fotograferen",
      "Voor elke stock het exacte volume berekenen",
      "Een overzichtelijke rapportage opstellen met duidelijke visualisaties",
    ],
    preview: "images/web/project-7/header.webp",
    images: [
      "images/web/project-7/drone-depot.webp",
      "images/web/project-7/sateliet-volumes.webp",
      "images/web/project-7/volume-rapport.webp",
    ],
  },
  {
    id: 8,
    title: "Plaatsbeschrijving",
    result: "Volledige gevel vastgelegd in detailfoto's",
    location: "Kruibeke, België",
    categories: ["Plaatsbeschrijving"],
    description:
      "Voor een plaatsbeschrijving in Kruibeke moest de volledige gevel gedocumenteerd worden. We vlogen systematisch langs de gevel en maakten een grid van hoge-resolutie foto's. Elke steen, elke scheur, elk detail werd vastgelegd in een complete visuele documentatie, perfect geschikt voor renovatieplanning. Na de werkzaamheden kunnen we opnieuw vliegen en direct vergelijken wat er veranderd is.",
    tasks: [
      "De drone positioneren en een systematisch grid instellen",
      "Langs de hele gevel vliegen en hoge-resolutie foto's maken volgens het grid",
      "Alle detailfoto's bundelen in een gestructureerde rapportage",
    ],
    preview: "images/web/project-8/project8header.webp",
    images: [
      "images/web/project-8/foto1.webp",
      "images/web/project-8/foto2.webp",
      "images/web/project-8/foto3.webp",
      "images/web/project-8/foto4.webp",
      "images/web/project-8/foto5.webp",
      "images/web/project-8/foto6.webp",
      "images/web/project-8/foto7.webp",
      "images/web/project-8/foto8.webp",
      "images/web/project-8/foto9.webp",
    ],
  },
];

/* --------------------------------------------------------------------------
   DOM refs
   -------------------------------------------------------------------------- */

const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const projectGrid = document.getElementById("project-grid");
const projectModal = document.getElementById("project-modal");
const certModal = document.getElementById("cert-modal");
const cookieBanner = document.getElementById("cookie-banner");

document.getElementById("year").textContent = new Date().getFullYear();

/* --------------------------------------------------------------------------
   Header scroll + mobile nav
   -------------------------------------------------------------------------- */

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

let menuScrollY = 0;

function isMenuOpen() {
  return header.classList.contains("menu-open");
}

function openMenu() {
  menuScrollY = window.scrollY || window.pageYOffset || 0;
  header.classList.add("menu-open");
  document.body.classList.add("menu-open");
  document.body.style.top = `-${menuScrollY}px`;
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Menu sluiten");
}

function unlockMenu() {
  if (!isMenuOpen()) return false;
  header.classList.remove("menu-open");
  document.body.classList.remove("menu-open");
  document.body.style.top = "";
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Menu openen");
  return true;
}

function closeMenu() {
  if (!unlockMenu()) return;
  restoreScrollY(menuScrollY);
}

function restoreScrollY(y) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, y);
  requestAnimationFrame(() => {
    window.scrollTo(0, y);
    html.style.scrollBehavior = previous;
  });
}

function scrollToSection(id) {
  const target =
    !id || id === "top"
      ? document.getElementById("top") || document.body
      : document.getElementById(id);
  if (!target) return;

  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, menuScrollY);
  html.style.scrollBehavior = previous;

  requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

navToggle.addEventListener("click", () => {
  if (isMenuOpen()) closeMenu();
  else openMenu();
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href") || "";
    if (!href.startsWith("#")) {
      closeMenu();
      return;
    }

    e.preventDefault();
    const id = href.slice(1);
    if (unlockMenu()) {
      scrollToSection(id);
    } else {
      const target =
        !id || id === "top"
          ? document.getElementById("top") || document.body
          : document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    history.pushState(null, "", href);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen()) {
    closeMenu();
    navToggle.focus();
  }
});

/* --------------------------------------------------------------------------
   Hero-video en WhatsApp-knop
   -------------------------------------------------------------------------- */

const heroVideo = document.querySelector(".hero-media video");
if (heroVideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroVideo.removeAttribute("autoplay");
  heroVideo.pause();
}

/* De zwevende knop wijkt waar al een grote WhatsApp-knop staat: in de hero en bij contact */
const waFloat = document.querySelector(".wa-float");
if (waFloat) {
  const inView = new Set();
  const waObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      waFloat.classList.toggle("is-away", inView.size > 0);
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll(".hero, .contact").forEach((s) => waObserver.observe(s));
}

/* --------------------------------------------------------------------------
   Projectenoverzicht
   -------------------------------------------------------------------------- */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Kleine variant (720px) voor miniaturen */
function smallImg(src) {
  return src.replace(/^(images\/web\/project-.*)\.webp$/, "$1-sm.webp");
}

const PRICE_LINK =
  "https://wa.me/32491150887?text=Hallo%2C%20ik%20wil%20graag%20een%20prijs%20voor%20een%20gelijkaardig%20project.%0A%0ALocatie%3A%20%0AWat%20ik%20wil%20weten%3A%20%0AGewenste%20datum%3A%20";

let visibleProjects = projects;

function mediaLabel(p) {
  const photos = `${p.images.length} beelden`;
  return p.previewVideo ? `Video en ${photos}` : photos;
}

function renderProjects(filter) {
  visibleProjects = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  const cards = visibleProjects.map(
    (p) => `
      <li class="project-card">
        <div class="project-card-media">
          <img src="${smallImg(p.preview || p.images[0])}" alt="" loading="lazy" decoding="async" width="720" height="540" />
          <span class="project-card-count">${mediaLabel(p)}</span>
        </div>
        <h3><button type="button" data-project="${p.id}" aria-haspopup="dialog">${escapeHtml(p.title)}</button></h3>
        <p class="project-card-result">${escapeHtml(p.result)}</p>
        <p class="project-card-place">${escapeHtml(p.location)}</p>
      </li>`
  );

  if (filter !== "all") {
    cards.push(`
      <li class="project-ask">
        <h3>Een gelijkaardig project?</h3>
        <p>Stuur de locatie en wat u wilt weten, dan bekijken we de aanpak en de prijs.</p>
        <a class="btn btn-primary" href="${PRICE_LINK}" target="_blank" rel="noopener noreferrer">Vraag een prijs</a>
      </li>`);
  }

  projectGrid.innerHTML = cards.join("");
}

projectGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-project]");
  if (btn) openProjectModal(projects.find((p) => p.id === Number(btn.dataset.project)));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  const filter = btn.dataset.filter;
  const total = filter === "all" ? projects.length : projects.filter((p) => p.categories.includes(filter)).length;
  btn.insertAdjacentHTML("beforeend", ` <span class="filter-count">${total}</span>`);
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    renderProjects(filter);
  });
});

renderProjects("all");

/* Links bij de diensten openen de projecten met de juiste filter */
document.querySelectorAll("[data-show-projects]").forEach((link) => {
  link.addEventListener("click", () => {
    const btn = document.querySelector(`.filter-btn[data-filter="${link.dataset.showProjects}"]`);
    if (btn) btn.click();
  });
});


/* --------------------------------------------------------------------------
   Project modal
   -------------------------------------------------------------------------- */

let activeMediaIndex = 0;
let activeProject = null;
const modalNext = document.getElementById("modal-next");
const modalGalleryPrev = document.getElementById("modal-gallery-prev");
const modalGalleryNext = document.getElementById("modal-gallery-next");
const modalGalleryCounter = document.getElementById("modal-gallery-counter");

function setGalleryMedia(project, index) {
  activeMediaIndex = index;
  const main = document.getElementById("modal-gallery-main");
  const total = project.images.length;
  const src = project.images[index];

  if (index === 0 && project.previewVideo) {
    main.innerHTML = `<video src="${project.previewVideo}" controls autoplay playsinline muted loop poster="images/web/project-1/vuurtoren-poster.webp"></video>`;
  } else {
    main.innerHTML = `<img src="${src}" alt="${escapeHtml(project.title)}, beeld ${index + 1}" />`;
  }

  modalGalleryCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  modalGalleryPrev.disabled = total <= 1;
  modalGalleryNext.disabled = total <= 1;

  document.querySelectorAll(".modal-thumb").forEach((thumb, i) => {
    thumb.classList.toggle("is-active", i === index);
  });

  const activeThumb = document.querySelector(".modal-thumb.is-active");
  if (activeThumb) {
    const thumbs = document.getElementById("modal-thumbs");
    const left = activeThumb.offsetLeft - (thumbs.clientWidth - activeThumb.clientWidth) / 2;
    thumbs.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }
}

function openProjectModal(project) {
  activeProject = project;
  const meta = document.getElementById("modal-meta");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const tasks = document.getElementById("modal-tasks");
  const thumbs = document.getElementById("modal-thumbs");

  const chips = [
    `<span class="modal-chip">${escapeHtml(project.location)}</span>`,
    ...project.categories.map((c) => `<span class="modal-chip">${escapeHtml(c)}</span>`),
  ];
  meta.innerHTML = chips.join("");

  title.textContent = project.title;
  document.getElementById("modal-result").textContent = project.result;
  desc.textContent = project.description;
  document.querySelector(".modal-body-main").scrollTop = 0;
  projectModal.querySelector(".project-dialog").scrollTop = 0;
  tasks.innerHTML = project.tasks.map((t) => `<li>${escapeHtml(t)}</li>`).join("");

  thumbs.innerHTML = project.images
    .map(
      (src, i) => `
      <button type="button" class="modal-thumb${i === 0 ? " is-active" : ""}" data-index="${i}" aria-label="Beeld ${i + 1}">
        <img src="${smallImg(src)}" alt="" loading="lazy" />
      </button>
    `
    )
    .join("");

  thumbs.querySelectorAll(".modal-thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      setGalleryMedia(project, Number(thumb.dataset.index));
    });
  });

  setGalleryMedia(project, 0);

  const next = visibleProjects[(visibleProjects.indexOf(project) + 1) % visibleProjects.length];
  modalNext.hidden = next === project;
  modalNext.querySelector("span").textContent = next.title;
  modalNext.onclick = () => openProjectModal(next);

  if (!projectModal.classList.contains("is-open")) openModal(projectModal);
}

modalGalleryPrev.addEventListener("click", () => {
  if (!activeProject) return;
  const next = (activeMediaIndex - 1 + activeProject.images.length) % activeProject.images.length;
  setGalleryMedia(activeProject, next);
});

modalGalleryNext.addEventListener("click", () => {
  if (!activeProject) return;
  const next = (activeMediaIndex + 1) % activeProject.images.length;
  setGalleryMedia(activeProject, next);
});

/* Swipe through modal gallery on mobile */
let modalTouchStartX = 0;
const modalGalleryMain = document.getElementById("modal-gallery-main");
modalGalleryMain.addEventListener(
  "touchstart",
  (e) => {
    modalTouchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);
modalGalleryMain.addEventListener(
  "touchend",
  (e) => {
    if (!activeProject || activeProject.images.length < 2) return;
    const dx = e.changedTouches[0].screenX - modalTouchStartX;
    if (Math.abs(dx) < 45) return;
    const next =
      dx < 0
        ? (activeMediaIndex + 1) % activeProject.images.length
        : (activeMediaIndex - 1 + activeProject.images.length) % activeProject.images.length;
    setGalleryMedia(activeProject, next);
  },
  { passive: true }
);

document.querySelectorAll(".modal-contact-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    closeModal(projectModal);
    setTimeout(() => {
      document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    }, 320);
  });
});

let modalScrollY = 0;
let modalTrigger = null;

function openModal(modal) {
  if (typeof closeMenu === "function") closeMenu();
  modalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modalScrollY = window.scrollY || window.pageYOffset || 0;
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-open"));
  document.body.classList.add("modal-open");
  document.body.style.top = `-${modalScrollY}px`;
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn instanceof HTMLElement) {
    closeBtn.focus({ preventScroll: true });
  }
}

function closeModal(modal) {
  const y = modalScrollY;
  const trigger = modalTrigger;
  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  document.body.style.top = "";
  restoreScrollY(y);
  if (trigger && document.contains(trigger)) {
    trigger.focus({ preventScroll: true });
  }
  modalTrigger = null;
  setTimeout(() => {
    modal.hidden = true;
    const video = modal.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }, 300);
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => {
    const modal = el.closest(".modal");
    if (modal) closeModal(modal);
  });
});

document.addEventListener("keydown", (e) => {
  if (projectModal.classList.contains("is-open") && activeProject) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      const next = (activeMediaIndex - 1 + activeProject.images.length) % activeProject.images.length;
      setGalleryMedia(activeProject, next);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (activeMediaIndex + 1) % activeProject.images.length;
      setGalleryMedia(activeProject, next);
      return;
    }
  }

  if (e.key === "Escape") {
    if (projectModal.classList.contains("is-open")) closeModal(projectModal);
    if (certModal.classList.contains("is-open")) closeModal(certModal);
  }
});

document.getElementById("open-cert").addEventListener("click", () => {
  openModal(certModal);
});

/* --------------------------------------------------------------------------
   Cookie consent
   -------------------------------------------------------------------------- */

const COOKIE_KEY = "ms_onsite_cookie_consent";

function showCookieBanner() {
  cookieBanner.hidden = false;
  requestAnimationFrame(() => cookieBanner.classList.add("is-visible"));
}

function hideCookieBanner(value) {
  localStorage.setItem(COOKIE_KEY, value);
  cookieBanner.classList.remove("is-visible");
  setTimeout(() => {
    cookieBanner.hidden = true;
  }, 400);
}

if (!localStorage.getItem(COOKIE_KEY)) {
  setTimeout(showCookieBanner, 800);
}

document.getElementById("cookie-accept").addEventListener("click", () => {
  hideCookieBanner("accepted");
  if (window.msConsent) window.msConsent.grant();
});

document.getElementById("cookie-reject").addEventListener("click", () => {
  hideCookieBanner("rejected");
  if (window.msConsent) window.msConsent.deny();
});

const cookieSettingsLink = document.getElementById("cookie-settings");
if (cookieSettingsLink) {
  cookieSettingsLink.addEventListener("click", (e) => {
    e.preventDefault();
    showCookieBanner();
  });
}

/* --------------------------------------------------------------------------
   Before / after compare slider
   -------------------------------------------------------------------------- */

const comparePairs = {
  water: {
    before: "images/web/project-5/2024-02-29-origineel.webp",
    after: "images/web/project-5/2024-04-22-origineel.webp",
    zoom: 1.28,
    origin: "38% 45%",
    beforeLabel: "Februari",
    afterLabel: "April",
    caption:
      "Monitoring waterbeheersing in Rijmenam: dezelfde locatie in februari en april. Zo ziet u hoe het water zich terugtrekt.",
  },
  sanering: {
    before: "images/web/project-4/beginsituatie-terrein.webp",
    after: "images/web/project-4/eindresultaat.webp",
    beforeLabel: "Begin",
    afterLabel: "Eind",
    caption:
      "Bodemsanering in Sint-Truiden: van beginsituatie tot eindresultaat. Duidelijke voortgang vanaf dezelfde hoogte.",
  },
  analyse: {
    before: "images/web/project-5/2024-02-29-origineel.webp",
    after: "images/web/project-5/2024-02-29-opmeting.webp",
    start: 34,
    zoom: 1.28,
    origin: "38% 45%",
    beforeLabel: "Luchtbeeld",
    afterLabel: "Analyse",
    caption:
      "Van luchtbeeld naar bruikbare analyse: het overstromingsgebied wordt afgebakend op dezelfde opname.",
  },
};

const baSlider = document.getElementById("ba-slider");
const baBefore = document.getElementById("ba-before");
const baAfter = document.getElementById("ba-after");
const baHandle = document.getElementById("ba-handle");
const baLabelBefore = document.getElementById("ba-label-before");
const baLabelAfter = document.getElementById("ba-label-after");
const compareCaption = document.getElementById("compare-caption");

function setBaPosition(pct) {
  if (!baBefore || !baHandle) return;
  const clamped = Math.min(Math.max(pct, 0), 100);
  baBefore.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
  baHandle.style.left = `${clamped}%`;
  baSlider.setAttribute("aria-valuenow", String(Math.round(clamped)));
}

function loadComparePair(key) {
  const pair = comparePairs[key];
  if (!pair || !baBefore || !baAfter) return;

  const beforeImg = baBefore.querySelector("img");
  const afterImg = baAfter.querySelector("img");
  if (beforeImg) beforeImg.src = pair.before;
  if (afterImg) afterImg.src = pair.after;

  /* Inzoomen zodat de lege randen van de orthofoto buiten beeld vallen */
  [beforeImg, afterImg].forEach((img) => {
    if (!img) return;
    img.style.transform = pair.zoom ? `scale(${pair.zoom})` : "";
    img.style.transformOrigin = pair.origin || "";
  });

  if (baLabelBefore) baLabelBefore.textContent = pair.beforeLabel;
  if (baLabelAfter) baLabelAfter.textContent = pair.afterLabel;
  if (compareCaption) compareCaption.textContent = pair.caption;

  setBaPosition(pair.start || 50);
}

if (baSlider) {
  loadComparePair("analyse");

  function pctFromEvent(e) {
    const rect = baSlider.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  }

  /* Pointer events: horizontaal slepen, verticaal scrollen blijft werken op gsm */
  baSlider.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    baSlider.setPointerCapture(e.pointerId);
    setBaPosition(pctFromEvent(e));
  });
  baSlider.addEventListener("pointermove", (e) => {
    if (baSlider.hasPointerCapture(e.pointerId)) setBaPosition(pctFromEvent(e));
  });

  baSlider.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const current = parseFloat(baHandle.style.left) || 50;
    setBaPosition(current + (e.key === "ArrowRight" ? 4 : -4));
  });
}

document.querySelectorAll(".compare-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".compare-tab").forEach((tab) => {
      tab.classList.remove("is-active");
      tab.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-pressed", "true");
    loadComparePair(btn.dataset.compare);
  });
});
