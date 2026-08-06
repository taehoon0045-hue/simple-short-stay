/**
 * 홈페이지 문구와 링크는 이 파일에서 수정합니다.
 * 후기 내용은 표시하지 않고 삼삼엠투 페이지로 연결합니다.
 */
window.SITE = {
  seo: {
    siteUrl: "https://taehoon0045-hue.github.io/simple-short-stay/"
  },

  brand: {
    name: "JAMSIL STAY COLLECTION",
    subtitle: "롯데월드타워 인근 오피스텔 단기임대"
  },

  contact: {
    phone: "01094670681",
    displayPhone: "010-9467-0681",
    smsMessage: "잠실 단기임대 문의드립니다. 희망 입실일 / 이용 기간 / 인원 / 필요한 조건을 남깁니다."
  },

  platform: {
    // 실제 잠실 숙소 삼삼엠투 링크가 생기면 이 주소를 교체하세요.
    roomUrl: "https://web.33m2.co.kr/guest/room/103148",
    note: "홈페이지는 잠실 숙소 안내와 문의용입니다. 후기·날짜·최종 가격·계약 조건은 삼삼엠투에서 확인합니다.",
    nonAffiliation: "본 사이트는 삼삼엠투 공식 사이트가 아닌 개별 단기임대 운영자의 안내 페이지입니다."
  },

  nav: [
    { label: "잠실 위치", id: "location" },
    { label: "숙소", id: "rooms" },
    { label: "이용 목적", id: "uses" },
    { label: "기본 시설", id: "facilities" },
    { label: "문의", id: "contact" }
  ],

  hero: {
    eyebrow: "JAMSIL · LOTTE WORLD TOWER AREA",
    title: "잠실에서 필요한 기간만, 편안하게",
    description: "출장, 이사 공백, 병원 일정, 여행과 한 달 살기를 위한 잠실 인근 오피스텔 단기임대입니다. 여러 숙소를 순차적으로 운영하며 실제 조건은 삼삼엠투에서 확인합니다.",
    image: "./images/hero.webp",
    imageAlt: "잠실 단기임대 오피스텔의 밝고 단정한 실내 콘셉트 이미지",
    caption: "공간 콘셉트 연출 이미지 · 실제 숙소 사진과 조건은 삼삼엠투에서 확인"
  },

  heroChips: ["잠실 인근", "롯데월드타워 생활권", "오피스텔 단기임대", "주·월 단위 이용", "전화·문자 문의"],

  trust: [
    { value: "잠실", label: "주요 운영 지역" },
    { value: "다실", label: "여러 오피스텔 순차 운영" },
    { value: "풀옵션", label: "생활형 숙소 중심" },
    { value: "삼삼엠투", label: "후기·계약 조건 확인" }
  ],

  location: {
    title: "롯데월드타워를 중심으로 누리는 잠실 생활",
    description: "쇼핑, 식사, 산책, 병원 일정과 업무 이동을 한 생활권에서 해결하기 좋은 지역입니다.",
    area: "서울 송파구 잠실·석촌호수·롯데월드타워 인근",
    note: "여러 오피스텔을 운영할 예정이므로 각 숙소의 정확한 건물과 거리는 다릅니다. 상세 위치는 삼삼엠투 숙소별 페이지에서 확인합니다.",
    maps: {
      naver: "https://map.naver.com/p/search/잠실%20롯데월드타워",
      kakao: "https://map.kakao.com/?q=잠실%20롯데월드타워"
    },
    benefits: [
      { title: "롯데월드타워·롯데월드몰", description: "쇼핑·식사·문화시설을 가까이 이용" },
      { title: "잠실역 2·8호선", description: "송파·강남권 업무 이동에 유리" },
      { title: "석촌호수", description: "산책과 휴식을 누리기 좋은 환경" },
      { title: "생활 편의", description: "마트·편의점·카페·병원·약국 이용이 편리" }
    ]
  },

  rooms: {
    title: "잠실 인근 숙소를 순차적으로 준비합니다",
    description: "준비가 끝난 숙소만 삼삼엠투 상세 링크를 활성화합니다. 위치·구조·가능 일정은 숙소마다 다를 수 있습니다.",
    items: [
      { name: "Jamsil Tower Stay A", area: "롯데월드타워·잠실역 생활권", description: "출장과 장기 체류를 위한 1~2인 오피스텔", status: "준비 중" },
      { name: "Jamsil Lake Stay B", area: "석촌호수·송리단길 생활권", description: "생활 편의와 산책 환경을 함께 고려한 숙소", status: "준비 중" },
      { name: "Jamsil Business Stay C", area: "송파·강남 업무 이동 생활권", description: "업무 이동과 재택근무를 고려한 오피스텔", status: "준비 중" }
    ]
  },

  uses: [
    { title: "출장·프로젝트", description: "호텔보다 생활하기 편한 주·월 단위 공간" },
    { title: "이사·인테리어 공백", description: "새집 입주 전 필요한 기간만 이용" },
    { title: "병원·보호자 일정", description: "송파·강남권 병원 일정에 맞춘 단기 체류" },
    { title: "여행·한 달 살기", description: "잠실 생활권을 누리는 실거주형 숙소" }
  ],

  facilities: [
    { title: "침대·침구", description: "숙소별 제공 구성 확인" },
    { title: "무선 인터넷", description: "업무와 생활을 위한 와이파이" },
    { title: "냉장고", description: "식품 보관을 위한 기본 가전" },
    { title: "세탁기", description: "장기 체류에 필요한 세탁 환경" },
    { title: "전자레인지", description: "간단한 조리가 가능한 주방 구성" },
    { title: "냉난방", description: "계절에 맞는 냉방·난방 환경" },
    { title: "주방·식기", description: "실제 제공 항목은 숙소별 확인" },
    { title: "업무 공간", description: "책상·의자 제공 여부 숙소별 확인" }
  ],

  messageGuide: ["희망 입실 날짜", "예상 이용 기간", "이용 인원", "주차 필요 여부", "반드시 필요한 시설이나 위치 조건"],

  footer: {
    locationNote: "정확한 건물, 실제 사진, 시설, 가격과 이용 가능 일정은 숙소별 삼삼엠투 상세 페이지의 최신 정보를 기준으로 확인하세요.",
    copyright: `© ${new Date().getFullYear()} JAMSIL STAY COLLECTION. All rights reserved.`
  }
};
