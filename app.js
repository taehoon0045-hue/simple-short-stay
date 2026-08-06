(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector) => document.querySelector(selector);

  const text = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value ?? "";
  };

  const href = (selector, value) => {
    const element = $(selector);
    if (element) element.href = value || "#";
  };

  document.title = S.seo.title;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", S.seo.description);

  /* 검색엔진이 사이트 성격을 이해하도록 기본 구조화 데이터 추가 */
  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: S.brand.name,
    url: S.seo.siteUrl,
    description: S.seo.description,
    areaServed: ["충청남도 천안시", "서울특별시 송파구 잠실"]
  });
  document.head.appendChild(schema);

  /* 공통 링크 */
  [
    "#hero-platform",
    "#price-button",
    "#review-button",
    "#cta-button",
    "#mobile-platform"
  ].forEach((selector) => href(selector, S.platform.roomUrl));

  /* 브랜드 */
  text("#brand-name", S.brand.name);
  text("#brand-subtitle", S.brand.subtitle);
  text("#platform-note", S.platform.note);

  /* 메뉴 */
  const navMarkup = S.nav
    .map((item) => `<a href="#${item.id}">${item.label}</a>`)
    .join("");

  $("#desktop-nav").innerHTML =
    navMarkup +
    `<a class="platform-nav" href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">삼삼엠투 ↗</a>`;

  $("#mobile-nav").innerHTML =
    navMarkup +
    `<a href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">삼삼엠투 숙소 페이지 ↗</a>`;

  $("#footer-nav").innerHTML = S.nav
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join("");

  /* Hero */
  text("#hero-eyebrow", S.hero.eyebrow);
  text("#hero-title", S.hero.title);
  text("#hero-description", S.hero.description);
  text("#hero-caption", S.hero.caption);

  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;

  $("#hero-chips").innerHTML = S.heroChips
    .map((item) => `<span class="chip">${item}</span>`)
    .join("");

  $("#trust-strip").innerHTML = S.trust
    .map(
      (item) => `
        <div class="trust-item">
          <strong>${item.value}</strong>
          <span>${item.label}</span>
        </div>
      `
    )
    .join("");

  /* Listing */
  text("#listing-title", S.listing.title);
  text("#listing-address", S.listing.address);
  text("#minimum-stay", S.listing.minimumStay);
  text("#weekly-total", S.listing.weeklyTotal);

  $("#price-breakdown").innerHTML = S.listing.priceBreakdown
    .map(
      (item) => `
        <div class="price-line">
          <dt>${item.label}</dt>
          <dd><strong>${item.value}</strong></dd>
        </div>
      `
    )
    .join("");

  $("#room-facts").innerHTML = S.listing.facts
    .map(
      (item) => `
        <article class="fact-card">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </article>
      `
    )
    .join("");

  /* Introduction */
  text("#intro-lead", S.intro.lead);
  text("#intro-closing", S.intro.closing);

  $("#intro-points").innerHTML = S.intro.points
    .map((item) => `<li>${item}</li>`)
    .join("");

  $("#caution-points").innerHTML = S.intro.cautions
    .map((item) => `<li>${item}</li>`)
    .join("");

  /* Facilities */
  $("#facility-grid").innerHTML = S.facilities
    .map(
      (item) => `
        <article class="facility-card">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  text("#parking-title", S.parking.title);
  text("#parking-description", S.parking.description);

  /* Location */
  text("#road-address", S.location.road);
  text("#lot-address", S.location.lot);

  href("#naver-map", S.location.maps.naver);
  href("#kakao-map", S.location.maps.kakao);

  $("#location-benefits").innerHTML = S.location.benefits
    .map(
      (item) => `
        <article class="location-benefit">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  /* Reviews */
  text("#room-rating", S.reviews.rating);
  text("#review-count", S.reviews.count);

  $("#review-tags").innerHTML = S.reviews.tags
    .map(
      (item) => `
        <span class="review-tag">${item.label}<strong>${item.count}</strong></span>
      `
    )
    .join("");

  $("#review-notes").innerHTML = S.reviews.notes
    .map((item) => `<li>${item}</li>`)
    .join("");

  /* Host */
  text("#host-avatar", S.host.avatar);
  text("#host-badge", S.host.badge);
  text("#host-name", S.host.name);
  text("#host-intro", S.host.intro);

  $("#host-stats").innerHTML = S.host.stats
    .map(
      (item) => `
        <div class="host-stat">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
        </div>
      `
    )
    .join("");

  /* Refund */
  $("#refund-grid").innerHTML = S.refunds
    .map(
      (item) => `
        <article class="refund-card">
          <span>${item.timing}</span>
          <strong>${item.result}</strong>
        </article>
      `
    )
    .join("");

  $("#refund-notes").innerHTML = S.refundNotes
    .map((item) => `<li>${item}</li>`)
    .join("");

  /* Jamsil */
  $("#jamsil-grid").innerHTML = S.jamsilRooms
    .map(
      (room) => `
        <article class="jamsil-card">
          <span class="status-pill">${room.status}</span>
          <h3>${room.name}</h3>
          <p class="area">${room.area}</p>
          <p class="description">${room.description}</p>
        </article>
      `
    )
    .join("");

  /* Footer */
  text("#footer-brand", S.brand.name);
  text("#footer-subtitle", S.brand.subtitle);
  text("#footer-platform-note", S.platform.nonAffiliation);
  text("#footer-data-note", S.footer.dataNote);
  text("#footer-copyright", S.footer.copyright);

  /* Mobile menu */
  const menuButton = $("#menu-button");
  const mobileNav = $("#mobile-nav");

  menuButton.addEventListener("click", () => {
    const opening = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden");
    menuButton.setAttribute("aria-expanded", String(opening));
    menuButton.setAttribute("aria-label", opening ? "메뉴 닫기" : "메뉴 열기");
    document.body.classList.toggle("menu-open", opening);
  });

  mobileNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;

    mobileNav.setAttribute("hidden", "");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    document.body.classList.remove("menu-open");
  });

  /* 이미지 오류 시 흰 빈칸이 생기지 않도록 대표 이미지를 사용 */
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        image.src = "./images/hero.webp";
      },
      { once: true }
    );
  });
})();
