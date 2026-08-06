(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector) => document.querySelector(selector);

  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value ?? "";
  };

  const setHref = (selector, value) => {
    const element = $(selector);
    if (element) element.href = value || "#";
  };

  /* 검색 노출 정보 적용 */
  document.title = S.seo.title;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute("content", S.seo.description);
  }

  /* 구조화 데이터: 검색엔진이 사이트 성격을 이해하도록 돕습니다. */
  const structuredData = document.createElement("script");
  structuredData.type = "application/ld+json";
  structuredData.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: S.brandName,
    url: S.seo.siteUrl,
    description: S.seo.description,
    areaServed: "서울특별시 송파구 잠실"
  });
  document.head.appendChild(structuredData);

  /* 브랜드 */
  setText("#brand-name", S.brandName);
  setText("#brand-tagline", S.brandTagline);

  /* 삼삼엠투 링크를 사용하는 모든 버튼 */
  [
    "#hero-33m2",
    "#all-33m2",
    "#cta-33m2",
    "#mobile-33m2"
  ].forEach((selector) => setHref(selector, S.platform.mainUrl));

  setText("#platform-note", S.platform.note);

  /* 메뉴 */
  const navMarkup = S.navItems
    .map((item) => `<a href="#${item.id}">${item.label}</a>`)
    .join("");

  $("#desktop-nav").innerHTML =
    navMarkup +
    `<a class="nav-platform" href="${S.platform.mainUrl}" target="_blank" rel="noreferrer noopener">
      <i data-lucide="external-link"></i>
      삼삼엠투
    </a>`;

  $("#mobile-nav").innerHTML =
    navMarkup +
    `<a href="${S.platform.mainUrl}" target="_blank" rel="noreferrer noopener">삼삼엠투에서 보기</a>`;

  $("#footer-nav").innerHTML = S.navItems
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join("");

  /* 첫 화면 */
  setText("#hero-eyebrow", S.hero.eyebrow);
  setText("#hero-title", S.hero.title);
  setText("#hero-description", S.hero.description);
  setText("#hero-caption", S.hero.caption);

  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;

  $("#hero-badges").innerHTML = S.hero.badges
    .map(
      (badge) =>
        `<li><i data-lucide="check"></i><span>${badge}</span></li>`
    )
    .join("");

  /* 장점 */
  $("#highlights").innerHTML = S.highlights
    .map(
      (item) => `
        <li>
          <i data-lucide="${item.icon}"></i>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </li>
      `
    )
    .join("");

  /* 숙소 카드 */
  setText("#rooms-title", S.roomsTitle);
  setText("#rooms-description", S.roomsDescription);

  $("#rooms-grid").innerHTML = S.rooms
    .map((room) => {
      const isOpen = room.status === "운영중" && room.url;
      const statusClass = isOpen ? "" : "preparing";
      const action = isOpen
        ? `<a class="button button-primary" href="${room.url}" target="_blank" rel="noreferrer noopener">
             삼삼엠투에서 상세 보기
             <i data-lucide="arrow-up-right"></i>
           </a>`
        : `<span class="button button-disabled" aria-disabled="true">준비 중인 숙소</span>`;

      return `
        <article class="room-card">
          <div class="room-photo">
            <img
              src="${room.image}"
              alt="${room.imageAlt}"
              loading="lazy"
              width="1448"
              height="1086"
            />
          </div>

          <div class="room-body">
            <div class="room-topline">
              <h3>${room.name}</h3>
              <span class="room-status ${statusClass}">${room.status}</span>
            </div>

            <p class="room-area">${room.area}</p>
            <p class="room-summary">${room.summary}</p>

            <div class="room-tags">
              ${room.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>

            <div class="room-action">${action}</div>
          </div>
        </article>
      `;
    })
    .join("");

  /* 위치 */
  setText("#location-title", S.location.title);
  setText("#location-summary", S.location.summary);
  setText("#location-area", S.location.area);
  setText("#location-note", S.location.note);

  setHref("#naver-map", S.location.mapLinks.naver);
  setHref("#kakao-map", S.location.mapLinks.kakao);

  $("#transport-list").innerHTML = S.location.transport
    .map((item) => `<li>${item}</li>`)
    .join("");

  $("#nearby-list").innerHTML = S.location.nearby
    .map((item) => `<li>${item}</li>`)
    .join("");

  /* 사진 갤러리 */
  setText("#gallery-title", S.gallery.title);
  setText("#gallery-description", S.gallery.description);
  setText("#gallery-disclaimer", S.gallery.disclaimer);

  $("#gallery-main").src = S.gallery.main.src;
  $("#gallery-main").alt = S.gallery.main.alt;

  $("#gallery-list").innerHTML = S.gallery.items
    .map(
      (item, index) => `
        <li>
          <button
            type="button"
            data-lightbox-index="${index}"
            aria-label="${item.alt} 크게 보기"
          >
            <img
              src="${item.src}"
              alt="${item.alt}"
              loading="lazy"
              width="1448"
              height="1086"
            />
          </button>
        </li>
      `
    )
    .join("");

  /* 이용 순서 */
  setText("#process-title", S.processTitle);
  setText("#process-description", S.processDescription);

  $("#process-list").innerHTML = S.process
    .map(
      (item) => `
        <li>
          <span class="process-icon">
            <i data-lucide="${item.icon}"></i>
          </span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </li>
      `
    )
    .join("");

  /* 편의시설 */
  setText("#amenities-title", S.amenitiesTitle);
  setText("#amenities-description", S.amenitiesDescription);

  $("#amenities-list").innerHTML = S.amenities
    .map(
      (item) => `
        <li>
          <span class="icon-box"><i data-lucide="${item.icon}"></i></span>
          <strong>${item.label}</strong>
        </li>
      `
    )
    .join("");

  /* FAQ */
  setText("#faq-description", S.faqDescription);

  $("#faq-list").innerHTML = S.faq
    .map(
      (item) => `
        <details class="faq-item">
          <summary>
            <span class="faq-question">
              <span>${item.question}</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </span>
          </summary>
          <p>${item.answer}</p>
        </details>
      `
    )
    .join("");

  /* 최종 CTA */
  setText("#cta-title", S.cta.title);
  setText("#cta-description", S.cta.description);

  /* 하단 */
  setText("#footer-brand", S.brandName);
  setText("#footer-tagline", S.brandTagline);
  setText("#footer-notice", S.footer.notice);
  setText("#footer-affiliation", S.platform.affiliation);
  setText("#footer-copyright", S.footer.copyright);

  /* 모바일 메뉴 */
  const menuButton = $("#menu-button");
  const mobileNav = $("#mobile-nav");

  menuButton.addEventListener("click", () => {
    const willOpen = mobileNav.hasAttribute("hidden");

    mobileNav.toggleAttribute("hidden");
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute(
      "aria-label",
      willOpen ? "메뉴 닫기" : "메뉴 열기"
    );
    menuButton.innerHTML = `<i data-lucide="${willOpen ? "x" : "menu"}"></i>`;
    document.body.classList.toggle("menu-open", willOpen);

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

  /* 사진 확대 */
  const lightbox = $("#photo-lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxCaption = $("#lightbox-caption");

  const openLightbox = (item) => {
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.alt;
    lightbox.showModal();
  };

  $("#gallery-main-button").addEventListener("click", () => {
    openLightbox(S.gallery.main);
  });

  $("#gallery-list").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-lightbox-index]");
    if (!button) return;

    const index = Number(button.dataset.lightboxIndex);
    openLightbox(S.gallery.items[index]);
  });

  $("#lightbox-close").addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  /* 이미지 오류가 나면 대표 이미지로 대체해 빈칸을 막습니다. */
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        if (!image.src.endsWith("/images/hero.webp")) {
          image.src = "./images/hero.webp";
        }
      },
      { once: true }
    );
  });

  window.lucide?.createIcons({ "stroke-width": 1.8 });
})();
