const exploreButton = document.querySelector("#explore-button");
if (exploreButton) {
  const townFilter = document.querySelector("#town-filter");
  const typeFilter = document.querySelector("#type-filter");
  const cards = [...document.querySelectorAll(".experience-card")];
  const emptyState = document.querySelector("#empty-state");

  exploreButton.addEventListener("click", () => {
    const town = townFilter.value;
    const kind = typeFilter.value;
    let visible = 0;
    for (const card of cards) {
      const matches = (town === "all" || card.dataset.town === town) &&
        (kind === "all" || card.dataset.kind === kind);
      card.hidden = !matches;
      if (matches) visible++;
    }
    emptyState.style.display = visible ? "none" : "block";
    document.querySelector("#experiences").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

const sellerForm = document.querySelector("#seller-listing-form");
const sellerKey = "vector-concept-sellers-v1";
const salesKey = "vector-concept-sales-v1";
const defaultSellers = [
  { id: "VEC-SLR-001", name: "Al Mirfa Fisher", place: "Al Mirfa", payout: "Cash on collection" },
  { id: "VEC-SLR-002", name: "Ghayathi Farm", place: "Ghayathi", payout: "Bank transfer" },
  { id: "VEC-SLR-003", name: "Al Mirfa Weaver", place: "Al Mirfa", payout: "Bank transfer" },
];

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    const value = raw ? JSON.parse(raw) : null;
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The preview still works for this visit when browser storage is off.
  }
}

const sellerNameUpdates = { "Demo Fisherman": "Al Mirfa Fisher", "Demo Farm": "Ghayathi Farm", "Demo Weaver": "Al Mirfa Weaver" };
let sellers = readStore(sellerKey, defaultSellers).map((seller) => ({ ...seller, name: sellerNameUpdates[seller.name] || seller.name }));
let sales = readStore(salesKey, []);
sales.forEach((sale, index) => {
  if (!sale || typeof sale !== "object") return;
  if (!sale.id) sale.id = `sale-local-${index}`;
  sale.paid = sale.paid === true;
});
const saleForm = document.querySelector("#sale-form");
const saleSeller = document.querySelector("#sale-seller");
const payoutSummary = document.querySelector("#payout-summary");
const payoutEmpty = document.querySelector("#payout-empty");
const clearSales = document.querySelector("#clear-sales");

function nextSellerId() {
  let max = 0;
  for (const seller of sellers) {
    const match = /^VEC-SLR-(\d+)$/.exec(seller.id || "");
    if (match) max = Math.max(max, Number(match[1]));
  }
  return `VEC-SLR-${String(max + 1).padStart(3, "0")}`;
}

function findOrAddSeller(name, place, payout) {
  const cleanName = name.trim();
  const existing = sellers.find((seller) => seller.name.toLowerCase() === cleanName.toLowerCase());
  if (existing) {
    existing.payout = payout;
    if (place) existing.place = place;
    writeStore(sellerKey, sellers);
    return existing;
  }
  const seller = { id: nextSellerId(), name: cleanName, place: place || "Al Dhafra", payout };
  sellers.push(seller);
  writeStore(sellerKey, sellers);
  return seller;
}

function fillSellerOptions() {
  if (!saleSeller) return;
  const current = saleSeller.value;
  saleSeller.replaceChildren();
  for (const seller of sellers) {
    const option = document.createElement("option");
    option.value = seller.id;
    option.textContent = `${seller.id} · ${seller.name}`;
    saleSeller.append(option);
  }
  if (current && sellers.some((seller) => seller.id === current)) saleSeller.value = current;
}

function money(amount) {
  return `AED ${Number(amount).toLocaleString("en-AE", { maximumFractionDigits: 2 })}`;
}

function renderLedger() {
  if (!payoutSummary) return;
  payoutSummary.replaceChildren();
  const active = sales.filter((sale) => sale && sale.sellerId && sale.item);
  if (payoutEmpty) payoutEmpty.hidden = active.length > 0;
  if (!active.length) return;

  const ids = [];
  for (const seller of sellers) {
    if (active.some((sale) => sale.sellerId === seller.id)) ids.push(seller.id);
  }
  for (const sale of active) {
    if (!ids.includes(sale.sellerId)) ids.push(sale.sellerId);
  }

  for (const id of ids) {
    const seller = sellers.find((item) => item.id === id) || { id, name: "Seller", payout: "To be agreed" };
    const rows = active.filter((sale) => sale.sellerId === id).reverse();
    const units = rows.reduce((sum, row) => sum + Number(row.qty), 0);
    const total = rows.reduce((sum, row) => sum + Number(row.qty) * Number(row.price), 0);
    const unpaidRows = rows.filter((row) => !row.paid);
    const unpaid = unpaidRows.reduce((sum, row) => sum + Number(row.qty) * Number(row.price), 0);

    const card = document.createElement("article");
    card.className = "payout-card";

    const head = document.createElement("div");
    head.className = "payout-card-head";
    const who = document.createElement("div");
    const idTag = document.createElement("span");
    idTag.className = "seller-id";
    idTag.textContent = seller.id;
    const name = document.createElement("h4");
    name.textContent = seller.name;
    const meta = document.createElement("p");
    meta.className = "payout-method";
    meta.textContent = `Payout method: ${seller.payout || "To be agreed"} · ${rows.length} ${rows.length === 1 ? "line" : "lines"} · ${units} ${units === 1 ? "unit" : "units"} sold`;
    who.append(idTag, name, meta);

    const due = document.createElement("div");
    due.className = "payout-due";
    const dueLabel = document.createElement("span");
    dueLabel.textContent = "Unpaid balance";
    const dueAmount = document.createElement("strong");
    dueAmount.textContent = money(unpaid);
    const dueNote = document.createElement("small");
    dueNote.className = "payout-total";
    dueNote.textContent = unpaidRows.length
      ? `Total sales: ${money(total)} · ${unpaidRows.length} of ${rows.length} ${rows.length === 1 ? "line" : "lines"} unpaid`
      : `Total sales: ${money(total)} · all paid`;
    due.append(dueLabel, dueAmount, dueNote);
    head.append(who, due);

    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    const table = document.createElement("table");
    table.className = "payout-table";
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    for (const label of ["Item sold", "Qty", "Price each", "Subtotal", "Payment"]) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = label;
      headRow.append(th);
    }
    thead.append(headRow);
    const tbody = document.createElement("tbody");
    for (const row of rows) {
      const tr = document.createElement("tr");
      const item = document.createElement("td");
      item.textContent = row.item;
      const qty = document.createElement("td");
      qty.textContent = String(row.qty);
      const price = document.createElement("td");
      price.textContent = money(row.price);
      const subtotal = document.createElement("td");
      subtotal.textContent = money(Number(row.qty) * Number(row.price));
      const payment = document.createElement("td");
      payment.className = "payment-cell";
      const status = document.createElement("span");
      status.className = `status-badge ${row.paid ? "status-badge--paid" : "status-badge--unpaid"}`;
      status.textContent = row.paid ? "Paid" : "Unpaid";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "pay-toggle";
      toggle.dataset.saleId = row.id;
      toggle.textContent = row.paid ? "Mark unpaid" : "Mark paid";
      toggle.setAttribute("aria-label", `Sale of ${row.item}: mark as ${row.paid ? "unpaid" : "paid"}`);
      toggle.addEventListener("click", () => {
        row.paid = !row.paid;
        writeStore(salesKey, sales);
        renderLedger();
        const next = [...payoutSummary.querySelectorAll(".pay-toggle")].find((button) => button.dataset.saleId === row.id);
        if (next) next.focus();
      });
      payment.append(status, toggle);
      tr.append(item, qty, price, subtotal, payment);
      tbody.append(tr);
    }
    table.append(thead, tbody);
    wrap.append(table);
    card.append(head, wrap);
    payoutSummary.append(card);
  }
}

