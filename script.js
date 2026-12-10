/**
 * ============================================================================
 * IZZARAH — "TRY THE LOOK" CONFIGURATION & DATA
 * ============================================================================
 * 1. Update WHATSAPP_NUMBER (country code + digits, no '+' or spaces) for
 *    WhatsApp checkout & Contact Us enquiry links.
 * 2. Update CONTACT_INFO below with your real atelier address, mobile, & email.
 * 3. Edit the DATA array below to update looks, hotspot coordinates (x%, y%),
 *    product names, colours, prices, sizes, and image paths.
 * 4. Place your own transparent PNG photos inside:
 *      - models/model1.png ... models/model5.png
 *      - products/item1.png ... products/item15.png
 * ============================================================================
 */

const WHATSAPP_NUMBER = "15558421930";
const CONTACT_INFO = {
  email: "concierge@izzarah.com",
  phoneDisplay: "+1 (555) 842-1930",
  phoneHref: "tel:+15558421930",
  address: "142 Mercer Atelier Row, Suite 4B, SoHo, New York, NY 10012",
  hours: "Mon – Sat, 10:00 – 19:00",
  location: "Private fittings available"
};
const STORAGE_KEY = "izzarah_bag_v1";

const DATA = [
  {
    id: "look-1",
    kicker: "Look 01",
    name: "Atelier Trench",
    image: "models/model1.png",
    products: [
      {
        id: "p1",
        name: "Camel Atelier Trench",
        colour: "Warm Camel",
        price: 340,
        image: "products/item1.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 38, y: 40 }
      },
      {
        id: "p2",
        name: "Fine Ribbed Knit",
        colour: "Obsidian",
        price: 110,
        image: "products/item2.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 28 }
      },
      {
        id: "p3",
        name: "Espresso Wide Trousers",
        colour: "Dark Espresso",
        price: 185,
        image: "products/item3.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 53, y: 69 }
      }
    ]
  },
  {
    id: "look-2",
    kicker: "Look 02",
    name: "Evening Drape",
    image: "models/model2.png",
    products: [
      {
        id: "p4",
        name: "Structured Noir Blazer",
        colour: "Charcoal Black",
        price: 290,
        image: "products/item4.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 37, y: 37 }
      },
      {
        id: "p5",
        name: "Claret Silk Slip Dress",
        colour: "Deep Burgundy",
        price: 235,
        image: "products/item5.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 52, y: 56 }
      },
      {
        id: "p6",
        name: "Minimalist Leather Heels",
        colour: "Black Calfskin",
        price: 210,
        image: "products/item6.png",
        sizes: ["36", "37", "38", "39", "40"],
        hotspot: { x: 43, y: 92 }
      }
    ]
  },
  {
    id: "look-3",
    kicker: "Look 03",
    name: "Soft Tailoring",
    image: "models/model3.png",
    products: [
      {
        id: "p7",
        name: "Taupe Wool Overcoat",
        colour: "Warm Taupe",
        price: 380,
        image: "products/item7.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 38, y: 42 }
      },
      {
        id: "p8",
        name: "Champagne Silk Blouse",
        colour: "Champagne Sand",
        price: 165,
        image: "products/item8.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 29 }
      },
      {
        id: "p9",
        name: "Pleated Charcoal Skirt",
        colour: "Slate Charcoal",
        price: 195,
        image: "products/item9.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 61 }
      },
      {
        id: "p10",
        name: "Espresso Ankle Boots",
        colour: "Espresso Leather",
        price: 245,
        image: "products/item12.png",
        sizes: ["36", "37", "38", "39", "40"],
        hotspot: { x: 45, y: 89 }
      }
    ]
  },
  {
    id: "look-4",
    kicker: "Look 04",
    name: "Monochrome Knit",
    image: "models/model4.png",
    products: [
      {
        id: "p11",
        name: "Cashmere Turtleneck",
        colour: "Heather Charcoal",
        price: 220,
        image: "products/item10.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 31 }
      },
      {
        id: "p12",
        name: "Stone Wool Column Skirt",
        colour: "Warm Stone",
        price: 175,
        image: "products/item11.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 63 }
      },
      {
        id: "p13",
        name: "Minimalist Leather Flats",
        colour: "Soft Black",
        price: 160,
        image: "products/item15.png",
        sizes: ["36", "37", "38", "39", "40"],
        hotspot: { x: 45, y: 94 }
      }
    ]
  },
  {
    id: "look-5",
    kicker: "Look 05",
    name: "Sage Column",
    image: "models/model5.png",
    products: [
      {
        id: "p14",
        name: "Sage Tailored Jacket",
        colour: "Muted Sage",
        price: 260,
        image: "products/item13.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 39, y: 34 }
      },
      {
        id: "p15",
        name: "Sleek Column Skirt",
        colour: "Noir",
        price: 170,
        image: "products/item14.png",
        sizes: ["XS", "S", "M", "L"],
        hotspot: { x: 50, y: 63 }
      },
      {
        id: "p16",
        name: "Minimalist Leather Flats",
        colour: "Soft Black",
        price: 160,
        image: "products/item15.png",
        sizes: ["36", "37", "38", "39", "40"],
        hotspot: { x: 45, y: 94 }
      }
    ]
  }
];

/* ============================================================================
 * STATE & DOM REFERENCES
 * ============================================================================ */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const dur = (seconds) => (prefersReducedMotion ? 0.01 : seconds);

const loader = document.getElementById("loader");
const loaderBar = document.getElementById("loaderBar");
const cursorLabel = document.getElementById("cursorLabel");
const brandWordmark = document.getElementById("brandWordmark");
const bagTrigger = document.getElementById("bagTrigger");
const bagCountEl = document.getElementById("bagCount");

const headingHome = document.getElementById("headingHome");
const headingLook = document.getElementById("headingLook");
const lookCounter = document.getElementById("lookCounter");
const lookKicker = document.getElementById("lookKicker");
const lookTitle = document.getElementById("lookTitle");

