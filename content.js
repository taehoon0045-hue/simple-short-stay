/**
 * ============================================================
 * 홈페이지 전체 내용 설정 파일
 * ============================================================
 *
 * 이 파일만 수정하면 숙소명, 링크, 평점, 사진, 문구가 바뀝니다.
 *
 * 가장 먼저 바꿀 곳
 * 1. seo.siteUrl
 * 2. platform.roomUrl
 * 3. collection 배열의 실제 잠실 숙소 링크
 *
 * 사진은 images 폴더에 WebP로 넣고 경로만 바꾸세요.
 * 예: "./images/jamsil-room-a.webp"
 *
 * 현재 등록된 삼삼엠투 링크:
 * https://web.33m2.co.kr/guest/room/103148
 * ============================================================
 */

window.SITE = {
  seo: {
    title: "JAMSIL STAY COLLECTION | 잠실 롯데월드타워 인근 단기임대",
    description:
      "잠실 롯데월드타워 인근 오피스텔 단기임대 컬렉션. 숙소 소개를 확인하고 삼삼엠투에서 일정·가격·계약 조건을 확인하세요.",

    /*
     * 개인 도메인 연결 후 이 한 줄만 교체하세요.
     * 예: "https://jamsilstay.kr/"
     */
    siteUrl: "https://taehoon0045-hue.github.io/simple-short-stay/"
  },

  brand: {
    name: "JAMSIL STAY COLLECTION",
    tagline: "롯데월드타워 인근 단기임대 포트폴리오"
  },

  platform: {
    /*
     * 제공하신 삼삼엠투 숙소 링크입니다.
     * 실제 잠실 숙소가 추가되면 collection 배열에도 각 링크를 넣으세요.
     */
    roomUrl: "https://web.33m2.co.kr/guest/room/103148",

    note:
      "이 사이트는 숙소를 비교·소개하는 독립 안내 페이지입니다. 실제 일정·가격·계약·환불 조건은 삼삼엠투 상세 페이지에서 확인합니다.",

    nonAffiliation:
      "본 사이트는 삼삼엠투 공식 사이트가 아니며, 개별 임대 운영자의 숙소 안내 페이지입니다."
  },

  nav: [
    { label: "현재 숙소", id: "featured" },
    { label: "운영 신뢰", id: "proof" },
    { label: "숙소 컬렉션", id: "collection" },
    { label: "잠실 위치", id: "location" },
    { label: "공간", id: "gallery" }
  ],

  hero: {
    eyebrow: "JAMSIL · LOTTE WORLD TOWER AREA",
    title: "잠실에서 머무는 가장 단정한 방법",
    description:
      "출장, 실습, 통근, 이사 공백, 한 달 살기에 맞춘 오피스텔 단기임대입니다. 여러 숙소를 비교한 뒤 삼삼엠투에서 실제 일정과 조건을 확인하세요.",
    image: "./images/hero.webp",
    imageAlt: "잠실 단기임대 오피스텔의 밝고 단정한 실내",
    caption: "공간 콘셉트 연출 이미지 · 실제 숙소 사진은 삼삼엠투 상세 페이지에서 확인"
  },

  /*
   * 제공하신 삼삼엠투 화면에 표시된 수치입니다.
   * 숫자가 바뀌면 이곳만 수정하세요.
   */
  trust: [
    { value: "4.9", label: "임대인 평점", icon: "star" },
    { value: "159", label: "받은 후기", icon: "message-square-text" },
    { value: "2년", label: "임대 경력", icon: "calendar-check" },
    { value: "완료", label: "본인 인증", icon: "badge-check" }
  ],

  featured: {
    title: "현재 공개된 숙소",
    description:
      "제공하신 삼삼엠투 숙소를 대표 카드로 연결했습니다. 아래 정보는 비교용 요약이며 최신 조건은 플랫폼에서 확인합니다.",
    status: "삼삼엠투 공개 중",
    name: "통근 · 순천향 실습 · 출장 특가",
    summary:
      "통근과 실습, 단기 출장 수요를 고려한 숙소입니다. 실제 위치·가능 날짜·계약 조건은 삼삼엠투 상세 페이지에서 확인하세요.",
    rating: "4.9",
    image: "./images/bedroom.webp",
    imageAlt: "정돈된 침구와 밝은 침실 공간",
    tags: ["통근", "실습", "출장", "단기 체류"],
    facts: [
      { label: "숙소 후기", value: "7개" },
      { label: "임대인 평점", value: "4.9" },
      { label: "받은 후기", value: "159개" },
      { label: "임대 경력", value: "2년" }
    ]
  },

  proof: [
    {
      icon: "shield-check",
      title: "본인 인증 완료",
      description: "삼삼엠투 화면에서 임대인 본인 인증 완료 표시"
    },
    {
      icon: "award",
      title: "우수 임대인",
      description: "제공된 화면에 우수 임대인 배지 표시"
    },
    {
      icon: "star",
      title: "4.9점",
      description: "임대인 평점과 숙소 후기 평점 모두 4.9로 표시"
    }
  ],

  reviewTags: [
    { label: "깨끗한 내부", count: 6 },
    { label: "대중교통 이용 편리", count: 4 },
    { label: "멋진 인테리어", count: 4 },
    { label: "좋은 가성비", count: 3 },
    { label: "주변 편의시설 다양", count: 3 },
    { label: "멋진 동네 분위기", count: 3 }
  ],

  reviewCaution:
    "제공된 후기 화면에는 오래된 건물 특성, 여름철 환경, 에어컨 소음 관련 의견도 보입니다. 예약 전 삼삼엠투의 전체 후기와 실제 숙소 설명을 함께 확인하는 편이 안전합니다.",

  collection: {
    title: "잠실 오피스텔 컬렉션",
    description:
      "롯데월드타워·석촌호수 생활권의 여러 오피스텔을 순차적으로 운영할 계획입니다. 준비가 끝난 숙소만 삼삼엠투 링크를 활성화합니다.",

    rooms: [
      {
        name: "현재 공개 숙소",
        location: "삼삼엠투 상세 페이지에서 위치 확인",
        summary: "통근·실습·출장 목적의 현재 운영 숙소",
        status: "운영 중",
        image: "./images/bedroom.webp",
        imageAlt: "현재 공개 숙소의 침실 콘셉트 이미지",
        tags: ["출장", "실습", "통근"],
        url: "https://web.33m2.co.kr/guest/room/103148"
      },
      {
        name: "Jamsil Tower Stay A",
        location: "롯데월드타워·잠실역 생활권",
        summary: "1~2인 장기 체류와 업무 이동을 위한 오피스텔",
        status: "준비 중",
        image: "./images/workspace.webp",
        imageAlt: "잠실 업무형 오피스텔 콘셉트 이미지",
        tags: ["잠실역", "업무 공간", "1~2인"],
        url: ""
      },
      {
        name: "Jamsil Lake Stay B",
        location: "석촌호수·송리단길 생활권",
        summary: "산책과 생활 편의를 함께 누리는 단기 체류 공간",
        status: "준비 중",
        image: "./images/kitchen.webp",
        imageAlt: "잠실 생활형 오피스텔 콘셉트 이미지",
        tags: ["석촌호수", "주방", "장기 체류"],
        url: ""
      }
    ]
  },

  location: {
    title: "롯데월드타워를 중심으로 누리는 잠실 생활",
    description:
      "업무 이동, 쇼핑, 식사, 산책, 생활 편의를 한 지역에서 해결하기 좋은 단기 체류 거점입니다.",
    area: "서울 송파구 잠실·석촌호수 인근",
    note:
      "각 오피스텔의 정확한 건물과 출입 정보는 숙소별 삼삼엠투 상세 페이지에서 확인합니다.",
    maps: {
      naver: "https://map.naver.com/p/search/잠실%20롯데월드타워",
      kakao: "https://map.kakao.com/?q=잠실%20롯데월드타워"
    },
    benefits: [
      {
        icon: "train-front",
        title: "잠실역 2·8호선",
        description: "강남·송파권 업무 이동에 유리한 교통 생활권"
      },
      {
        icon: "landmark",
        title: "롯데월드타워",
        description: "쇼핑·식사·문화시설을 가까이 이용"
      },
      {
        icon: "trees",
        title: "석촌호수",
        description: "장기 체류 중 산책과 휴식을 누리기 좋은 환경"
      },
      {
        icon: "store",
        title: "생활 편의",
        description: "마트·편의점·카페·병원·약국 이용이 편리"
      }
    ]
  },

  gallery: {
    disclaimer:
      "현재 갤러리는 공간 분위기를 보여주기 위한 연출 이미지입니다. 실제 숙소의 구조·전망·가구·시설은 삼삼엠투 상세 페이지의 실사진을 기준으로 확인하세요.",
    items: [
      {
        src: "./images/hero.webp",
        alt: "밝고 단정한 오피스텔 전체 공간",
        label: "Living"
      },
      {
        src: "./images/bedroom.webp",
        alt: "호텔식 침구를 갖춘 침실",
        label: "Bedroom"
      },
      {
        src: "./images/kitchen.webp",
        alt: "주방과 다이닝 공간",
        label: "Kitchen"
      },
      {
        src: "./images/bathroom.webp",
        alt: "청결한 욕실과 세면 공간",
        label: "Bathroom"
      },
      {
        src: "./images/workspace.webp",
        alt: "노트북 작업이 가능한 업무 공간",
        label: "Workspace"
      },
      {
        src: "./images/entrance.webp",
        alt: "깔끔하고 안전한 공용부",
        label: "Entrance"
      }
    ]
  },

  process: [
    {
      number: "01",
      title: "홈페이지에서 비교",
      description: "입지·공간·운영 상태를 먼저 확인합니다."
    },
    {
      number: "02",
      title: "삼삼엠투로 이동",
      description: "관심 숙소의 상세 페이지를 엽니다."
    },
    {
      number: "03",
      title: "최신 조건 확인",
      description: "가능 날짜·가격·관리비·환불 조건을 확인합니다."
    },
    {
      number: "04",
      title: "플랫폼에서 진행",
      description: "문의와 계약 절차는 삼삼엠투 안내에 따라 진행합니다."
    }
  ],

  host: {
    name: "임대인 아늑한",
    intro:
      "내 집처럼 아늑하고 편안한 쉼을 제공한다는 방향으로 운영하고 있습니다. 운영 신뢰 정보와 전체 후기는 삼삼엠투 임대인 화면에서 확인하세요.",
    avatar: "아",
    facts: [
      { label: "임대인 평점", value: "4.9점" },
      { label: "받은 후기", value: "159개" },
      { label: "임대 경력", value: "2년" }
    ]
  },

  cta: {
    title: "실제 일정과 가격은 삼삼엠투에서 확인하세요",
    description:
      "이 홈페이지는 비교를 돕는 소개 페이지입니다. 최종 사진·가격·계약·환불 조건은 삼삼엠투의 최신 정보를 기준으로 합니다."
  },

  footer: {
    dataNote:
      "평점·후기·임대 경력 정보는 사용자가 제공한 삼삼엠투 화면을 기준으로 작성했습니다. 플랫폼 정보 변경 시 content.js에서 수정해야 합니다.",
    copyright: `© ${new Date().getFullYear()} JAMSIL STAY COLLECTION. All rights reserved.`
  }
};