if (sellerForm) {
  const listingPreview = document.querySelector("#listing-preview");
  sellerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const listing = new FormData(sellerForm);
    const seller = findOrAddSeller(
      String(listing.get("seller") || ""),
      String(listing.get("place") || ""),
      String(listing.get("payout") || "To be agreed")
    );
    const card = document.createElement("article");
    const kicker = document.createElement("p");
    kicker.textContent = `${listing.get("type")} · ${listing.get("place")}`;
    const sellerLine = document.createElement("p");
    sellerLine.className = "preview-seller";
    sellerLine.textContent = `Seller ID: ${seller.id} · ${seller.name}`;
    const title = document.createElement("h4");
    title.textContent = listing.get("title");
    const description = document.createElement("p");
    description.textContent = listing.get("story");
    const price = document.createElement("p");
    price.className = "preview-price";
    price.textContent = `Price: AED ${Number(listing.get("price")).toLocaleString("en-AE")}`;
    const payoutLine = document.createElement("p");
    payoutLine.className = "preview-payout";
    payoutLine.textContent = `Payout method: ${seller.payout}`;
    card.append(kicker, sellerLine, title, description, price, payoutLine);
    listingPreview.replaceChildren(card);
    listingPreview.hidden = false;
    fillSellerOptions();
    if (saleSeller) saleSeller.value = seller.id;
  });
}

