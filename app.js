(() => {
  "use strict";
  const S = window.SITE;
  const $ = (q) => document.querySelector(q);
  const setText = (q, v) => { const el = $(q); if (el) el.textContent = v ?? ""; };
  const phoneHref = `tel:${S.contact.phone.replace(/[^0-9+]/g, "")}`;
  const smsHref = `sms:${S.contact.phone.replace(/[^0-9+]/g, "")}`;

  document.title = S.seo.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", S.seo.description);

  setText("#brand-name", S.brandName); setText("#brand-tagline", S.brandTagline);
  setText("#hero-eyebrow", S.hero.eyebrow); setText("#hero-title", S.hero.title); setText("#hero-description", S.hero.description); setText("#contact-hours", S.contact.hours); setText("#hero-caption", S.hero.caption);
  $("#hero-image").src = S.hero.image; $("#hero-image").alt = S.hero.imageAlt;
  ["#hero-phone", "#mobile-phone"].forEach(q => $(q).href = phoneHref);
  ["#hero-kakao", "#mobile-kakao"].forEach(q => $(q).href = S.contact.kakaoUrl);

  $("#hero-badges").innerHTML = S.hero.badges.map(x => `<li><i data-lucide="check"></i>${x}</li>`).join("");
  const nav = S.navItems.map(x => `<a href="#${x.id}">${x.label}</a>`).join("");
  $("#desktop-nav").innerHTML = nav + `<a class="nav-phone" href="${phoneHref}"><i data-lucide="phone"></i>전화 문의</a>`;
  $("#mobile-nav").innerHTML = nav;
  $("#footer-nav").innerHTML = S.navItems.map(x => `<li><a href="#${x.id}">${x.label}</a></li>`).join("");

  $("#highlights").innerHTML = S.highlights.map(x => `<li><i data-lucide="${x.icon}"></i><h3>${x.title}</h3><p>${x.description}</p></li>`).join("");
  setText("#about-title", S.about.title); setText("#about-description", S.about.description); setText("#about-note", S.about.note);
  $("#about-image").src = S.about.image; $("#about-image").alt = S.about.imageAlt;
  $("#use-cases").innerHTML = S.about.useCases.map(x => `<li><h3>${x.title}</h3><p>${x.description}</p></li>`).join("");

  setText("#gallery-title", S.gallery.title); setText("#gallery-description", S.gallery.description);
  $("#gallery-main").src = S.gallery.main.src; $("#gallery-main").alt = S.gallery.main.alt;
  $("#gallery-list").innerHTML = S.gallery.items.map((x,i) => `<li><button type="button" data-lightbox-index="${i}"><img src="${x.src}" alt="${x.alt}" loading="lazy" width="1448" height="1086"></button></li>`).join("");

  setText("#amenities-title", S.amenitiesTitle); setText("#amenities-description", S.amenitiesDescription);
  $("#amenities-list").innerHTML = S.amenities.map(x => `<li><span class="icon-box"><i data-lucide="${x.icon}"></i></span><strong>${x.label}</strong></li>`).join("");
  setText("#rules-title", S.rulesTitle); setText("#rules-description", S.rulesDescription);
  $("#rules-list").innerHTML = S.rules.map(x => `<div><dt>${x.label}</dt><dd>${x.value}</dd></div>`).join("");

  setText("#location-summary", S.location.summary); setText("#location-address", S.location.address); setText("#location-note", S.location.note);
  $("#naver-map").href = S.location.mapLinks.naver; $("#kakao-map").href = S.location.mapLinks.kakao;
  $("#transport-list").innerHTML = S.location.transport.map(x => `<li>${x}</li>`).join("");
  $("#nearby-list").innerHTML = S.location.nearby.map(x => `<li>${x}</li>`).join("");

  setText("#faq-description", S.faqDescription);
  $("#faq-list").innerHTML = S.faq.map(x => `<details class="faq-item"><summary><span class="faq-question"><span>${x.question}</span><span class="faq-plus">+</span></span></summary><p>${x.answer}</p></details>`).join("");
  setText("#contact-description", S.contactDescription);
  const contacts = [
    {label:"전화 문의",sub:S.contact.phone,href:phoneHref,icon:"phone"},
    {label:"문자 문의",sub:"24시간 접수",href:smsHref,icon:"message-square"},
    {label:"카카오톡 문의",sub:"빠른 상담",href:S.contact.kakaoUrl,icon:"message-circle",external:true},
    {label:"이메일 문의",sub:S.contact.email,href:`mailto:${S.contact.email}`,icon:"mail"}
  ];
  $("#contact-list").innerHTML = contacts.map(x => `<li><a href="${x.href}" ${x.external?'target="_blank" rel="noreferrer noopener"':''}><span class="contact-icon"><i data-lucide="${x.icon}"></i></span><span><strong>${x.label}</strong><span class="contact-sub">${x.sub}</span></span></a></li>`).join("");

  setText("#footer-brand", S.brandName); setText("#footer-tagline", S.brandTagline); setText("#footer-phone", S.contact.phone); setText("#footer-email", S.contact.email); setText("#footer-notice", S.footer.notice); setText("#footer-copyright", S.footer.copyright);
  $("#footer-phone").href = phoneHref; $("#footer-email").href = `mailto:${S.contact.email}`;

  const menuButton=$("#menu-button"), mobileNav=$("#mobile-nav");
  menuButton.addEventListener("click",()=>{const open=mobileNav.hasAttribute("hidden");mobileNav.toggleAttribute("hidden");menuButton.setAttribute("aria-expanded",String(open));menuButton.innerHTML=`<i data-lucide="${open?"x":"menu"}"></i>`;document.body.classList.toggle("menu-open",open);window.lucide?.createIcons();});
  mobileNav.addEventListener("click",e=>{if(!e.target.closest("a"))return;mobileNav.setAttribute("hidden","");menuButton.setAttribute("aria-expanded","false");menuButton.innerHTML='<i data-lucide="menu"></i>';document.body.classList.remove("menu-open");window.lucide?.createIcons();});

  const lightbox=$("#photo-lightbox"), lightboxImg=$("#lightbox-image"), lightboxCaption=$("#lightbox-caption");
  function openLightbox(item){lightboxImg.src=item.src;lightboxImg.alt=item.alt;lightboxCaption.textContent=item.alt;lightbox.showModal();}
  $("#gallery-main-button").addEventListener("click",()=>openLightbox(S.gallery.main));
  $("#gallery-list").addEventListener("click",e=>{const btn=e.target.closest("button[data-lightbox-index]");if(!btn)return;openLightbox(S.gallery.items[Number(btn.dataset.lightboxIndex)]);});
  $("#lightbox-close").addEventListener("click",()=>lightbox.close());
  lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close();});

  document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{img.src="./images/hero.webp";},{once:true}));
  window.lucide?.createIcons({"stroke-width":1.8});
})();
