(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector) => document.querySelector(selector);
  const setText = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value;
  };

  const phoneHref = `tel:${S.contact.phone.replace(/[^0-9+]/g, "")}`;
  const smsHref = `sms:${S.contact.phone.replace(/[^0-9+]/g, "")}`;

  document.title = `${S.brandName} | 풀옵션 단기임대 · 한 달 살기`;

  setText("#brand-name", S.brandName);
  setText("#brand-tagline", S.brandTagline);
  setText("#hero-eyebrow", S.hero.eyebrow);
  setText("#hero-title", S.hero.title);
  setText("#hero-description", S.hero.description);
  setText("#contact-hours", S.contact.hours);

  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;
  $("#hero-phone").href = phoneHref;
  $("#hero-kakao").href = S.contact.kakaoUrl;
  $("#mobile-phone").href = phoneHref;
  $("#mobile-kakao").href = S.contact.kakaoUrl;

  $("#hero-badges").innerHTML = S.hero.badges
    .map((item) => `<li><i data-lucide="check"></i>${item}</li>`)
    .join("");

  const navHtml = S.navItems
    .map((item) => `<a href="#${item.id}">${item.label}</a>`)
    .join("");
  $("#desktop-nav").innerHTML =
    navHtml +
    `<a class="nav-phone" href="${phoneHref}"><i data-lucide="phone"></i>전화 문의</a>`;
  $("#mobile-nav").innerHTML = navHtml;
  $("#footer-nav").innerHTML = S.navItems
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join("");

  $("#highlights").innerHTML = S.highlights
    .map(
      (item) => `
        <li>
          <i data-lucide="${item.icon}"></i>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </li>`
    )
    .join("");

  setText("#about-title", S.about.title);
  setText("#about-description", S.about.description);
  $("#about-image").src = S.about.image;
  $("#about-image").alt = S.about.imageAlt;
  $("#use-cases").innerHTML = S.about.useCases
    .map(
      (item) => `
        <li>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </li>`
    )
    .join("");

  $("#gallery-main").src = S.gallery.main.src;
  $("#gallery-main").alt = S.gallery.main.alt;
  $("#gallery-list").innerHTML = S.gallery.items
    .map(
      (item) => `
        <li><img src="${item.src}" alt="${item.alt}" loading="lazy" /></li>`
    )
    .join("");

  $("#amenities-list").innerHTML = S.amenities
    .map(
      (item) => `
        <li>
          <span class="icon-box"><i data-lucide="${item.icon}"></i></span>
          <strong>${item.label}</strong>
        </li>`
    )
    .join("");

  $("#rules-list").innerHTML = S.rules
    .map(
      (item) => `
        <div>
          <dt>${item.label}</dt>
          <dd>${item.value}</dd>
        </div>`
    )
    .join("");

  setText("#location-address", S.location.address);
  setText("#location-note", S.location.note);
  $("#naver-map").href = S.location.mapLinks.naver;
  $("#kakao-map").href = S.location.mapLinks.kakao;
  $("#transport-list").innerHTML = S.location.transport
    .map((item) => `<li>${item}</li>`)
    .join("");
  $("#nearby-list").innerHTML = S.location.nearby
    .map((item) => `<li>${item}</li>`)
    .join("");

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
        </details>`
    )
    .join("");

  const contacts = [
    { label: "전화 문의", sub: S.contact.phone, href: phoneHref, icon: "phone" },
    { label: "문자 문의", sub: "24시간 접수", href: smsHref, icon: "message-square" },
    { label: "카카오톡 문의", sub: "빠른 상담", href: S.contact.kakaoUrl, icon: "message-circle", external: true },
    { label: "이메일 문의", sub: S.contact.email, href: `mailto:${S.contact.email}`, icon: "mail" }
  ];

  $("#contact-list").innerHTML = contacts
    .map(
      (item) => `
        <li>
          <a href="${item.href}" ${item.external ? 'target="_blank" rel="noreferrer noopener"' : ""}>
            <span class="contact-icon"><i data-lucide="${item.icon}"></i></span>
            <span>
              <strong>${item.label}</strong>
              <span class="contact-sub">${item.sub}</span>
            </span>
          </a>
        </li>`
    )
    .join("");

  setText("#footer-brand", S.brandName);
  setText("#footer-tagline", S.brandTagline);
  setText("#footer-phone", S.contact.phone);
  setText("#footer-email", S.contact.email);
  setText("#footer-notice", S.footer.notice);
  setText("#footer-copyright", S.footer.copyright);
  $("#footer-phone").href = phoneHref;
  $("#footer-email").href = `mailto:${S.contact.email}`;

  const menuButton = $("#menu-button");
  const mobileNav = $("#mobile-nav");

  menuButton.addEventListener("click", () => {
    const open = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    menuButton.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
    document.body.classList.toggle("menu-open", open);
    if (window.lucide) window.lucide.createIcons();
  });

  mobileNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    mobileNav.setAttribute("hidden", "");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    menuButton.innerHTML = `<i data-lucide="menu"></i>`;
    document.body.classList.remove("menu-open");
    if (window.lucide) window.lucide.createIcons();
  });

  if (window.lucide) {
    window.lucide.createIcons({ "stroke-width": 1.8 });
  }
})();