const stage = document.getElementById("stage");
const detailControls = document.getElementById("detailControls");
const backBtn = document.getElementById("backBtn");
const sizeGuideBtn = document.getElementById("sizeGuideBtn");
const shareLookBtn = document.getElementById("shareLookBtn");
const prevLookBtn = document.getElementById("prevLookBtn");
const nextLookBtn = document.getElementById("nextLookBtn");
const modelsStage = document.getElementById("modelsStage");
const mobileLookDots = document.getElementById("mobileLookDots");
const mobileDeckKicker = document.getElementById("mobileDeckKicker");
const mobileDeckTitle = document.getElementById("mobileDeckTitle");
const mobileShopPill = document.getElementById("mobileShopPill");

const productsPanel = document.getElementById("productsPanel");
const productsList = document.getElementById("productsList");
const fullLookTotal = document.getElementById("fullLookTotal");
const shopAllBtn = document.getElementById("shopAllBtn");

const bagBackdrop = document.getElementById("bagBackdrop");
const bagDrawer = document.getElementById("bagDrawer");
const bagCloseBtn = document.getElementById("bagCloseBtn");
const bagItemsEl = document.getElementById("bagItems");
const bagDrawerCountText = document.getElementById("bagDrawerCountText");
const bagTotalAmount = document.getElementById("bagTotalAmount");
const whatsappBtn = document.getElementById("whatsappBtn");
const contactTrigger = document.getElementById("contactTrigger");
const footerContactBtn = document.getElementById("footerContactBtn");
const contactBackdrop = document.getElementById("contactBackdrop");
const contactDrawer = document.getElementById("contactDrawer");
const contactCloseBtn = document.getElementById("contactCloseBtn");
const contactWhatsappBtn = document.getElementById("contactWhatsappBtn");
const contactEmailLink = document.getElementById("contactEmailLink");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const contactPhoneLink = document.getElementById("contactPhoneLink");
const copyPhoneBtn = document.getElementById("copyPhoneBtn");
const contactAddressText = document.getElementById("contactAddressText");
const copyAddressBtn = document.getElementById("copyAddressBtn");
const contactHoursText = document.getElementById("contactHoursText");
const contactLocationText = document.getElementById("contactLocationText");
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactReply = document.getElementById("contactReply");
const contactTopic = document.getElementById("contactTopic");
const contactMessage = document.getElementById("contactMessage");
const contactFormStatus = document.getElementById("contactFormStatus");
const sizeModalBackdrop = document.getElementById("sizeModalBackdrop");
const sizeModal = document.getElementById("sizeModal");
const sizeModalCloseBtn = document.getElementById("sizeModalCloseBtn");
const toastEl = document.getElementById("toast");

let activeLookIndex = null;
let tappedIndex = null;
let mobileFocusIndex = 2; // Center model (Look 03) highlighted by default on mobile
let isAnimating = false;
let bag = loadBag();
let selectedSizes = {}; // { [productId]: size }
let toastTimer = null;

// GSAP quickTo setters for smooth custom cursor
const cursorXTo = gsap.quickTo(cursorLabel, "x", { duration: 0.2, ease: "power3.out" });
const cursorYTo = gsap.quickTo(cursorLabel, "y", { duration: 0.2, ease: "power3.out" });

/* ============================================================================
 * HELPERS
 * ============================================================================ */
function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US")}`;
}

function padIndex(i) {
  return String(i + 1).padStart(2, "0");
}

function isMobileLayout() {
  return window.innerWidth <= 768;
}

function showCursorLabel(show) {
  if (isMobileLayout() || prefersReducedMotion) return;
  gsap.to(cursorLabel, {
    opacity: show ? 1 : 0,
    scale: show ? 1 : 0.9,
    duration: 0.22,
    ease: "power2.out",
    overwrite: "auto"
  });
}

function showToast(message) {
  toastEl.textContent = message;
  gsap.killTweensOf(toastEl);
  gsap.fromTo(
    toastEl,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: dur(0.32), ease: "power3.out" }
  );
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    gsap.to(toastEl, { opacity: 0, y: 12, duration: dur(0.28), ease: "power2.in" });
  }, 2400);
}

/* ============================================================================
 * IMAGE PRELOADER
 * ============================================================================ */
function preloadAllImages() {
  const urls = new Set();
  DATA.forEach((look) => {
    urls.add(look.image);
    look.products.forEach((p) => urls.add(p.image));
  });

  const list = Array.from(urls);
  let loaded = 0;

  return new Promise((resolve) => {
    if (list.length === 0) {
      resolve();
      return;
    }

    const onStep = () => {
      loaded += 1;
      const pct = Math.round((loaded / list.length) * 100);
      loaderBar.style.width = `${pct}%`;
      if (loaded >= list.length) resolve();
    };

    list.forEach((src) => {
      const img = new Image();
      img.onload = onStep;
      img.onerror = onStep;
      img.src = src;
    });
  });
}

/* ============================================================================
 * HOME VIEW RENDER & HOVER / TAP INTERACTIONS
 * ============================================================================ */
