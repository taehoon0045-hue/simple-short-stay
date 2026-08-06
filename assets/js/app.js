(() => {
  "use strict";

  const S = window.SITE;
  const $ = (selector, parent = document) => parent.querySelector(selector);

  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value ?? "";
  };

  const setHref = (selector, value) => {
    const element = $(selector);
    if (element) element.href = value || "#";
  };

  const telUrl = `tel:${S.contact.phone}`;

  const buildSmsUrl = (message) => {
    /*
      Android는 sms:전화번호?body=문장 형식을 사용합니다.
      일부 기기에서는 문자 앱이 열린 뒤 전송 버튼을 직접 눌러야 합니다.
    */
    return `sms:${S.contact.phone}?body=${encodeURIComponent(message)}`;
  };

  const defaultSmsMessage =
    "잠실 단기임대 문의드립니다. 희망 입실일 / 이용 기간 / 인원 / 주차 여부 / 필요한 조건을 남깁니다.";

  const roomById = (id) => S.rooms.find((room) => room.id === id);

  // ---------------------------------------------------------------
  // 문서 기본 정보
  // ---------------------------------------------------------------
  document.title = S.seo.title;

  const descriptionMeta = $('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.setAttribute("content", S.seo.description);
  }

  const structuredData = document.createElement("script");
  structuredData.type = "application/ld+json";
  structuredData.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: S.brand.name,
    url: S.seo.siteUrl,
    telephone: S.contact.displayPhone,
    description: S.seo.description,
    areaServed: "서울특별시 송파구 잠실",
  });
  document.head.appendChild(structuredData);

  // ---------------------------------------------------------------
  // 브랜드·공통 링크
  // ---------------------------------------------------------------
  setText("#brand-name", S.brand.name);
  setText("#brand-subtitle", S.brand.subtitle);
  setText("#platform-note", S.platform.note);

  ["#hero-platform", "#final-platform", "#mobile-platform"].forEach(
    (selector) => setHref(selector, S.platform.url)
  );

  ["#contact-phone", "#call-button", "#mobile-call"].forEach((selector) =>
    setHref(selector, telUrl)
  );

  ["#final-sms", "#mobile-sms"].forEach((selector) =>
    setHref(selector, buildSmsUrl(defaultSmsMessage))
  );

  // ---------------------------------------------------------------
  // 메뉴
  // ---------------------------------------------------------------
  const navMarkup = S.nav
    .map((item) => `<a href="#${item.id}">${item.label}</a>`)
    .join("");

  $("#desktop-nav").innerHTML =
    navMarkup +
    `<a class="nav-platform" href="${S.platform.url}" target="_blank" rel="noreferrer noopener">삼삼엠투 ↗</a>`;

  $("#mobile-nav").innerHTML =
    navMarkup +
    `<a href="${S.platform.url}" target="_blank" rel="noreferrer noopener">삼삼엠투 확인 ↗</a>`;

  $("#footer-nav").innerHTML = S.nav
    .map((item) => `<li><a href="#${item.id}">${item.label}</a></li>`)
    .join("");

  // ---------------------------------------------------------------
  // Hero
  // ---------------------------------------------------------------
  setText("#hero-eyebrow", S.hero.eyebrow);
  setText("#hero-title", S.hero.title);
  setText("#hero-description", S.hero.description);
  setText("#hero-caption", S.hero.caption);

  $("#hero-image").src = S.hero.image;
  $("#hero-image").alt = S.hero.imageAlt;

  $("#hero-tags").innerHTML = S.hero.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");

  $("#hero-stats").innerHTML = S.hero.stats
    .map(
      (item) => `
        <div class="stat-item">
          <strong>${item.value}</strong>
          <span>${item.label}</span>
        </div>
      `
    )
    .join("");

  // ---------------------------------------------------------------
  // 잠실 생활권 탭
  // ---------------------------------------------------------------
  setText("#area-title", S.area.title);
  setText("#area-description", S.area.description);
  setHref("#naver-map", S.area.maps.naver);
  setHref("#kakao-map", S.area.maps.kakao);

  const renderArea = (areaId) => {
    const area = S.area.items.find((item) => item.id === areaId);
    if (!area) return;

    setText("#area-panel-label", area.label);
    setText("#area-panel-title", area.title);
    setText("#area-panel-description", area.description);

    $("#area-panel-points").innerHTML = area.points
      .map((point) => `<li>${point}</li>`)
      .join("");

    document.querySelectorAll(".area-tab").forEach((button) => {
      const selected = button.dataset.areaId === areaId;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  };

  $("#area-tabs").innerHTML = S.area.items
    .map(
      (item, index) => `
        <button
          class="area-tab"
          type="button"
          role="tab"
          data-area-id="${item.id}"
          aria-selected="${index === 0}"
          tabindex="${index === 0 ? 0 : -1}"
        >
          ${item.tab}
        </button>
      `
    )
    .join("");

  $("#area-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-area-id]");
    if (!button) return;
    renderArea(button.dataset.areaId);
  });

  $("#area-tabs").addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;

    const buttons = [...document.querySelectorAll(".area-tab")];
    const currentIndex = buttons.indexOf(document.activeElement);
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (currentIndex + direction + buttons.length) % buttons.length;

    buttons[nextIndex].focus();
    renderArea(buttons[nextIndex].dataset.areaId);
  });

  renderArea(S.area.items[0].id);

  // ---------------------------------------------------------------
  // 숙소 목록과 필터
  // ---------------------------------------------------------------
  setText("#rooms-title", S.roomsSection.title);
  setText("#rooms-description", S.roomsSection.description);

  const purposeLabels = Object.fromEntries(
    S.filters.map((filter) => [filter.id, filter.label])
  );

  $("#room-filters").innerHTML = S.filters
    .map(
      (filter, index) => `
        <button
          class="filter-button ${index === 0 ? "is-active" : ""}"
          type="button"
          data-filter="${filter.id}"
          aria-pressed="${index === 0}"
        >
          ${filter.label}
        </button>
      `
    )
    .join("");

  const renderRooms = (filter = "all") => {
    const rooms =
      filter === "all"
        ? S.rooms
        : S.rooms.filter((room) => room.purposes.includes(filter));

    setText(
      "#room-count",
      `${purposeLabels[filter] || "전체"} 기준 ${rooms.length}개 유형`
    );

    $("#room-grid").innerHTML = rooms.length
      ? rooms
          .map(
            (room) => `
              <article class="room-card reveal is-visible">
                <div class="room-image-shell">
                  <img
                    src="${room.image}"
                    alt="${room.imageAlt}"
                    width="1280"
                    height="960"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div class="room-body">
                  <div class="room-top">
                    <span class="status-pill">${room.status}</span>
                  </div>

                  <h3>${room.name}</h3>
                  <p class="room-area">${room.area}</p>
                  <p class="room-description">${room.description}</p>

                  <div class="room-purpose-row">
                    ${room.purposes
                      .map(
                        (purpose) =>
                          `<span class="room-purpose">${purposeLabels[purpose]}</span>`
                      )
                      .join("")}
                  </div>

                  <div class="room-actions">
                    <button
                      class="room-detail"
                      type="button"
                      data-room-detail="${room.id}"
                    >
                      상세 보기
                    </button>

                    <button
                      class="room-inquiry"
                      type="button"
                      data-room-inquiry="${room.id}"
                    >
                      문의하기
                    </button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="empty-state">선택한 조건의 숙소 유형을 준비 중입니다.</div>`;
  };

  $("#room-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderRooms(button.dataset.filter);
  });

  renderRooms();

  // ---------------------------------------------------------------
  // 숙소 상세 모달
  // ---------------------------------------------------------------
  const dialog = $("#room-dialog");
  let activeRoomId = null;

  const openRoomDialog = (roomId) => {
    const room = roomById(roomId);
    if (!room) return;

    activeRoomId = room.id;
    $("#dialog-image").src = room.image;
    $("#dialog-image").alt = room.imageAlt;
    setText("#dialog-status", room.status);
    setText("#dialog-title", room.name);
    setText("#dialog-area", room.area);
    setText("#dialog-description", room.description);

    $("#dialog-features").innerHTML = room.features
      .map((feature) => `<li>${feature}</li>`)
      .join("");

    setHref(
      "#dialog-platform",
      room.platformUrl || S.platform.url
    );

    dialog.showModal();
    document.body.classList.add("dialog-open");
  };

  const closeRoomDialog = () => {
    dialog.close();
    document.body.classList.remove("dialog-open");
  };

  $("#room-grid").addEventListener("click", (event) => {
    const detailButton = event.target.closest("[data-room-detail]");
    const inquiryButton = event.target.closest("[data-room-inquiry]");

    if (detailButton) {
      openRoomDialog(detailButton.dataset.roomDetail);
      return;
    }

    if (inquiryButton) {
      const room = roomById(inquiryButton.dataset.roomInquiry);
      if (!room) return;

      $("#inquiry-note").value =
        `${room.name} (${room.area}) 유형을 문의합니다. `;
      $("#inquiry").scrollIntoView({ behavior: "smooth" });
      $("#check-in").focus({ preventScroll: true });
    }
  });

  $("#dialog-close").addEventListener("click", closeRoomDialog);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeRoomDialog();
  });

  $("#dialog-inquiry").addEventListener("click", () => {
    const room = roomById(activeRoomId);
    if (room) {
      $("#inquiry-note").value =
        `${room.name} (${room.area}) 유형을 문의합니다. `;
    }
    closeRoomDialog();
    $("#inquiry").scrollIntoView({ behavior: "smooth" });
  });

  // ---------------------------------------------------------------
  // 빠른 추천
  // ---------------------------------------------------------------
  const scoreRoom = (room, purpose, guests, priority) => {
    let score = 0;
    if (room.purposes.includes(purpose)) score += 4;
    if (room.guests.includes(Number(guests))) score += 2;
    if (room.priorities.includes(priority)) score += 3;
    return score;
  };

  $("#match-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const purpose = $("#match-purpose").value;
    const guests = $("#match-guests").value;
    const priority = $("#match-priority").value;

    const ranked = [...S.rooms].sort(
      (a, b) =>
        scoreRoom(b, purpose, guests, priority) -
        scoreRoom(a, purpose, guests, priority)
    );

    const best = ranked[0];
    setText("#match-result-title", best.name);
    setText(
      "#match-result-description",
      `${best.area}의 ${best.description}`
    );

    $("#match-result").hidden = false;
    $("#match-result-button").dataset.roomId = best.id;
  });

  $("#match-result-button").addEventListener("click", (event) => {
    const room = roomById(event.currentTarget.dataset.roomId);
    if (!room) return;

    const purposeText =
      $("#match-purpose").selectedOptions[0].textContent.trim();
    const guestText =
      $("#match-guests").selectedOptions[0].textContent.trim();
    const priorityText =
      $("#match-priority").selectedOptions[0].textContent.trim();

    $("#inquiry-note").value =
      `${room.name} 유형 추천을 받았습니다. 목적: ${purposeText}, 인원: ${guestText}, 중요 조건: ${priorityText}. `;
    $("#inquiry").scrollIntoView({ behavior: "smooth" });
  });

  // ---------------------------------------------------------------
  // 이용 목적
  // ---------------------------------------------------------------
  $("#use-grid").innerHTML = S.uses
    .map(
      (item) => `
        <article class="use-card reveal">
          <span class="use-number">${item.number}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");

  // ---------------------------------------------------------------
  // 문의 폼
  // ---------------------------------------------------------------
  setText("#contact-phone", S.contact.displayPhone);

  const setMinimumDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    $("#check-in").min = `${year}-${month}-${day}`;
  };

  setMinimumDate();

  $("#inquiry-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const checkIn = $("#check-in").value;
    const stayLength = $("#stay-length").value;
    const guestCount = $("#guest-count").value;
    const parking = $("#parking").value;
    const note = $("#inquiry-note").value.trim() || "별도 조건 없음";

    if (!checkIn) {
      $("#check-in").focus();
      return;
    }

    const message = [
      "잠실 단기임대 문의드립니다.",
      `희망 입실일: ${checkIn}`,
      `이용 기간: ${stayLength}`,
      `이용 인원: ${guestCount}`,
      `주차: ${parking}`,
      `요청 조건: ${note}`,
    ].join("\n");

    window.location.href = buildSmsUrl(message);
  });

  // ---------------------------------------------------------------
  // FAQ
  // ---------------------------------------------------------------
  $("#faq-list").innerHTML = S.faq
    .map(
      (item) => `
        <details class="faq-item reveal">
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

  // ---------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------
  setText("#footer-brand", S.brand.name);
  setText("#footer-subtitle", S.brand.subtitle);
  setText("#footer-disclaimer", S.footer.disclaimer);
  setText("#footer-copyright", S.footer.copyright);

  // ---------------------------------------------------------------
  // 모바일 메뉴
  // ---------------------------------------------------------------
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

  // ---------------------------------------------------------------
  // 스크롤 등장 애니메이션
  // ---------------------------------------------------------------
  const revealItems = document.querySelectorAll(".reveal");

  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // ---------------------------------------------------------------
  // 이미지 오류 방지
  // ---------------------------------------------------------------
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener(
      "error",
      () => {
        if (!image.src.endsWith("/assets/images/hero.webp")) {
          image.src = "./assets/images/hero.webp";
        }
      },
      { once: true }
    );
  });
})();
