(() => {
  "use strict";
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const setText = (s,v) => { const e=$(s); if(e) e.textContent=v ?? ""; };
  const setHref = (s,v) => { const e=$(s); if(e) e.href=v || "#"; };

  const tel = `tel:${S.contact.phone}`;
  const sms = `sms:${S.contact.phone}?body=${encodeURIComponent(S.contact.smsMessage)}`;
  ["#heroPlatform","#platformButton","#mobilePlatform"].forEach(s=>setHref(s,S.platform.roomUrl));
  ["#heroCall","#phoneDisplay","#callButton","#mobileCall"].forEach(s=>setHref(s,tel));
  setHref("#smsButton",sms);

  setText("#brandName",S.brand.name); setText("#brandSubtitle",S.brand.subtitle);
  setText("#platformNote",S.platform.note);

  const nav = S.nav.map(x=>`<a href="#${x.id}">${x.label}</a>`).join("");
  $("#desktopNav").innerHTML = nav + `<a class="platform-nav" href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">삼삼엠투 ↗</a>`;
  $("#mobileNav").innerHTML = nav + `<a href="${S.platform.roomUrl}" target="_blank" rel="noreferrer noopener">삼삼엠투 숙소 페이지 ↗</a>`;
  $("#footerNav").innerHTML = S.nav.map(x=>`<li><a href="#${x.id}">${x.label}</a></li>`).join("");

  setText("#heroEyebrow",S.hero.eyebrow); setText("#heroTitle",S.hero.title);
  setText("#heroDescription",S.hero.description); setText("#heroCaption",S.hero.caption);
  $("#heroImage").src=S.hero.image; $("#heroImage").alt=S.hero.imageAlt;
  $("#heroChips").innerHTML=S.heroChips.map(x=>`<span class="chip">${x}</span>`).join("");
  $("#trustStrip").innerHTML=S.trust.map(x=>`<div class="trust-item"><strong>${x.value}</strong><span>${x.label}</span></div>`).join("");

  setText("#locationTitle",S.location.title); setText("#locationDescription",S.location.description);
  setText("#locationArea",S.location.area); setText("#locationNote",S.location.note);
  setHref("#naverMap",S.location.maps.naver); setHref("#kakaoMap",S.location.maps.kakao);
  $("#locationBenefits").innerHTML=S.location.benefits.map(x=>`<article class="benefit"><h3>${x.title}</h3><p>${x.description}</p></article>`).join("");

  setText("#roomsTitle",S.rooms.title); setText("#roomsDescription",S.rooms.description);
  $("#roomsGrid").innerHTML=S.rooms.items.map(x=>`<article class="room-card"><span class="status">${x.status}</span><h3>${x.name}</h3><p class="area">${x.area}</p><p>${x.description}</p></article>`).join("");
  $("#usesGrid").innerHTML=S.uses.map(x=>`<article class="mini-card"><h3>${x.title}</h3><p>${x.description}</p></article>`).join("");
  $("#facilitiesGrid").innerHTML=S.facilities.map(x=>`<article class="mini-card"><h3>${x.title}</h3><p>${x.description}</p></article>`).join("");

  setText("#phoneDisplay",S.contact.displayPhone);
  $("#messageGuide").innerHTML=S.messageGuide.map(x=>`<li>${x}</li>`).join("");

  setText("#footerBrand",S.brand.name); setText("#footerSubtitle",S.brand.subtitle);
  setText("#footerPlatform",S.platform.nonAffiliation); setText("#footerLocation",S.footer.locationNote);
  setText("#footerCopyright",S.footer.copyright);

  const schema=document.createElement("script"); schema.type="application/ld+json";
  schema.textContent=JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness",name:S.brand.name,url:S.seo.siteUrl,telephone:S.contact.displayPhone,areaServed:"서울특별시 송파구 잠실"});
  document.head.appendChild(schema);

  const btn=$("#menuButton"), mobile=$("#mobileNav");
  btn.addEventListener("click",()=>{const open=mobile.hasAttribute("hidden"); mobile.toggleAttribute("hidden"); btn.setAttribute("aria-expanded",String(open)); document.body.classList.toggle("menu-open",open);});
  mobile.addEventListener("click",e=>{if(!e.target.closest("a")) return; mobile.setAttribute("hidden",""); btn.setAttribute("aria-expanded","false"); document.body.classList.remove("menu-open");});
})();