function renderModels() {
  modelsStage.innerHTML = "";

  DATA.forEach((look, index) => {
    const slot = document.createElement("div");
    slot.className = "model-slot";
    slot.dataset.index = String(index);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "model-btn";
    btn.setAttribute("aria-label", `${look.kicker}: ${look.name} — View look`);

    const img = document.createElement("img");
    img.className = "model-img";
    img.src = look.image;
    img.alt = `${look.kicker} — ${look.name}`;
    img.draggable = false;

    const shadow = document.createElement("div");
    shadow.className = "model-shadow";
    shadow.setAttribute("aria-hidden", "true");

    const hotspotLayer = document.createElement("div");
    hotspotLayer.className = "hotspot-layer";
    hotspotLayer.setAttribute("aria-hidden", "true");

    look.products.forEach((product) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hotspot-dot";
      dot.style.left = `${product.hotspot.x}%`;
      dot.style.top = `${product.hotspot.y}%`;
      dot.dataset.productId = product.id;
      dot.setAttribute("aria-label", `Highlight ${product.name}`);

      dot.addEventListener("mouseenter", () => highlightPair(product.id, true));
      dot.addEventListener("mouseleave", () => highlightPair(product.id, false));
      dot.addEventListener("focus", () => highlightPair(product.id, true));
      dot.addEventListener("blur", () => highlightPair(product.id, false));
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        focusProductCard(product.id);
      });

      hotspotLayer.appendChild(dot);
    });

    btn.appendChild(img);
    btn.appendChild(shadow);
    slot.appendChild(btn);
    slot.appendChild(hotspotLayer);

    // Desktop Hover
    slot.addEventListener("pointerenter", (e) => {
      if (activeLookIndex !== null || e.pointerType !== "mouse") return;
      applyHomeHighlight(index);
      showCursorLabel(true);
    });

    slot.addEventListener("pointermove", (e) => {
      if (activeLookIndex !== null || e.pointerType !== "mouse") return;
      cursorXTo(e.clientX + 14);
      cursorYTo(e.clientY - 18);
    });

    slot.addEventListener("pointerleave", (e) => {
      if (activeLookIndex !== null || e.pointerType !== "mouse") return;
      clearHomeHighlight();
      showCursorLabel(false);
    });

    // Click & Mobile 3D Deck Behavior
    btn.addEventListener("click", () => {
      if (activeLookIndex !== null || isAnimating) return;

      if (isMobileLayout()) {
        if (mobileFocusIndex !== index) {
          mobileFocusIndex = index;
          layoutMobileDeck(false);
          return;
        }
        openLook(index);
        return;
      }

      tappedIndex = null;
      showCursorLabel(false);
      openLook(index);
    });

    modelsStage.appendChild(slot);
  });

  renderMobileDeckDots();
}

function renderMobileDeckDots() {
  if (!mobileLookDots) return;
  mobileLookDots.innerHTML = "";
  DATA.forEach((look, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "mobile-dot-btn";
    dot.textContent = padIndex(index);
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `${look.kicker}: ${look.name}`);
    dot.addEventListener("click", () => {
      if (activeLookIndex !== null || isAnimating) return;
      mobileFocusIndex = index;
      layoutMobileDeck(false);
    });
    mobileLookDots.appendChild(dot);
  });
  updateMobileDeckUI();
}

