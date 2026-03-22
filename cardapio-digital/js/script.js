(function () {
  "use strict";

  const data = window.MENU_DATA;
  if (!data) return;

  const HERO_FALLBACK = "assets/images/hero-burger.svg";

  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  let activeCategory = "todos";

  function formatPrice(value) {
    return currency.format(value);
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  /** Codifica espaços e caracteres especiais em caminhos relativos (ex.: foods/hamburguer 1.png). */
  function mediaSrc(path) {
    if (!path) return "";
    return encodeURI(path).replace(/#/g, "%23");
  }

  function iconUrl(key) {
    const icons = data.assets && data.assets.icons;
    return (icons && icons[key]) || "";
  }

  function applyAssetIcons() {
    document.querySelectorAll("[data-asset-icon]").forEach((el) => {
      const key = el.getAttribute("data-asset-icon");
      const src = iconUrl(key);
      if (src) el.setAttribute("src", mediaSrc(src));
    });
  }

  function injectLogo() {
    const path = data.store.logo;
    const link = document.getElementById("logo-link");
    const wordmark = document.getElementById("logo-wordmark");
    if (!path || !link || !wordmark) return;
    const img = document.createElement("img");
    img.className = "logo__img";
    img.alt = data.store.name;
    img.decoding = "async";
    img.onload = () => link.classList.add("logo--has-image");
    img.onerror = () => img.remove();
    img.src = mediaSrc(path);
    link.insertBefore(img, wordmark);
  }

  function bindCardImageFallbacks(root, imgClass, placeholderClass) {
    if (!root) return;
    root.querySelectorAll(`.${imgClass}`).forEach((img) => {
      img.addEventListener(
        "error",
        function onImgErr() {
          this.removeEventListener("error", onImgErr);
          const initial = (this.getAttribute("alt") || "?").trim().charAt(0).toUpperCase() || "?";
          const ph = document.createElement("div");
          ph.className = placeholderClass;
          ph.setAttribute("aria-hidden", "true");
          ph.innerHTML = `<span>${initial}</span>`;
          this.replaceWith(ph);
        },
        false
      );
    });
  }

  function buildWhatsAppUrl(prefill) {
    const phone = data.contact.whatsappE164.replace(/\D/g, "");
    const defaultMsg = `Olá! Vim pelo cardápio digital da ${data.store.name} e quero fazer um pedido.`;
    const text = encodeURIComponent(prefill || defaultMsg);
    return `https://wa.me/${phone}?text=${text}`;
  }

  function bindWhatsAppLinks() {
    const href = buildWhatsAppUrl();
    document.querySelectorAll("[data-whatsapp-cta]").forEach((el) => {
      el.setAttribute("href", href);
      el.setAttribute("rel", "noopener noreferrer");
      el.setAttribute("target", "_blank");
    });
  }

  function injectStoreHero() {
    const { store } = data;
    document.getElementById("hero-title").textContent = store.name;
    document.getElementById("hero-slogan").textContent = store.slogan;
    document.getElementById("hero-desc").textContent = store.description;
    const img = document.getElementById("hero-image");
    const heroSrc = store.heroImage || HERO_FALLBACK;
    img.alt = `${store.name} — destaque visual`;
    img.onerror = () => {
      img.onerror = null;
      if (!img.src.includes("hero-burger")) {
        img.src = mediaSrc(HERO_FALLBACK);
        img.alt = `Ilustração — ${store.name}`;
      }
    };
    img.src = mediaSrc(heroSrc);
  }

  function injectAbout() {
    document.getElementById("sobre-title").textContent = data.about.title;
    const body = document.getElementById("about-body");
    body.innerHTML = "";
    data.about.paragraphs.forEach((p) => {
      const el = document.createElement("p");
      el.textContent = p;
      body.appendChild(el);
    });
  }

  function injectContact() {
    const { contact } = data;
    const hoursList = document.getElementById("hours-list");
    hoursList.innerHTML = "";
    contact.hours.forEach((h) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="hours-list__days">${h.days}</span><span class="hours-list__time">${h.time}</span>`;
      hoursList.appendChild(li);
    });
    document.getElementById("address-text").textContent = contact.address;
    const maps = document.getElementById("maps-link");
    maps.href = contact.mapsUrl;
    document.getElementById("instagram-handle").textContent = contact.instagramHandle;
    document.getElementById("instagram-link").href = contact.instagramUrl;
    document.getElementById("whatsapp-display").textContent = `WhatsApp ${contact.whatsappDisplay}`;
  }

  function injectFooter() {
    document.getElementById("footer-store-name").textContent = data.store.name;
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  }

  function badgeLabel(type) {
    if (type === "bestseller") return "Mais pedido";
    if (type === "promo") return "Promoção";
    return "";
  }

  function productCardMarkup(product) {
    const badgeEls = (product.badges || [])
      .map(
        (b) =>
          `<span class="product-card__badge product-card__badge--${b}" role="status">${badgeLabel(b)}</span>`
      )
      .join("");
    const badgesWrap = badgeEls
      ? `<div class="product-card__badges">${badgeEls}</div>`
      : "";
    const initial = product.name.charAt(0).toUpperCase();
    const thumb = product.image
      ? `<img class="product-card__img" src="${escapeAttr(mediaSrc(product.image))}" alt="${escapeAttr(
          product.name
        )}" loading="lazy" />`
      : `<div class="product-card__placeholder" aria-hidden="true"><span>${initial}</span></div>`;
    const waMsg = `Quero pedir: ${product.name} (${formatPrice(product.price)})`;
    const waHref = buildWhatsAppUrl(waMsg);
    const waIcon = escapeAttr(mediaSrc(iconUrl("whatsapp")));
    return `
      <article class="product-card" role="listitem" data-category="${product.categoryId}">
        <div class="product-card__media">${thumb}${badgesWrap}</div>
        <div class="product-card__body">
          <h3 class="product-card__name">${product.name}</h3>
          <p class="product-card__desc">${product.description}</p>
          <div class="product-card__foot">
            <span class="product-card__price">${formatPrice(product.price)}</span>
            <a class="product-card__wa" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="Pedir ${escapeAttr(
              product.name
            )} no WhatsApp">
              <img src="${waIcon}" alt="" width="18" height="18" />
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredProducts() {
    if (activeCategory === "todos") return data.products;
    return data.products.filter((p) => p.categoryId === activeCategory);
  }

  function renderProducts() {
    const grid = document.getElementById("products-grid");
    const empty = document.getElementById("products-empty");
    const list = getFilteredProducts();
    grid.innerHTML = list.map(productCardMarkup).join("");
    empty.hidden = list.length > 0;
    bindCardImageFallbacks(grid, "product-card__img", "product-card__placeholder");
  }

  function renderCategoryChips() {
    const track = document.getElementById("category-chips");
    track.innerHTML = data.categories
      .map((cat) => {
        const isActive = cat.id === activeCategory;
        const icon =
          cat.chipIcon && String(cat.chipIcon).trim()
            ? `<img class="chip__icon" src="${escapeAttr(mediaSrc(cat.chipIcon))}" alt="" width="18" height="18" loading="lazy" />`
            : "";
        return `<button type="button" class="chip${isActive ? " is-active" : ""}" data-category-id="${
          cat.id
        }" aria-pressed="${isActive}">${icon}<span class="chip__label">${cat.label}</span></button>`;
      })
      .join("");

    track.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category-id");
        track.querySelectorAll(".chip").forEach((b) => {
          const on = b.getAttribute("data-category-id") === activeCategory;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        renderProducts();
      });
    });
  }

  function renderPromotions() {
    const grid = document.getElementById("promo-grid");
    grid.innerHTML = data.promotions
      .map((promo) => {
        const ref = data.products.find((p) => p.id === promo.productRefId);
        const waMsg = ref
          ? `Quero a promoção: ${promo.title} — ${ref.name}`
          : `Quero saber mais sobre: ${promo.title}`;
        const waHref = buildWhatsAppUrl(waMsg);
        const accent = promo.accent || "gold";
        return `
          <article class="promo-card promo-card--${accent}">
            <div class="promo-card__content">
              <p class="promo-card__eyebrow">Campanha</p>
              <h3 class="promo-card__title">${promo.title}</h3>
              <p class="promo-card__sub">${promo.subtitle}</p>
              <p class="promo-card__price">a partir de <strong>${formatPrice(promo.priceFrom)}</strong></p>
              <a class="btn btn--primary btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">Resgatar no WhatsApp</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderHighlights() {
    const row = document.getElementById("highlights-row");
    const map = new Map(data.products.map((p) => [p.id, p]));
    const items = data.highlightIds.map((id) => map.get(id)).filter(Boolean);
    row.innerHTML = items
      .map((product) => {
        const waMsg = `Quero pedir (destaque): ${product.name}`;
        const waHref = buildWhatsAppUrl(waMsg);
        const initial = product.name.charAt(0).toUpperCase();
        const thumb = product.image
          ? `<img class="highlight-card__img" src="${escapeAttr(mediaSrc(product.image))}" alt="${escapeAttr(
              product.name
            )}" loading="lazy" />`
          : `<div class="highlight-card__placeholder" aria-hidden="true">${initial}</div>`;
        return `
          <article class="highlight-card" role="listitem">
            <div class="highlight-card__media">${thumb}</div>
            <div class="highlight-card__body">
              <h3 class="highlight-card__name">${product.name}</h3>
              <p class="highlight-card__desc">${product.description}</p>
              <div class="highlight-card__foot">
                <span class="highlight-card__price">${formatPrice(product.price)}</span>
                <a class="btn btn--ghost btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">Pedir</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
    bindCardImageFallbacks(row, "highlight-card__img", "highlight-card__placeholder");
  }

  function setupMobileNav() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const links = drawer.querySelectorAll("a");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("drawer-open", open);
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    });

    links.forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
  }

  function setupSmoothScrollOffset() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerOffset = 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: "smooth" });
        if (anchor.classList.contains("menu-toggle")) return;
      });
    });
  }

  function init() {
    applyAssetIcons();
    injectLogo();
    const logoLink = document.getElementById("logo-link");
    if (logoLink) logoLink.setAttribute("aria-label", `${data.store.name} — início`);
    injectStoreHero();
    injectAbout();
    injectContact();
    injectFooter();
    bindWhatsAppLinks();
    renderCategoryChips();
    renderProducts();
    renderPromotions();
    renderHighlights();
    setupMobileNav();
    setupSmoothScrollOffset();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