if (saleForm) {
  saleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(saleForm);
    const sellerId = String(data.get("seller") || "");
    const item = String(data.get("item") || "").trim().slice(0, 60);
    const qty = Math.max(1, Math.floor(Number(data.get("qty")) || 1));
    const price = Math.max(0, Number(data.get("price")) || 0);
    if (!sellerId || !item) return;
    sales.push({ id: `sale-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, sellerId, item, qty, price, paid: false, at: Date.now() });
    writeStore(salesKey, sales);
    renderLedger();
    saleForm.reset();
    saleSeller.value = sellerId;
  });
}

if (clearSales) {
  clearSales.addEventListener("click", () => {
    sales = [];
    writeStore(salesKey, sales);
    renderLedger();
  });
}

fillSellerOptions();
renderLedger();

const mapHotspots = [...document.querySelectorAll(".map-hotspot")];
if (mapHotspots.length && window.matchMedia("(hover: none)").matches) {
  mapHotspots.forEach((button) => {
    button.addEventListener("click", () => {
      const opening = !button.classList.contains("is-open");
      mapHotspots.forEach((other) => {
        other.classList.toggle("is-open", opening && other === button);
        other.setAttribute("aria-expanded", String(opening && other === button));
      });
    });
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest(".map-hotspot")) return;
    mapHotspots.forEach((button) => {
      button.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
    });
  });
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".intro > div, .guide-heading, .place-card, .section-head, .experience-card, " +
    ".approach-image, .approach-copy, .consumer-card, .seller-panel-copy, .seller-point, " +
    ".seller-step, .seller-form-wrap, .idea-card, .impact-card, .impact-note, .check-item"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealTargets.forEach((element, index) => {
    element.classList.add("motion-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
    revealObserver.observe(element);
  });
}

// Pick the best layout from the display shape: wide view for unfolded foldables and very wide screens.
const foldSegments = window.matchMedia("(horizontal-viewport-segments: 2), (vertical-viewport-segments: 2)");
const applyBestView = () => {
  const width = window.innerWidth;
  const height = Math.max(window.innerHeight, 1);
  const ratio = width / height;
  const isDualScreen = foldSegments.matches;
  const isWideDisplay = width >= 900 && (ratio >= 1.9 || (width >= 1440 && ratio >= 1.7));
  document.body.classList.toggle("foldable-wide", isDualScreen || isWideDisplay);
};
applyBestView();
window.addEventListener("resize", applyBestView, { passive: true });
window.addEventListener("orientationchange", applyBestView, { passive: true });
foldSegments.addEventListener?.("change", applyBestView);

// Heritage cursor for mouse and trackpad: a turning Sadu-style compass ring with a trailing diamond dot
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
if (finePointer.matches) {
  const cursor = document.createElement("div");
  cursor.className = "heritage-cursor";
  cursor.id = "heritage-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `
    <div class="heritage-cursor__pulse"></div>
    <div class="heritage-cursor__ring">
      <svg class="heritage-cursor__wheel" viewBox="0 0 48 48" focusable="false" aria-hidden="true">
        <circle cx="24" cy="24" r="19.2" fill="rgba(23,30,24,.1)" stroke="#fffdf8" stroke-width="1.5"/>
        <circle cx="24" cy="24" r="14.8" fill="none" stroke="#a64e32" stroke-width="1.5" stroke-dasharray="2.2 3.4" stroke-linecap="round"/>
        <g fill="#a64e32" stroke="#fffdf8" stroke-width=".9" stroke-linejoin="round">
          <path d="M24 1.5 26.4 6 24 10.5 21.6 6Z"/>
          <path d="M24 37.5 26.4 42 24 46.5 21.6 42Z"/>
          <path d="M1.5 24 6 21.6 10.5 24 6 26.4Z"/>
          <path d="M37.5 24 42 21.6 46.5 24 42 26.4Z"/>
        </g>
        <circle cx="24" cy="24" r="5.5" fill="none" stroke="#edc28d" stroke-width="1.2"/>
      </svg>
    </div>
    <div class="heritage-cursor__dot"></div>
  `;
  document.body.append(cursor);

  const interactiveSelector = "a, button, summary, [role='button'], .map-hotspot, .goods-card, .seller-point, .place-card, .experience-card, .consumer-card--photo, .seller-home-point, .photo-hover";
  const textSelector = "input, textarea, select, [contenteditable='true']";
  let pointerX = -100;
  let pointerY = -100;
  let dotX = -100;
  let dotY = -100;
  let started = false;
  let inWindow = true;
  let lastFrame = 0;

  const paintCursor = (now = performance.now()) => {
    const dt = lastFrame ? Math.min(Math.max(now - lastFrame, 1), 50) : 8.33;
    lastFrame = now;
    // The ring stays on the pointer. The diamond dot keeps a very short trail.
    const dotK = 1 - Math.exp(-dt / 8);
    dotX += (pointerX - dotX) * dotK;
    dotY += (pointerY - dotY) * dotK;
    cursor.style.transform = `translate3d(${pointerX.toFixed(2)}px, ${pointerY.toFixed(2)}px, 0)`;
    cursor.style.setProperty("--dot-x", `${(dotX - pointerX).toFixed(2)}px`);
    cursor.style.setProperty("--dot-y", `${(dotY - pointerY).toFixed(2)}px`);
  };

  const placeImmediately = () => {
    dotX = pointerX;
    dotY = pointerY;
    cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
    cursor.style.setProperty("--dot-x", "0px");
    cursor.style.setProperty("--dot-y", "0px");
  };

  // Recheck the real element under the pointer every frame, so scrolling, layout changes
  // or a missed event cannot leave the hover, text-field or visibility state out of date.
  const refreshCursorState = () => {
    const docEl = document.documentElement;
    const maxX = docEl.clientWidth || window.innerWidth;
    const maxY = docEl.clientHeight || window.innerHeight;
    const inPage = started && inWindow && pointerX >= 0 && pointerY >= 0 && pointerX < maxX && pointerY < maxY;
    docEl.classList.toggle("has-heritage-cursor", inPage);
    cursor.classList.toggle("is-visible", inPage);
    if (!inPage) {
      cursor.classList.remove("is-hover", "is-hidden");
      return;
    }
    const target = document.elementFromPoint(pointerX, pointerY);
    const isText = Boolean(target && target.closest && target.closest(textSelector));
    const isInteractive = Boolean(target && target.closest && target.closest(interactiveSelector));
    cursor.classList.toggle("is-hidden", isText);
    cursor.classList.toggle("is-hover", !isText && isInteractive);
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;
    if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    inWindow = true;
    if (!started) {
      started = true;
      dotX = pointerX;
      dotY = pointerY;
    }
    // Recover if the pointer was released outside the window.
    if (event.buttons === 0) cursor.classList.remove("is-down");
    if (reduceMotion) {
      placeImmediately();
    } else {
      paintCursor();
    }
    refreshCursorState();
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true, capture: true });
  document.documentElement.addEventListener("pointerenter", handlePointerMove, { passive: true });
  if (!("PointerEvent" in window)) {
    window.addEventListener("mousemove", handlePointerMove, { passive: true, capture: true });
  }

  window.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    handlePointerMove(event);
    if (!started) return;
    cursor.classList.add("is-down");
    cursor.classList.remove("is-pulse");
    void cursor.offsetWidth;
    cursor.classList.add("is-pulse");
  }, { passive: true, capture: true });

  const releasePointer = (event) => {
    if (event && event.pointerType === "touch") return;
    cursor.classList.remove("is-down");
  };
  window.addEventListener("pointerup", releasePointer, { passive: true, capture: true });
  window.addEventListener("pointercancel", releasePointer, { passive: true, capture: true });

  const hideCursor = () => {
    inWindow = false;
    cursor.classList.remove("is-down", "is-pulse", "is-hover", "is-hidden");
    refreshCursorState();
  };
  document.documentElement.addEventListener("mouseleave", hideCursor);
  window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) hideCursor();
  });
  window.addEventListener("blur", hideCursor);
  window.addEventListener("focus", () => {
    lastFrame = 0;
    if (started && inWindow) {
      if (reduceMotion) placeImmediately(); else paintCursor();
      refreshCursorState();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cursor.classList.remove("is-down");
      return;
    }
    lastFrame = 0;
    if (started) {
      if (reduceMotion) placeImmediately(); else paintCursor();
      refreshCursorState();
    }
  });

  if (!reduceMotion) {
    const renderCursor = (now) => {
      // requestAnimationFrame follows the screen refresh rate (60Hz, 90Hz, 120Hz and above).
      paintCursor(now);
      refreshCursorState();
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);
  } else {
    const watchCursor = (now) => {
      refreshCursorState();
      requestAnimationFrame(watchCursor);
    };
    requestAnimationFrame(watchCursor);
  }

  finePointer.addEventListener?.("change", (event) => {
    if (!event.matches) {
      document.documentElement.classList.remove("has-heritage-cursor");
      cursor.remove();
    }
  });
}

// "..." section menu closes on outside click, Escape and link click
const navMore = document.querySelector(".nav-more");
if (navMore) {
  const navSummary = navMore.querySelector("summary");
  document.addEventListener("click", (event) => {
    if (navMore.open && !navMore.contains(event.target)) navMore.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMore.open) {
      navMore.open = false;
      navSummary?.focus();
    }
  });
  for (const link of navMore.querySelectorAll(".more-menu a")) {
    link.addEventListener("click", () => { navMore.open = false; });
  }
}