function updateMobileDeckUI() {
  const look = DATA[mobileFocusIndex];
  if (!look || !mobileDeckKicker) return;
  mobileDeckKicker.textContent = `${look.kicker.toUpperCase()} · SWIPE`;
  mobileDeckTitle.textContent = look.name;
  const dots = mobileLookDots.querySelectorAll(".mobile-dot-btn");
  dots.forEach((d, i) => {
    const isActive = i === mobileFocusIndex;
    d.classList.toggle("is-active", isActive);
    d.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function getMobileDeckTarget(index) {
  const d = index - mobileFocusIndex;
  const absD = Math.abs(d);
  if (d === 0) {
    return { xPercent: -50, x: 0, y: 0, scale: 1, opacity: 1, filter: "blur(0px)", z: 30 };
  }
  if (absD === 1) {
    return { xPercent: -50, x: d * 96, y: 12, scale: 0.78, opacity: 0.58, filter: "blur(1.5px)", z: 20 };
  }
  return { xPercent: -50, x: d * 82, y: 24, scale: 0.62, opacity: 0.24, filter: "blur(3px)", z: 10 };
}

function layoutMobileDeck(immediate = false, customDuration = 0.62) {
  if (!isMobileLayout()) return;
  updateMobileDeckUI();
  const slots = getModelSlots();
  slots.forEach((slot, i) => {
    const t = getMobileDeckTarget(i);
    slot.style.zIndex = String(t.z);
    if (immediate) {
      gsap.set(slot, {
        xPercent: t.xPercent,
        x: t.x,
        y: t.y,
        scale: t.scale,
        opacity: t.opacity,
        filter: t.filter
      });
    } else {
      gsap.to(slot, {
        xPercent: t.xPercent,
        x: t.x,
        y: t.y,
        scale: t.scale,
        opacity: t.opacity,
        filter: t.filter,
        duration: dur(customDuration),
        ease: "power3.out",
        overwrite: "auto"
      });
    }
  });
}

function getModelSlots() {
  return Array.from(modelsStage.querySelectorAll(".model-slot"));
}

function playEntranceAnimation() {
  const slots = getModelSlots();

  if (isMobileLayout()) {
    updateMobileDeckUI();
    slots.forEach((slot, i) => {
      const t = getMobileDeckTarget(i);
      slot.style.zIndex = String(t.z);
      gsap.fromTo(
        slot,
        { xPercent: t.xPercent, x: t.x, y: t.y + 42, scale: t.scale, opacity: 0, filter: "blur(12px)" },
        {
          xPercent: t.xPercent,
          x: t.x,
          y: t.y,
          scale: t.scale,
          opacity: t.opacity,
          filter: t.filter,
          duration: dur(0.85),
          delay: prefersReducedMotion ? 0 : Math.abs(i - mobileFocusIndex) * 0.08,
          ease: "power3.out"
        }
      );
    });
    return;
  }

  gsap.fromTo(
    slots,
    { opacity: 0, y: 40, filter: "blur(12px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: dur(0.9),
      stagger: prefersReducedMotion ? 0 : 0.12,
      ease: "power3.out",
      clearProps: "filter"
    }
  );
}

function applyHomeHighlight(hoveredIndex) {
  if (isMobileLayout()) return;
  const slots = getModelSlots();
  slots.forEach((slot, i) => {
    if (i === hoveredIndex) {
      slot.style.zIndex = "25";
      gsap.to(slot, {
        y: -10,
        scale: 1.03,
        opacity: 1,
        filter: "blur(0px)",
        duration: dur(0.42),
        ease: "power3.out",
        overwrite: "auto"
      });
    } else {
      slot.style.zIndex = String(10 + i);
      gsap.to(slot, {
        y: 0,
        scale: 1,
        opacity: 0.45,
        filter: "blur(2px)",
        duration: dur(0.42),
        ease: "power3.out",
        overwrite: "auto"
      });
    }
  });
}

function clearHomeHighlight() {
  if (isMobileLayout()) return;
  const slots = getModelSlots();
  slots.forEach((slot, i) => {
    slot.style.zIndex = String(10 + i);
    gsap.to(slot, {
      y: 0,
      scale: 1,
      opacity: 1,
      filter: "blur(0px)",
      duration: dur(0.45),
      ease: "power3.out",
      overwrite: "auto",
      clearProps: "filter"
    });
  });
}

/* ============================================================================
 * LOOK VIEW (OPEN / SWITCH / BACK)
 * ============================================================================ */
function computeActiveModelTransform(slot) {
  if (isMobileLayout()) {
    return {
      xPercent: -50,
      x: 0,
      y: 0,
      scale: 1.03
    };
  }

  const stageRect = modelsStage.getBoundingClientRect();
  const slotRect = slot.getBoundingClientRect();
  const currentX = Number(gsap.getProperty(slot, "x")) || 0;
  // Unscaled center of slot at x=0
  const unscaledCenter = slotRect.left + slotRect.width / 2 - currentX;

  // Centre-left on desktop so the left look title and right product list both have generous air
  const targetRatio = window.innerWidth <= 1100 ? 0.35 : 0.38;
  const targetCenter = stageRect.left + stageRect.width * targetRatio;
  // Slight downward shift when scaling 1.3x from bottom so top of head clears header comfortably
  return {
    xPercent: 0,
    x: targetCenter - unscaledCenter,
    y: 26,
    scale: 1.28
  };
}

function renderLookProducts(look) {
  productsList.innerHTML = "";
  let total = 0;

  look.products.forEach((product) => {
    total += product.price;
    if (!selectedSizes[product.id]) {
      selectedSizes[product.id] = product.sizes[Math.min(1, product.sizes.length - 1)];
    }

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "product-thumb-wrap";
    const thumb = document.createElement("img");
    thumb.className = "product-thumb";
    thumb.src = product.image;
    thumb.alt = product.name;
    thumbWrap.appendChild(thumb);

    const body = document.createElement("div");
    body.className = "product-body";

    const top = document.createElement("div");
    top.className = "product-top";

    const titleGroup = document.createElement("div");
    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;
    const colour = document.createElement("p");
    colour.className = "product-colour";
    colour.textContent = product.colour;
    titleGroup.appendChild(name);
    titleGroup.appendChild(colour);

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    top.appendChild(titleGroup);
    top.appendChild(price);

    const actions = document.createElement("div");
    actions.className = "product-actions";

    const sizeSel = document.createElement("div");
    sizeSel.className = "size-selector";
    sizeSel.setAttribute("role", "group");
    sizeSel.setAttribute("aria-label", `Select size for ${product.name}`);

    product.sizes.forEach((sz) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "size-pill";
      pill.textContent = sz;
      if (selectedSizes[product.id] === sz) {
        pill.classList.add("is-selected");
      }
      pill.addEventListener("click", () => {
        selectedSizes[product.id] = sz;
        sizeSel.querySelectorAll(".size-pill").forEach((b) => {
          b.classList.toggle("is-selected", b === pill);
        });
      });
      sizeSel.appendChild(pill);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-btn";
    addBtn.textContent = "Add to bag";
    addBtn.addEventListener("click", () => {
      addToBag(product, selectedSizes[product.id]);
      flashButtonAdded(addBtn);
    });

    actions.appendChild(sizeSel);
    actions.appendChild(addBtn);

    body.appendChild(top);
    body.appendChild(actions);

    card.appendChild(thumbWrap);
    card.appendChild(body);

    card.addEventListener("mouseenter", () => highlightPair(product.id, true));
    card.addEventListener("mouseleave", () => highlightPair(product.id, false));
    card.addEventListener("focusin", () => highlightPair(product.id, true));
    card.addEventListener("focusout", () => highlightPair(product.id, false));

    productsList.appendChild(card);
  });

  fullLookTotal.textContent = formatPrice(total);
}

function flashButtonAdded(btn) {
  btn.classList.add("is-added");
  btn.textContent = "Added";
  setTimeout(() => {
    btn.classList.remove("is-added");
    btn.textContent = "Add to bag";
  }, 1300);
}

function highlightPair(productId, active) {
  if (activeLookIndex === null) return;
  const activeSlot = getModelSlots()[activeLookIndex];
  const dot = activeSlot?.querySelector(`.hotspot-dot[data-product-id="${productId}"]`);
  const card = productsList.querySelector(`.product-card[data-product-id="${productId}"]`);

  if (dot) dot.classList.toggle("is-highlighted", active);
  if (card) card.classList.toggle("is-highlighted", active);
}

function focusProductCard(productId) {
  const card = productsList.querySelector(`.product-card[data-product-id="${productId}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  highlightPair(productId, true);
  setTimeout(() => highlightPair(productId, false), 1400);
}

function updateLookHeading(index) {
  const look = DATA[index];
  lookCounter.textContent = `${padIndex(index)} / ${padIndex(DATA.length - 1)}`;
  lookKicker.textContent = look.kicker;
  lookTitle.textContent = look.name;
  syncUrlWithLook(index);
}

function syncUrlWithLook(index) {
  try {
    const url = new URL(window.location.href);
    if (index === null) {
      url.searchParams.delete("look");
    } else {
      url.searchParams.set("look", String(index + 1));
    }
    window.history.replaceState({}, "", url.toString());
  } catch {
    // Ignore history restrictions on file:// URLs
  }
}

function openLook(index) {
  const look = DATA[index];
  if (!look || isAnimating) return;

  isAnimating = true;
  activeLookIndex = index;
  stage.classList.add("is-detail");

  const slots = getModelSlots();
  const chosenSlot = slots[index];
  const target = computeActiveModelTransform(chosenSlot);

  updateLookHeading(index);
  renderLookProducts(look);

  slots.forEach((s, i) => {
    s.classList.toggle("is-active-look", i === index);
    s.querySelector(".model-btn").tabIndex = i === index ? 0 : -1;
    const layer = s.querySelector(".hotspot-layer");
    layer.setAttribute("aria-hidden", i === index ? "false" : "true");
    if (i !== index) gsap.set(layer, { opacity: 0 });
  });

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating = false;
    }
  });

  // Drift non-selected models outward with blur & fade
  slots.forEach((slot, i) => {
    if (i === index) return;
    const driftX = isMobileLayout() ? (i < index ? -160 : 160) : (i < index ? -95 : 95);
    tl.to(
      slot,
      {
        xPercent: isMobileLayout() ? -50 : 0,
        x: driftX,
        y: 0,
        scale: isMobileLayout() ? 0.72 : 0.94,
        opacity: 0,
        filter: "blur(8px)",
        duration: dur(0.85),
        ease: "power3.inOut"
      },
      0
    );
  });

  // Animate chosen model to centre-left (desktop) or center (mobile)
  tl.to(
    chosenSlot,
    {
      xPercent: target.xPercent,
      x: target.x,
      y: target.y,
      scale: target.scale,
      opacity: 1,
      filter: "blur(0px)",
      duration: dur(1.0),
      ease: "power3.inOut"
    },
    0
  );

  // Crossfade Home heading -> Look heading
  tl.to(headingHome, { opacity: 0, y: -10, duration: dur(0.4), ease: "power2.in" }, 0);
  headingHome.setAttribute("aria-hidden", "true");
  headingLook.setAttribute("aria-hidden", "false");
  tl.fromTo(
    headingLook,
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: dur(0.55), ease: "power3.out" },
    dur(0.28)
  );

  // Reveal Detail Controls & Products Panel
  detailControls.classList.add("is-active");
  detailControls.setAttribute("aria-hidden", "false");
  productsPanel.classList.add("is-open");
  productsPanel.setAttribute("aria-hidden", "false");

  tl.to(detailControls, { opacity: 1, duration: dur(0.45), ease: "power2.out" }, dur(0.35));
  tl.to(productsPanel, { opacity: 1, duration: dur(0.4), ease: "power2.out" }, dur(0.3));

  const cards = Array.from(productsList.querySelectorAll(".product-card"));
  tl.fromTo(
    cards,
    { opacity: 0, x: isMobileLayout() ? 0 : 28, y: isMobileLayout() ? 18 : 0 },
    {
      opacity: 1,
      x: 0,
      y: 0,
      duration: dur(0.55),
      stagger: prefersReducedMotion ? 0 : 0.08,
      ease: "power3.out"
    },
    dur(0.42)
  );

  // Reveal garment hotspots
  const hotspotLayer = chosenSlot.querySelector(".hotspot-layer");
  const dots = Array.from(hotspotLayer.querySelectorAll(".hotspot-dot"));
  tl.to(hotspotLayer, { opacity: 1, duration: dur(0.35) }, dur(0.6));
  tl.fromTo(
    dots,
    { scale: 0, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: dur(0.4),
      stagger: prefersReducedMotion ? 0 : 0.08,
      ease: "back.out(1.7)"
    },
    dur(0.62)
  );
}

function switchLook(direction) {
  if (activeLookIndex === null || isAnimating) return;

  const nextIndex = (activeLookIndex + direction + DATA.length) % DATA.length;
  if (nextIndex === activeLookIndex) return;

  isAnimating = true;
  const slots = getModelSlots();
  const prevSlot = slots[activeLookIndex];
  const nextSlot = slots[nextIndex];
  const prevLayer = prevSlot.querySelector(".hotspot-layer");
  const nextLayer = nextSlot.querySelector(".hotspot-layer");

  activeLookIndex = nextIndex;
  const target = computeActiveModelTransform(nextSlot);

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating = false;
    }
  });

  // Fade out current active model, hotspots, heading & cards
  tl.to([prevLayer, headingLook], { opacity: 0, duration: dur(0.25), ease: "power2.in" }, 0);
  tl.to(
    prevSlot,
    {
      opacity: 0,
      filter: "blur(6px)",
      duration: dur(0.32),
      ease: "power2.inOut"
    },
    0
  );
  tl.to(
    productsList.querySelectorAll(".product-card"),
    { opacity: 0, x: -16 * direction, duration: dur(0.24), ease: "power2.in" },
    0
  );

  // Swap active model & product list at midpoint
  tl.add(() => {
    prevSlot.classList.remove("is-active-look");
    prevLayer.setAttribute("aria-hidden", "true");
    prevSlot.querySelector(".model-btn").tabIndex = -1;

    nextSlot.classList.add("is-active-look");
    nextLayer.setAttribute("aria-hidden", "false");
    nextSlot.querySelector(".model-btn").tabIndex = 0;

    gsap.set(nextSlot, {
      xPercent: target.xPercent,
      x: target.x + direction * 24,
      y: target.y,
      scale: target.scale,
      opacity: 0,
      filter: "blur(6px)"
    });
    gsap.set(nextLayer, { opacity: 1 });

    updateLookHeading(nextIndex);
    renderLookProducts(DATA[nextIndex]);
  });

  // Crossfade new model, heading, hotspots & cards in
  tl.to(
    nextSlot,
    {
      x: target.x,
      opacity: 1,
      filter: "blur(0px)",
      duration: dur(0.55),
      ease: "power3.out"
    },
    "+=0.02"
  );
  tl.fromTo(
    headingLook,
    { opacity: 0, y: 8 },
    { opacity: 1, y: 0, duration: dur(0.45), ease: "power3.out" },
    "<0.05"
  );
  tl.add(() => {
    const newCards = Array.from(productsList.querySelectorAll(".product-card"));
    gsap.fromTo(
      newCards,
      { opacity: 0, x: isMobileLayout() ? 0 : 24 * direction, y: isMobileLayout() ? 14 : 0 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: dur(0.48),
        stagger: prefersReducedMotion ? 0 : 0.08,
        ease: "power3.out"
      }
    );

    const newDots = Array.from(nextLayer.querySelectorAll(".hotspot-dot"));
    gsap.fromTo(
      newDots,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: dur(0.38),
        stagger: prefersReducedMotion ? 0 : 0.07,
        ease: "back.out(1.7)"
      }
    );
  }, "<0.05");
}

function closeLook() {
  if (activeLookIndex === null || isAnimating) return;

  isAnimating = true;
  const slots = getModelSlots();
  const currentSlot = slots[activeLookIndex];
  const currentLayer = currentSlot.querySelector(".hotspot-layer");

  const previousIndex = activeLookIndex;
  activeLookIndex = null;
  tappedIndex = null;
  mobileFocusIndex = previousIndex;
  syncUrlWithLook(null);

  const tl = gsap.timeline({
    onComplete: () => {
      stage.classList.remove("is-detail");
      detailControls.classList.remove("is-active");
      detailControls.setAttribute("aria-hidden", "true");
      productsPanel.classList.remove("is-open");
      productsPanel.setAttribute("aria-hidden", "true");
      slots.forEach((s, i) => {
        s.classList.remove("is-active-look");
        if (!isMobileLayout()) {
          s.style.zIndex = String(10 + i);
        }
        s.querySelector(".model-btn").tabIndex = 0;
        s.querySelector(".hotspot-layer").setAttribute("aria-hidden", "true");
      });
      isAnimating = false;
    }
  });

  // Hide hotspots, controls & products panel
  tl.to(currentLayer, { opacity: 0, duration: dur(0.25), ease: "power2.in" }, 0);
  tl.to([detailControls, productsPanel], { opacity: 0, duration: dur(0.32), ease: "power2.in" }, 0);

  // Crossfade Look heading -> Home heading
  tl.to(headingLook, { opacity: 0, y: 10, duration: dur(0.3), ease: "power2.in" }, 0);
  headingLook.setAttribute("aria-hidden", "true");
  headingHome.setAttribute("aria-hidden", "false");
  tl.fromTo(
    headingHome,
    { opacity: 0, y: -8 },
    { opacity: 1, y: 0, duration: dur(0.55), ease: "power3.out" },
    dur(0.25)
  );

  // Smoothly return all 5 models to the Home View (3D Runway Deck on mobile, row on desktop)
  if (isMobileLayout()) {
    updateMobileDeckUI();
    slots.forEach((slot, i) => {
      const t = getMobileDeckTarget(i);
      slot.style.zIndex = String(t.z);
      tl.to(
        slot,
        {
          xPercent: t.xPercent,
          x: t.x,
          y: t.y,
          scale: t.scale,
          opacity: t.opacity,
          filter: t.filter,
          duration: dur(0.85),
          ease: "power3.inOut"
        },
        dur(0.08)
      );
    });
  } else {
    tl.to(
      slots,
      {
        xPercent: 0,
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: dur(0.9),
        ease: "power3.inOut",
        clearProps: "filter"
      },
      dur(0.08)
    );
  }
}

/* ============================================================================
 * SHOPPING BAG + LOCALSTORAGE + WHATSAPP CHECKOUT
 * ============================================================================ */
function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("izara_bag_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function addToBag(product, size, silent = false) {
  const existing = bag.find((item) => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({
      id: product.id,
      name: product.name,
      colour: product.colour,
      price: product.price,
      image: product.image,
      size,
      qty: 1
    });
  }
  saveBag();
  renderBag();
  if (!silent) {
    showToast(`Added ${product.name} (${size}) to your bag`);
  }
}

function addFullLookToBag() {
  if (activeLookIndex === null) return;
  const look = DATA[activeLookIndex];
  look.products.forEach((product) => {
    const size = selectedSizes[product.id] || product.sizes[0];
    addToBag(product, size, true);
  });
  showToast(`Added all ${look.products.length} pieces from ${look.kicker} to your bag`);
  openBagDrawer();
}

function updateBagQty(index, delta) {
  const item = bag[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    bag.splice(index, 1);
  }
  saveBag();
  renderBag();
}

function removeBagItem(index) {
  bag.splice(index, 1);
  saveBag();
  renderBag();
}

function renderBag() {
  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = String(totalQty);
  bagCountEl.classList.toggle("has-items", totalQty > 0);
  bagDrawerCountText.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
  bagTotalAmount.textContent = formatPrice(totalAmount);
  whatsappBtn.disabled = totalQty === 0;

  bagItemsEl.innerHTML = "";

  if (bag.length === 0) {
    const empty = document.createElement("p");
    empty.className = "bag-empty";
    empty.textContent = "Your bag is currently empty. Select any look to explore and add pieces.";
    bagItemsEl.appendChild(empty);
    return;
  }

  bag.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "bag-item";

    const img = document.createElement("img");
    img.className = "bag-item-thumb";
    img.src = item.image;
    img.alt = item.name;

    const info = document.createElement("div");
    info.className = "bag-item-info";

    const head = document.createElement("div");
    head.className = "bag-item-head";

    const left = document.createElement("div");
    const name = document.createElement("p");
    name.className = "bag-item-name";
    name.textContent = item.name;
    const meta = document.createElement("p");
    meta.className = "bag-item-meta";
    meta.textContent = `${item.colour} · Size ${item.size}`;
    left.appendChild(name);
    left.appendChild(meta);

    const price = document.createElement("span");
    price.className = "bag-item-price";
    price.textContent = formatPrice(item.price * item.qty);

    head.appendChild(left);
    head.appendChild(price);

    const controls = document.createElement("div");
    controls.className = "bag-item-controls";

    const stepper = document.createElement("div");
    stepper.className = "qty-stepper";

    const decBtn = document.createElement("button");
    decBtn.type = "button";
    decBtn.className = "qty-btn";
    decBtn.textContent = "−";
    decBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
    decBtn.addEventListener("click", () => updateBagQty(index, -1));

    const qtyVal = document.createElement("span");
    qtyVal.className = "qty-value";
    qtyVal.textContent = String(item.qty);

    const incBtn = document.createElement("button");
    incBtn.type = "button";
    incBtn.className = "qty-btn";
    incBtn.textContent = "+";
    incBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
    incBtn.addEventListener("click", () => updateBagQty(index, 1));

    stepper.appendChild(decBtn);
    stepper.appendChild(qtyVal);
    stepper.appendChild(incBtn);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-item-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeBagItem(index));

    controls.appendChild(stepper);
    controls.appendChild(removeBtn);

    info.appendChild(head);
    info.appendChild(controls);

    row.appendChild(img);
    row.appendChild(info);
    bagItemsEl.appendChild(row);
  });
}

function openBagDrawer() {
  if (contactDrawer.getAttribute("aria-hidden") === "false") {
    closeContactDrawer();
  }
  bagBackdrop.classList.add("is-open");
  bagBackdrop.setAttribute("aria-hidden", "false");
  bagDrawer.setAttribute("aria-hidden", "false");
  bagTrigger.setAttribute("aria-expanded", "true");

  gsap.to(bagBackdrop, { opacity: 1, duration: dur(0.35), ease: "power2.out" });
  gsap.to(bagDrawer, { x: 0, duration: dur(0.45), ease: "power3.out" });
  bagCloseBtn.focus();
}

function closeBagDrawer() {
  bagBackdrop.classList.remove("is-open");
  bagBackdrop.setAttribute("aria-hidden", "true");
  bagDrawer.setAttribute("aria-hidden", "true");
  bagTrigger.setAttribute("aria-expanded", "false");

  gsap.to(bagBackdrop, { opacity: 0, duration: dur(0.3), ease: "power2.in" });
  gsap.to(bagDrawer, { x: "100%", duration: dur(0.4), ease: "power3.in" });
}

/* ============================================================================
 * CONTACT DRAWER & ENQUIRY LOGIC
 * ============================================================================ */
function populateContactInfo() {
  contactEmailLink.textContent = CONTACT_INFO.email;
  contactEmailLink.href = `mailto:${CONTACT_INFO.email}`;
  contactPhoneLink.textContent = CONTACT_INFO.phoneDisplay;
  contactPhoneLink.href = CONTACT_INFO.phoneHref;
  contactAddressText.textContent = CONTACT_INFO.address;
  contactHoursText.textContent = CONTACT_INFO.hours;
  contactLocationText.textContent = CONTACT_INFO.location;
}

function openContactDrawer() {
  if (bagDrawer.getAttribute("aria-hidden") === "false") {
    closeBagDrawer();
  }
  if (sizeModal.getAttribute("aria-hidden") === "false") {
    closeSizeModal();
  }
  contactFormStatus.textContent = "";
  contactBackdrop.classList.add("is-open");
  contactBackdrop.setAttribute("aria-hidden", "false");
  contactDrawer.setAttribute("aria-hidden", "false");
  contactTrigger.setAttribute("aria-expanded", "true");

  gsap.to(contactBackdrop, { opacity: 1, duration: dur(0.35), ease: "power2.out" });
  gsap.to(contactDrawer, { x: 0, duration: dur(0.45), ease: "power3.out" });
  contactCloseBtn.focus();
}

function closeContactDrawer() {
  contactBackdrop.classList.remove("is-open");
  contactBackdrop.setAttribute("aria-hidden", "true");
  contactDrawer.setAttribute("aria-hidden", "true");
  contactTrigger.setAttribute("aria-expanded", "false");

  gsap.to(contactBackdrop, { opacity: 0, duration: dur(0.3), ease: "power2.in" });
  gsap.to(contactDrawer, { x: "100%", duration: dur(0.4), ease: "power3.in" });
}

function openWhatsAppConcierge() {
  const activeLook = activeLookIndex !== null ? DATA[activeLookIndex] : null;
  const greeting = activeLook
    ? `Hello Izzarah, I have a question about ${activeLook.kicker} (${activeLook.name}).`
    : "Hello Izzarah, I would like to connect with your styling concierge.";
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(greeting)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

async function copyFieldText(value, buttonEl, label) {
  try {
    await navigator.clipboard.writeText(value);
    if (buttonEl) {
      buttonEl.textContent = "Copied";
      setTimeout(() => {
        buttonEl.textContent = "Copy";
      }, 1500);
    }
    showToast(`Copied ${label}`);
  } catch {
    showToast(value);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = contactName.value.trim();
  const reply = contactReply.value.trim();
  const topic = contactTopic.value;
  const message = contactMessage.value.trim();

  if (!name || !reply || !message) {
    contactFormStatus.textContent = "Please fill in your name, contact detail, and message.";
    return;
  }

  const lines = [
    `Hello Izzarah (${topic})`,
    "",
    `Name: ${name}`,
    `Contact: ${reply}`,
    `Message: ${message}`
  ];

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");

  contactForm.reset();
  contactFormStatus.textContent = "Opening WhatsApp with your enquiry.";
  showToast("Enquiry prepared for WhatsApp");
}

/* ============================================================================
 * SIZE GUIDE & SHARE LOOK UTILITIES
 * ============================================================================ */
function openSizeModal() {
  sizeModalBackdrop.classList.add("is-open");
  sizeModal.classList.add("is-open");
  sizeModalBackdrop.setAttribute("aria-hidden", "false");
  sizeModal.setAttribute("aria-hidden", "false");
  sizeGuideBtn.setAttribute("aria-expanded", "true");

  gsap.to(sizeModalBackdrop, { opacity: 1, duration: dur(0.28), ease: "power2.out" });
  gsap.to(sizeModal, { opacity: 1, y: "-50%", scale: 1, duration: dur(0.36), ease: "power3.out" });
  sizeModalCloseBtn.focus();
}

function closeSizeModal() {
  sizeModalBackdrop.classList.remove("is-open");
  sizeModal.classList.remove("is-open");
  sizeModalBackdrop.setAttribute("aria-hidden", "true");
  sizeModal.setAttribute("aria-hidden", "true");
  sizeGuideBtn.setAttribute("aria-expanded", "false");

  gsap.to(sizeModalBackdrop, { opacity: 0, duration: dur(0.22), ease: "power2.in" });
  gsap.to(sizeModal, { opacity: 0, y: "-46%", scale: 0.96, duration: dur(0.25), ease: "power2.in" });
}

async function copyShareLookLink() {
  if (activeLookIndex === null) return;
  const look = DATA[activeLookIndex];
  const url = new URL(window.location.href);
  url.searchParams.set("look", String(activeLookIndex + 1));
  try {
    await navigator.clipboard.writeText(url.toString());
    showToast(`Copied link to ${look.kicker} — ${look.name}`);
  } catch {
    showToast(`Share: ${url.toString()}`);
  }
}

function orderOnWhatsApp() {
  if (bag.length === 0) return;

  const lines = ["Hello Izzarah, I would like to order:", ""];
  let total = 0;

  bag.forEach((item, i) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    lines.push(`${i + 1}. ${item.name} (${item.colour}, Size ${item.size}) × ${item.qty} — ${formatPrice(lineTotal)}`);
  });

  lines.push("");
  lines.push(`Total: ${formatPrice(total)}`);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ============================================================================
 * GLOBAL EVENTS & INIT
 * ============================================================================ */
backBtn.addEventListener("click", closeLook);
sizeGuideBtn.addEventListener("click", openSizeModal);
sizeModalCloseBtn.addEventListener("click", closeSizeModal);
sizeModalBackdrop.addEventListener("click", closeSizeModal);
shareLookBtn.addEventListener("click", copyShareLookLink);
prevLookBtn.addEventListener("click", () => switchLook(-1));
nextLookBtn.addEventListener("click", () => switchLook(1));
shopAllBtn.addEventListener("click", addFullLookToBag);

brandWordmark.addEventListener("click", () => {
  if (activeLookIndex !== null) closeLook();
});

bagTrigger.addEventListener("click", openBagDrawer);
bagCloseBtn.addEventListener("click", closeBagDrawer);
bagBackdrop.addEventListener("click", closeBagDrawer);
whatsappBtn.addEventListener("click", orderOnWhatsApp);

contactTrigger.addEventListener("click", openContactDrawer);
footerContactBtn.addEventListener("click", openContactDrawer);
contactCloseBtn.addEventListener("click", closeContactDrawer);
contactBackdrop.addEventListener("click", closeContactDrawer);
contactWhatsappBtn.addEventListener("click", openWhatsAppConcierge);
copyEmailBtn.addEventListener("click", () => copyFieldText(CONTACT_INFO.email, copyEmailBtn, "email"));
copyPhoneBtn.addEventListener("click", () => copyFieldText(CONTACT_INFO.phoneDisplay, copyPhoneBtn, "mobile number"));
copyAddressBtn.addEventListener("click", () => copyFieldText(CONTACT_INFO.address, copyAddressBtn, "atelier address"));
contactForm.addEventListener("submit", handleContactSubmit);

// Mobile Shop Look pill opens the currently centered runway model
if (mobileShopPill) {
  mobileShopPill.addEventListener("click", () => {
    if (activeLookIndex === null && !isAnimating) {
      openLook(mobileFocusIndex);
    }
  });
}

// Touch swipe left/right on stage (flips 3D runway deck on Home View, switches look in Look View)
let touchStartX = null;
let touchStartY = null;
modelsStage.addEventListener("touchstart", (e) => {
  if (e.touches.length !== 1) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

modelsStage.addEventListener("touchend", (e) => {
  if (touchStartX === null || e.changedTouches.length !== 1) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  touchStartX = null;
  touchStartY = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
    if (activeLookIndex !== null) {
      switchLook(dx < 0 ? 1 : -1);
    } else if (isMobileLayout()) {
      const nextIdx = Math.max(0, Math.min(DATA.length - 1, mobileFocusIndex + (dx < 0 ? 1 : -1)));
      if (nextIdx !== mobileFocusIndex) {
        mobileFocusIndex = nextIdx;
        layoutMobileDeck(false);
      }
    }
  }
}, { passive: true });

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (sizeModal.getAttribute("aria-hidden") === "false") {
      closeSizeModal();
      return;
    }
    if (contactDrawer.getAttribute("aria-hidden") === "false") {
      closeContactDrawer();
      return;
    }
    if (bagDrawer.getAttribute("aria-hidden") === "false") {
      closeBagDrawer();
      return;
    }
    if (activeLookIndex !== null) {
      closeLook();
    }
  } else if (
    activeLookIndex !== null &&
    bagDrawer.getAttribute("aria-hidden") === "true" &&
    contactDrawer.getAttribute("aria-hidden") === "true" &&
    sizeModal.getAttribute("aria-hidden") === "true"
  ) {
    if (e.key === "ArrowLeft") switchLook(-1);
    if (e.key === "ArrowRight") switchLook(1);
  }
});

// Keep active model or mobile deck aligned cleanly on resize
window.addEventListener("resize", () => {
  const slots = getModelSlots();
  if (activeLookIndex === null) {
    if (isMobileLayout()) {
      layoutMobileDeck(true);
    } else {
      slots.forEach((s, i) => {
        s.style.zIndex = String(10 + i);
        gsap.set(s, { clearProps: "xPercent,x,y,scale,opacity,filter" });
        gsap.set(s, { opacity: 1 });
      });
    }
    return;
  }

  const activeSlot = slots[activeLookIndex];
  if (!activeSlot) return;
  const target = computeActiveModelTransform(activeSlot);
  gsap.set(activeSlot, { xPercent: target.xPercent, x: target.x, y: target.y, scale: target.scale });
});

async function init() {
  populateContactInfo();
  renderModels();
  renderBag();

  await preloadAllImages();

  gsap.to(loader, {
    opacity: 0,
    duration: dur(0.45),
    ease: "power2.out",
    onComplete: () => {
      loader.style.display = "none";
      playEntranceAnimation();

      // Support ?look=1..5 deep linking
      const lookParam = Number(new URLSearchParams(window.location.search).get("look"));
      if (lookParam >= 1 && lookParam <= DATA.length) {
        setTimeout(() => openLook(lookParam - 1), prefersReducedMotion ? 10 : 520);
      }
    }
  });
}

init();
