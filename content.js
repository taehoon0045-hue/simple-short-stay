/**
 * 홈페이지 내용은 이 파일만 수정하면 됩니다.
 * 도메인만 바꿔도 바로 실행되도록 모든 경로는 상대경로(./images/...)로 구성했습니다.
 * 사진을 교체할 때는 images 폴더에 같은 파일명으로 넣으면 코드 수정도 필요 없습니다.
 */
window.SITE = {
  seo: {
    title: "하루머물다 스테이 | 풀옵션 단기임대",
    description: "밝고 쾌적한 풀옵션 단기임대. 비대면 입실, 장기 체류 상담, 생활 편의시설 완비."
  },
  brandName: "하루머물다 스테이",
  brandTagline: "단기임대 · 한 달 살기 전문 숙소",
  contact: {
    phone: "010-0000-0000",
    kakaoUrl: "https://pf.kakao.com/_example",
    email: "stay@example.com",
    hours: "상담 가능 시간 09:00 ~ 21:00"
  },
  hero: {
    eyebrow: "단기임대 · 주 단위 / 월 단위 이용",
    title: "짐만 들고 오면 바로 시작되는 편안한 일상",
    description: "호텔보다 여유롭고, 집처럼 편안한 풀옵션 단기임대입니다. 밝은 공간, 깔끔한 침구, 편리한 생활권까지 머무는 동안 필요한 것을 세심하게 준비했습니다.",
    badges: ["풀옵션 즉시 입실", "비대면 셀프 체크인", "장기 체류 상담 가능"],
    image: "./images/hero.webp",
    imageAlt: "밝고 세련된 단기임대 숙소 전경",
    caption: "실제 숙소와 유사한 분위기 연출 이미지"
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
    { icon: "sparkles", title: "밝고 쾌적한 공간", description: "화이트 톤과 자연광 중심의 편안한 인테리어" },
    { icon: "bed-double", title: "호텔식 침구", description: "깔끔하게 준비된 침구와 편안한 수면 환경" },
    { icon: "key-round", title: "비대면 입실", description: "도어락 안내로 원하는 시간에 간편하게 입실" },
    { icon: "map-pin", title: "편리한 생활권", description: "교통과 생활 편의시설을 가까이 이용" }
  ],
  about: {
    title: "잠깐 머물러도 생활은 편안하게",
    description: "출장, 이사 공백, 병원 진료, 시험 준비처럼 임시 거처가 필요한 순간을 위해 실제 생활에 필요한 구성으로 준비했습니다.",
    image: "./images/bedroom.webp",
    imageAlt: "채광이 좋은 깔끔한 침실",
    note: "1~2인 이용을 권장합니다. 정확한 이용 가능 일정과 요금은 문의 시 안내드립니다.",
    useCases: [
      { title: "단기 출장", description: "호텔보다 넓고 편안한 업무·휴식 공간이 필요할 때" },
      { title: "이사 공백", description: "입주일까지 불편 없이 머물 임시 거처가 필요할 때" },
      { title: "병원 진료", description: "통원과 회복 기간 동안 조용한 생활 공간이 필요할 때" },
      { title: "시험·연수", description: "집중할 수 있는 업무 책상과 안정적인 환경이 필요할 때" }
    ]
  },
  gallery: {
    title: "머물고 싶은 공간을 미리 확인하세요",
    description: "대표 공간부터 침실, 주방, 욕실, 업무 공간, 건물 입구까지 빈 사진 없이 모두 준비했습니다.",
    main: { src: "./images/hero.webp", alt: "숙소 전체 전경" },
    items: [
      { src: "./images/bedroom.webp", alt: "깔끔하게 정돈된 침실" },
      { src: "./images/kitchen.webp", alt: "주방과 다이닝 공간" },
      { src: "./images/bathroom.webp", alt: "청결한 욕실과 세면 공간" },
      { src: "./images/workspace.webp", alt: "업무와 휴식을 위한 공간" },
      { src: "./images/entrance.webp", alt: "밝고 안전한 건물 입구" },
      { src: "./images/hero.webp", alt: "채광이 좋은 숙소 전경" }
    ]
  },
  amenitiesTitle: "생활에 필요한 것을 한 번에",
  amenitiesDescription: "짐을 줄이고 바로 생활할 수 있도록 기본 가구와 가전을 준비했습니다.",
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
  rulesTitle: "이용 안내",
  rulesDescription: "예약 전 아래 기본 조건을 확인해 주세요. 실제 운영 조건에 맞게 이 파일에서 수정할 수 있습니다.",
  rules: [
    { label: "입실 시간", value: "오후 3시 이후" },
    { label: "퇴실 시간", value: "오전 11시 이전" },
    { label: "최소 이용", value: "7일 이상" },
    { label: "금연", value: "실내 전 구역 금연" },
    { label: "반려동물", value: "사전 문의" },
    { label: "주차", value: "사전 문의" },
    { label: "소음", value: "밤 10시 이후 정숙" }
  ],
  location: {
    summary: "정확한 동·호수는 예약 확정 후 안내드립니다.",
    address: "서울특별시 ○○구 ○○로 00",
    note: "예약 확정 후 상세 출입 방법과 위치를 안내드립니다.",
    transport: ["지하철 ○○역 도보 5분", "버스 정류장 도보 2분", "주요 생활권 접근 편리"],
    nearby: ["편의점 도보 1분", "마트 도보 8분", "카페·식당 도보 3분", "병원·약국 도보 6분"],
    mapLinks: {
      naver: "https://map.naver.com/p/search/서울%20단기임대",
      kakao: "https://map.kakao.com/?q=서울%20단기임대"
    }
  },
  faqDescription: "예약 전 자주 확인하는 내용을 정리했습니다.",
  faq: [
    { question: "보증금이 있나요?", answer: "이용 기간에 따라 보증금이 있을 수 있으며, 퇴실 확인 후 반환됩니다." },
    { question: "관리비와 공과금은 포함되나요?", answer: "단기 이용은 포함되는 경우가 많으며, 장기 이용은 별도 정산될 수 있습니다." },
    { question: "계약은 어떻게 진행되나요?", answer: "전화 또는 카카오톡 상담 후 전자문서 방식으로 간단하게 진행할 수 있습니다." },
    { question: "기간 연장이 가능한가요?", answer: "다음 예약이 없으면 연장 가능합니다. 퇴실 3일 전까지 문의해 주세요." },
    { question: "입실은 어떻게 하나요?", answer: "입실 전날 도어락 번호와 이용 안내를 문자로 보내드립니다." }
  ],
  contactDescription: "이용 날짜와 인원, 희망 기간을 알려주시면 가능한 일정과 요금을 빠르게 안내드립니다.",
  footer: {
    notice: "홈페이지의 일부 이미지는 공간 분위기 전달을 위한 연출 이미지입니다. 실제 숙소 사진으로 교체하면 더욱 정확합니다.",
    copyright: `© ${new Date().getFullYear()} 하루머물다 스테이. All rights reserved.`
  }
};
