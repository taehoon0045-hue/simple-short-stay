(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector) => document.querySelector(selector);

  const setText = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value ?? "";
  };

  const setHref = (selector, value) => {
    const el = $(selector);
    if (el) el.href = value || "#";
  };

  document.title = S.seo.title;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", S.seo.description);

  /* 검색엔진 구조화 정보 */
  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: S.brand.name,
    url: S.seo.siteUrl,
    description: S.seo.description,
    areaServed: "서울특별시 송파구 잠실"
  });
  document.head.appendChild(schema);

  /* 공통 플랫폼 링크 */
  [
    "#hero-platform",
    "#featured-platform-link",
    "#featured-button",
    "#review-link",
    "#host-button",
    "#cta-button",
    "#mobile-platform"
  ].forEach((selector) => setHref(selector, S.platform.roomUrl));

  /* 브랜드 */
  setText("#brand-name", S.brand.name);
  setText("#brand-tagline", S.brand.tagline);
  setText("#platform-note", S.platform.note);

  /* 메뉴 */
  const navMarkup = S.nav
    .map((item) => `<a href="#${item.id}">${item.label}</a>`)
    .join("");

  $("#desktop-nav").innerHTML =
    navMarkup +
    `<a class="platform-nav" href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">
      삼삼엠투
      <i data-lucide="arrow-up-right"></i>
    </a>`;

  $("#mobile-nav").innerHTML =
    navMarkup +
    `<a href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">
      삼삼엠투에서 현재 숙소 보기
    </a>`;

  $("#footer-nav").innerHTML = S.nav
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join("");

  /* Hero */
  setText("#hero-eyebrow", S.hero.eyebrow);
  setText("#hero-title", S.hero.title);
  setText("#hero-description", S.hero.description);
  setText("#hero-caption", S.hero.caption);
  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;

  $("#trust-bar").innerHTML = S.trust
    .map(
      (item) => `
        <div class="trust-item">
          <i data-lucide="${item.icon}"></i>
          <strong>${item.value}</strong>
          <span>${item.label}</span>
        </div>
      `
    )
    .join("");

  /* Featured listing */
  setText("#featured-title", S.featured.title);
  setText("#featured-description", S.featured.description);
  setText("#featured-status", S.featured.status);
  setText("#featured-rating", S.featured.rating);
  setText("#featured-name", S.featured.name);
  setText("#featured-summary", S.featured.summary);

  $("#featured-image").src = S.featured.image;
  $("#featured-image").alt = S.featured.imageAlt;

  $("#featured-tags").innerHTML = S.featured.tags
    .map((tag) => `<li>${tag}</li>`)
    .join("");

  $("#featured-facts").innerHTML = S.featured.facts
    .map(
      (item) => `
        <div class="fact">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `
    )
    .join("");

  /* Proof */
  $("#proof-grid").innerHTML = S.proof
    .map(
      (item) => `
        <article class="proof-card">
          <span class="proof-icon"><i data-lucide="${item.icon}"></i></span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  $("#review-tags").innerHTML = S.reviewTags
    .map(
      (item) => `
        <span class="review-tag">${item.label}<strong>${item.count}</strong></span>
      `
    )
    .join("");

  setText("#review-caution", S.reviewCaution);

  /* Collection */
  setText("#collection-title", S.collection.title);
  setText("#collection-description", S.collection.description);

  $("#collection-grid").innerHTML = S.collection.rooms
    .map((room) => {
      const isActive = room.status === "운영 중" && room.url;
      const action = isActive
        ? `<a class="button button-primary" href="${room.url}" target="_blank" rel="noreferrer noopener">
             삼삼엠투에서 상세 보기
             <i data-lucide="arrow-up-right"></i>
           </a>`
        : `<span class="button button-disabled" aria-disabled="true">운영 준비 중</span>`;

      return `
        <article class="collection-card">
          <div class="collection-photo">
            <img
              src="${room.image}"
              alt="${room.imageAlt}"
              width="1440"
              height="1080"
              loading="lazy"
              decoding="async"
            />
            <span class="collection-status ${isActive ? "" : "preparing"}">${room.status}</span>
          </div>

          <div class="collection-body">
            <h3>${room.name}</h3>
            <p class="collection-location">${room.location}</p>
            <p class="collection-summary">${room.summary}</p>

            <div class="collection-tags">
              ${room.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>

            <div class="collection-action">${action}</div>
          </div>
        </article>
      `;
    })
    .join("");

  /* Location */
  setText("#location-title", S.location.title);
  setText("#location-description", S.location.description);
  setText("#location-area", S.location.area);
  setText("#location-note", S.location.note);

  setHref("#naver-map", S.location.maps.naver);
  setHref("#kakao-map", S.location.maps.kakao);

  $("#location-benefits").innerHTML = S.location.benefits
    .map(
      (item) => `
        <article class="location-benefit">
          <i data-lucide="${item.icon}"></i>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  /* Gallery */
  $("#gallery-grid").innerHTML = S.gallery.items
    .map(
      (item, index) => `
        <div class="gallery-item">
          <button
            class="gallery-button"
            type="button"
            data-index="${index}"
            aria-label="${item.alt} 크게 보기"
          >
            <img
              src="${item.src}"
              alt="${item.alt}"
              width="1440"
              height="1080"
              loading="lazy"
              decoding="async"
            />
            <span class="gallery-label">${item.label}</span>
          </button>
        </div>
      `
    )
    .join("");

  setText("#gallery-disclaimer", S.gallery.disclaimer);

  /* Process */
  $("#process-grid").innerHTML = S.process
    .map(
      (item) => `
        <li class="process-card">
          <span class="process-number">${item.number}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </li>
      `
    )
    .join("");

  /* Host */
  setText("#host-avatar", S.host.avatar);
  setText("#host-name", S.host.name);
  setText("#host-intro", S.host.intro);

  $("#host-facts").innerHTML = S.host.facts
    .map(
      (item) => `
        <span class="host-fact">${item.label}<strong>${item.value}</strong></span>
      `
    )
    .join("");

  /* CTA + Footer */
  setText("#cta-title", S.cta.title);
  setText("#cta-description", S.cta.description);

  setText("#footer-brand", S.brand.name);
  setText("#footer-tagline", S.brand.tagline);
  setText("#footer-platform-note", S.platform.nonAffiliation);
  setText("#footer-data-note", S.footer.dataNote);
  setText("#footer-copyright", S.footer.copyright);

  /* Mobile menu */
  const menuButton = $("#menu-button");
  const mobileNav = $("#mobile-nav");

  menuButton.addEventListener("click", () => {
    const open = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    menuButton.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
    document.body.classList.toggle("menu-open", open);
    window.lucide?.createIcons();
  });

  mobileNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    mobileNav.setAttribute("hidden", "");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    menuButton.innerHTML = '<i data-lucide="menu"></i>';
    document.body.classList.remove("menu-open");
    window.lucide?.createIcons();
  });

  /* Gallery lightbox */
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxCaption = $("#lightbox-caption");

  $("#gallery-grid").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-index]");
    if (!button) return;

    const item = S.gallery.items[Number(button.dataset.index)];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.alt;
    lightbox.showModal();
  });

  $("#lightbox-close").addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  /* Image fallback: blank photo prevention */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener(
      "error",
      () => {
        if (!img.src.endsWith("/images/hero.webp")) {
          img.src = "./images/hero.webp";
        }
      },
      { once: true }
    );
  });

  window.lucide?.createIcons({ "stroke-width": 1.8 });
})();
