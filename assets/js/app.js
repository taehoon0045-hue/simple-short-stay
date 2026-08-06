(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector) => document.querySelector(selector);
  const text = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value ?? "";
  };
  const href = (selector, value) => {
    const el = $(selector);
    if (el) el.href = value || "#";
  };

  const telUrl = `tel:${S.contact.phone}`;
  const smsUrl = (message) => `sms:${S.contact.phone}?body=${encodeURIComponent(message)}`;
  const defaultSms = "롯데월드타워 인근 단기임대 문의드립니다. 희망 입실일 / 이용 기간 / 인원 / 주차 여부 / 필요한 조건을 남깁니다.";

  document.title = S.seo.title;
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", S.seo.description);

  ["#hero-platform", "#final-platform", "#mobile-platform"].forEach((selector) => href(selector, S.platform.url));
  ["#phone-link", "#call-button", "#mobile-call"].forEach((selector) => href(selector, telUrl));
  ["#final-sms", "#mobile-sms"].forEach((selector) => href(selector, smsUrl(defaultSms)));

  text("#brand-name", S.brand.name);
  text("#brand-subtitle", S.brand.subtitle);
  text("#platform-note", S.platform.note);

  const navMarkup = S.nav.map((item) => `<a href="#${item.id}">${item.label}</a>`).join("");
  $("#desktop-nav").innerHTML = navMarkup + `<a class="platform-nav" href="${S.platform.url}" target="_blank" rel="noreferrer noopener">삼삼엠투 ↗</a>`;
  $("#mobile-nav").innerHTML = navMarkup + `<a href="${S.platform.url}" target="_blank" rel="noreferrer noopener">삼삼엠투 확인 ↗</a>`;
  $("#footer-nav").innerHTML = S.nav.map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`).join("");

  text("#hero-eyebrow", S.hero.eyebrow);
  text("#hero-title", S.hero.title);
  text("#hero-description", S.hero.description);
  text("#hero-caption", S.hero.caption);
  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;
  $("#hero-tags").innerHTML = S.hero.tags.map((item) => `<span class="tag">${item}</span>`).join("");
  $("#hero-stats").innerHTML = S.hero.stats.map((item) => `<div class="stat-item"><strong>${item.value}</strong><span>${item.label}</span></div>`).join("");

  text("#location-title", S.location.title);
  text("#location-description", S.location.description);
  text("#location-area", S.location.area);
  text("#location-note", S.location.note);
  href("#naver-map", S.location.maps.naver);
  href("#kakao-map", S.location.maps.kakao);
  $("#location-benefits").innerHTML = S.location.benefits.map((item) => `<article class="location-benefit reveal"><h3>${item.title}</h3><p>${item.description}</p></article>`).join("");

  text("#stay-title", S.stay.title);
  text("#stay-description", S.stay.description);
  text("#stay-intro", S.stay.intro);
  $("#stay-points").innerHTML = S.stay.points.map((item) => `<li>${item}</li>`).join("");
  $("#stay-facts").innerHTML = S.stay.facts.map((item) => `<article class="stay-fact reveal"><span>${item.label}</span><strong>${item.value}</strong></article>`).join("");

  $("#gallery-grid").innerHTML = S.gallery.items.map((item, index) => `
    <button class="gallery-button reveal" type="button" data-gallery-index="${index}" aria-label="${item.alt} 크게 보기">
      <img src="${item.src}" alt="${item.alt}" width="1280" height="960" loading="lazy" decoding="async" />
      <span class="gallery-label">${item.label}</span>
    </button>
  `).join("");
  text("#gallery-notice", S.gallery.notice);

  const lightbox = $("#lightbox");
  $("#gallery-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-index]");
    if (!button) return;
    const item = S.gallery.items[Number(button.dataset.galleryIndex)];
    $("#lightbox-image").src = item.src;
    $("#lightbox-image").alt = item.alt;
    $("#lightbox-caption").textContent = item.alt;
    lightbox.showModal();
    document.body.classList.add("dialog-open");
  });
  const closeLightbox = () => {
    lightbox.close();
    document.body.classList.remove("dialog-open");
  };
  $("#lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  $("#uses-grid").innerHTML = S.uses.map((item) => `<article class="use-card reveal"><span class="use-number">${item.number}</span><h3>${item.title}</h3><p>${item.description}</p></article>`).join("");

  text("#phone-link", S.contact.displayPhone);
  const today = new Date();
  $("#check-in").min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
  $("#inquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const checkIn = $("#check-in").value;
    if (!checkIn) {
      $("#check-in").focus();
      return;
    }
    const message = [
      "롯데월드타워 인근 단기임대 문의드립니다.",
      `희망 입실일: ${checkIn}`,
      `이용 기간: ${$("#stay-length").value}`,
      `이용 인원: ${$("#guest-count").value}`,
      `주차: ${$("#parking").value}`,
      `요청 조건: ${$("#inquiry-note").value.trim() || "별도 조건 없음"}`
    ].join("\n");
    window.location.href = smsUrl(message);
  });

  $("#faq-list").innerHTML = S.faq.map((item) => `
    <details class="faq-item reveal">
      <summary><span class="faq-question"><span>${item.question}</span><span class="faq-plus" aria-hidden="true">+</span></span></summary>
      <p>${item.answer}</p>
    </details>
  `).join("");

  text("#footer-brand", S.brand.name);
  text("#footer-subtitle", S.brand.subtitle);
  text("#footer-notice", S.footer.notice);
  text("#footer-copyright", S.footer.copyright);

  const schema = document.createElement("script");
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: S.brand.name,
    url: S.seo.siteUrl,
    telephone: S.contact.displayPhone,
    description: S.seo.description,
    areaServed: "서울특별시 송파구 롯데월드타워 인근"
  });
  document.head.appendChild(schema);

  const menuToggle = $("#menu-toggle");
  const mobileNav = $("#mobile-nav");
  menuToggle.addEventListener("click", () => {
    const opening = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden");
    menuToggle.setAttribute("aria-expanded", String(opening));
    menuToggle.setAttribute("aria-label", opening ? "메뉴 닫기" : "메뉴 열기");
    document.body.classList.toggle("menu-open", opening);
  });
  mobileNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    mobileNav.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    document.body.classList.remove("menu-open");
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      if (!image.src.endsWith("/assets/images/hero.webp")) image.src = "./assets/images/hero.webp";
    }, { once: true });
  });
})();
