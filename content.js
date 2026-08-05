/**
 * 이 파일만 수정하면 홈페이지의 대부분 내용이 바뀝니다.
 * 따옴표 안의 글자와 이미지 경로만 바꾸면 됩니다.
 */
window.SITE = {
  brandName: "하루머물다 스테이",
  brandTagline: "단기임대 · 한 달 살기 전문 숙소",

  contact: {
    phone: "010-0000-0000",
    kakaoUrl: "https://pf.kakao.com/_example",
    email: "stay@example.com",
    hours: "상담 가능 시간 09:00 ~ 21:00 (연중무휴)"
  },

  hero: {
    eyebrow: "단기임대 · 주 단위 / 월 단위 이용",
    title: "한 달도 편안하게, 내 집처럼 머무는 공간",
    description: "짐만 들고 오시면 됩니다. 생활에 필요한 가구와 가전이 모두 준비된 풀옵션 단기임대 숙소로, 하루부터 한 달 이상 장기 체류까지 편하게 이용하실 수 있습니다.",
    badges: ["풀옵션 즉시 입실", "비대면 셀프 체크인", "장기 체류 할인 상담"],
    image: "./images/hero.svg",
    imageAlt: "채광이 좋은 단기임대 숙소 대표 사진"
  },

  navItems: [
    { label: "홈", id: "home" },
    { label: "숙소 소개", id: "about" },
    { label: "공간", id: "gallery" },
    { label: "이용 안내", id: "rules" },
    { label: "위치", id: "location" },
    { label: "문의", id: "contact" }
  ],

  highlights: [
    { icon: "package", title: "풀옵션", description: "침구, 가전, 주방용품까지 생활에 필요한 것이 모두 준비되어 있습니다." },
    { icon: "map-pin", title: "생활권 편리", description: "도보 거리에 편의점, 마트, 카페, 병원이 있어 생활이 편리합니다." },
    { icon: "key-round", title: "비대면 입실", description: "도착 전에 안내드리는 도어락 번호로 원하는 시간에 셀프 입실합니다." },
    { icon: "calendar-check", title: "장기 체류 가능", description: "1주, 1개월, 그 이상까지 기간에 따라 유연하게 이용하실 수 있습니다." }
  ],

  about: {
    title: "숙소 소개",
    description: "1~2인 이용을 권장하는 아늑한 단기임대 공간입니다. 짧은 기간이라도 생활이 불편하지 않도록 실제 거주에 필요한 구성으로 준비했습니다.",
    image: "./images/room1.svg",
    imageAlt: "정돈된 침구가 놓인 침실 사진",
    useCases: [
      { title: "단기 출장", description: "회사 근처에서 호텔보다 여유롭게 머물고 싶을 때" },
      { title: "이사 공백", description: "입주일까지 기간이 남아 임시 거처가 필요할 때" },
      { title: "병원 진료", description: "치료·통원 기간 동안 조용히 회복이 필요할 때" },
      { title: "시험 준비", description: "집중이 필요한 시험, 연수, 교육 기간 동안" }
    ]
  },

  gallery: {
    main: { src: "./images/room2.svg", alt: "거실 겸 생활 공간 전경 사진" },
    items: [
      { src: "./images/room1.svg", alt: "1~2인용 침대가 있는 침실 사진" },
      { src: "./images/kitchen.svg", alt: "조리도구가 준비된 주방 사진" },
      { src: "./images/bath.svg", alt: "청결하게 관리된 욕실 사진" },
      { src: "./images/desk.svg", alt: "노트북 작업이 가능한 업무 공간 사진" },
      { src: "./images/laundry.svg", alt: "세탁기가 있는 세탁 공간 사진" },
      { src: "./images/view.svg", alt: "숙소 건물 외부 사진" }
    ]
  },

  amenities: [
    { icon: "bed-double", label: "침대 · 침구" },
    { icon: "wifi", label: "무선 와이파이" },
    { icon: "refrigerator", label: "냉장고" },
    { icon: "washing-machine", label: "세탁기" },
    { icon: "microwave", label: "전자레인지" },
    { icon: "air-vent", label: "에어컨 · 난방" },
    { icon: "cooking-pot", label: "주방용품 · 식기" },
    { icon: "laptop", label: "업무용 책상" }
  ],

  rules: [
    { label: "입실 시간", value: "오후 3시 이후 (조율 가능)" },
    { label: "퇴실 시간", value: "오전 11시 이전" },
    { label: "최소 이용 기간", value: "7일 이상 (성수기 변동 가능)" },
    { label: "금연", value: "실내 전 구역 금연입니다" },
    { label: "반려동물", value: "동반 불가 (문의 시 상담)" },
    { label: "주차", value: "건물 주차 1대 가능 (사전 문의)" },
    { label: "소음", value: "밤 10시 이후 정숙을 부탁드립니다" }
  ],

  location: {
    address: "서울특별시 ○○구 ○○로 00, 000호",
    note: "예약 확정 후 상세 동·호수와 출입 방법을 안내드립니다.",
    transport: [
      "지하철 ○○역 0번 출구 도보 5분",
      "버스 정류장 도보 2분 (00, 000번)",
      "공항버스 정류장 차량 15분"
    ],
    nearby: [
      "편의점 도보 1분",
      "대형마트 도보 8분",
      "카페·식당 밀집 도보 3분",
      "병원·약국 도보 6분"
    ],
    mapLinks: {
      naver: "https://map.naver.com/p/search/서울%20단기임대",
      kakao: "https://map.kakao.com/?q=서울%20단기임대"
    }
  },

  faq: [
    { question: "보증금이 있나요?", answer: "이용 기간에 따라 소액의 보증금을 받고 있으며, 퇴실 후 시설 확인이 끝나면 전액 반환됩니다. 정확한 금액은 문의 시 안내드립니다." },
    { question: "관리비는 어떻게 되나요?", answer: "관리비는 이용 요금에 포함되어 있어 따로 청구되지 않습니다." },
    { question: "공과금(전기·수도·가스)은 별도인가요?", answer: "1개월 이내 단기 이용은 공과금이 포함됩니다. 장기 이용은 사용량 기준으로 정산될 수 있어 사전에 안내드립니다." },
    { question: "계약은 어떤 방식으로 진행되나요?", answer: "전화 또는 카카오톡 상담 후 간단한 이용 확인서를 전자문서로 주고받는 방식입니다. 방문 없이 진행 가능합니다." },
    { question: "이용 기간 연장이 가능한가요?", answer: "다음 예약이 없으면 연장 가능합니다. 퇴실 3일 전까지 말씀해 주시면 우선 배정해 드립니다." },
    { question: "입실 절차가 어떻게 되나요?", answer: "입실 전날 도어락 번호와 상세 안내를 문자로 보내드립니다. 도착 후 바로 셀프 입실하시면 됩니다." }
  ],

  footer: {
    notice: "본 페이지의 사진과 안내 내용은 실제 숙소 상황에 따라 달라질 수 있습니다.",
    copyright: `© ${new Date().getFullYear()} 하루머물다 스테이. All rights reserved.`
  }
};
