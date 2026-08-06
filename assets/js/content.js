/**
 * ================================================================
 * JAMSIL STAY 홈페이지 내용 설정
 * ================================================================
 *
 * 대부분의 문구와 숙소 정보는 이 파일만 수정하면 됩니다.
 *
 * 실제 잠실 삼삼엠투 숙소가 등록되면 다음 값을 교체하세요.
 *   platform.url
 *
 * 숙소별 상세 주소가 생기면 rooms 배열의 platformUrl도 교체할 수 있습니다.
 * 현재는 잘못된 다른 지역 숙소로 보내지 않기 위해 삼삼엠투 메인 주소를 사용합니다.
 * ================================================================
 */

window.SITE = {
  seo: {
    title: "JAMSIL STAY | 잠실역·롯데월드타워 인근 오피스텔 단기임대",
    description:
      "잠실역·롯데월드타워·석촌호수 생활권 오피스텔 단기임대 안내. 숙소를 비교하고 전화 또는 문자로 문의한 뒤 삼삼엠투에서 최종 조건을 확인하세요.",

    /*
     * 개인 도메인을 연결하면 이 주소만 실제 도메인으로 바꾸세요.
     * 예: "https://jamsilstay.kr/"
     */
    siteUrl: "https://taehoon0045-hue.github.io/simple-short-stay/"
  },

  brand: {
    name: "JAMSIL STAY",
    subtitle: "잠실역·롯데월드타워 인근 오피스텔 단기임대"
  },

  contact: {
    phone: "01094670681",
    displayPhone: "010-9467-0681"
  },

  platform: {
    /*
     * 실제 잠실 삼삼엠투 숙소 링크가 생기면 교체하세요.
     * 현재는 다른 지역 숙소 링크를 잘못 연결하지 않고 메인 주소로 둡니다.
     */
    url: "https://web.33m2.co.kr/",

    note:
      "실제 숙소 사진·후기·이용 가능 날짜·가격·계약 조건은 삼삼엠투의 최신 정보를 기준으로 확인합니다."
  },

  nav: [
    { label: "잠실 생활권", id: "area" },
    { label: "숙소", id: "rooms" },
    { label: "추천 찾기", id: "match" },
    { label: "문의", id: "inquiry" },
    { label: "FAQ", id: "faq" }
  ],

  hero: {
    eyebrow: "JAMSIL · LOTTE WORLD TOWER AREA",
    title: "잠실에서 필요한 기간만, 내 생활처럼",
    description:
      "잠실역·롯데월드타워·석촌호수 생활권에서 출장, 이사 공백, 병원 일정, 한 달 살기에 맞는 오피스텔 단기임대를 준비합니다.",
    image: "./assets/images/hero.webp",
    imageAlt: "잠실 단기임대 오피스텔의 밝고 단정한 실내 콘셉트 이미지",
    caption:
      "공간 콘셉트 연출 이미지 · 실제 숙소 사진은 삼삼엠투에서 확인",
    tags: [
      "잠실역 생활권",
      "롯데월드타워 인근",
      "주·월 단위 체류",
      "전화·문자 문의"
    ],
    stats: [
      { value: "잠실", label: "운영 중심 지역" },
      { value: "다실", label: "여러 오피스텔 순차 운영" },
      { value: "1~2인", label: "주요 이용 인원" },
      { value: "삼삼엠투", label: "후기·계약 조건 확인" }
    ]
  },

  area: {
    title: "잠실역을 중심으로 네 가지 생활권을 비교하세요",
    description:
      "모든 숙소를 한 장소처럼 뭉뚱그리지 않고, 체류 목적에 맞는 잠실 생활권으로 구분합니다.",
    maps: {
      naver: "https://map.naver.com/p/search/잠실%20롯데월드타워",
      kakao: "https://map.kakao.com/?q=잠실%20롯데월드타워"
    },
    items: [
      {
        id: "station",
        tab: "잠실역",
        label: "교통 중심",
        title: "잠실역·롯데월드타워 생활권",
        description:
          "송파·강남권 업무 이동과 쇼핑·식사를 한 지역에서 해결하려는 체류에 적합합니다.",
        points: [
          "지하철과 버스를 이용한 업무 이동",
          "롯데월드타워·롯데월드몰 생활권",
          "출장과 짧은 프로젝트 체류에 적합"
        ]
      },
      {
        id: "lake",
        tab: "석촌호수",
        label: "휴식 중심",
        title: "석촌호수 생활권",
        description:
          "장기 체류 중 산책과 휴식을 중요하게 생각하는 이용자에게 잘 맞는 지역입니다.",
        points: [
          "석촌호수 주변 산책 환경",
          "카페·식당을 이용하기 좋은 생활권",
          "한 달 살기와 이사 공백 체류에 적합"
        ]
      },
      {
        id: "songridan",
        tab: "송리단길",
        label: "생활 중심",
        title: "송리단길·석촌 생활권",
        description:
          "식사와 카페, 생활 편의를 가까이 누리며 잠실을 즐기려는 체류에 적합합니다.",
        points: [
          "식사·카페 선택지가 다양한 지역",
          "잠실 관광과 일상 생활을 함께 누림",
          "여행·한 달 살기 체류에 적합"
        ]
      },
      {
        id: "sports",
        tab: "종합운동장",
        label: "업무·행사 중심",
        title: "잠실종합운동장 생활권",
        description:
          "업무 일정이나 행사·공연·경기 일정에 맞춰 머무는 이용자에게 적합합니다.",
        points: [
          "업무·행사 일정 중심의 체류",
          "잠실권 주요 지역으로 이동",
          "단기 출장과 프로젝트 이용에 적합"
        ]
      }
    ]
  },

  filters: [
    { id: "all", label: "전체" },
    { id: "business", label: "출장·업무" },
    { id: "moving", label: "이사 공백" },
    { id: "medical", label: "병원 일정" },
    { id: "living", label: "한 달 살기" }
  ],

  roomsSection: {
    title: "목적에 맞는 잠실 오피스텔을 선택하세요",
    description:
      "숙소별 정확한 건물·가격·가능 일정은 등록 완료 후 삼삼엠투에서 확인합니다."
  },

  rooms: [
    {
      id: "tower-a",
      name: "Jamsil Tower Stay A",
      area: "잠실역·롯데월드타워 생활권",
      status: "운영 준비 중",
      description:
        "교통과 업무 이동을 우선하는 1~2인용 오피스텔 유형입니다.",
      image: "./assets/images/tower.webp",
      imageAlt: "잠실역 생활권 업무형 오피스텔 콘셉트 이미지",
      purposes: ["business", "medical"],
      priorities: ["transport", "workspace"],
      guests: [1, 2],
      features: [
        "잠실역 생활권",
        "노트북 업무를 고려한 공간",
        "1~2인 체류",
        "숙소별 실제 주차 여부 확인"
      ],
      platformUrl: ""
    },
    {
      id: "lake-b",
      name: "Jamsil Lake Stay B",
      area: "석촌호수·송리단길 생활권",
      status: "운영 준비 중",
      description:
        "생활 편의와 산책 환경을 함께 누리는 장기 체류형 오피스텔입니다.",
      image: "./assets/images/lake.webp",
      imageAlt: "석촌호수 생활권 장기 체류형 오피스텔 콘셉트 이미지",
      purposes: ["moving", "living"],
      priorities: ["quiet", "life"],
      guests: [1, 2],
      features: [
        "석촌호수 생활권",
        "주방과 생활 공간 중심",
        "이사 공백·한 달 살기",
        "숙소별 실제 시설 확인"
      ],
      platformUrl: ""
    },
    {
      id: "business-c",
      name: "Jamsil Business Stay C",
      area: "종합운동장·잠실 업무 생활권",
      status: "운영 준비 중",
      description:
        "출장, 프로젝트, 행사 일정에 맞춘 업무 중심 오피스텔입니다.",
      image: "./assets/images/business.webp",
      imageAlt: "잠실 업무 중심 오피스텔 콘셉트 이미지",
      purposes: ["business", "medical"],
      priorities: ["workspace", "transport"],
      guests: [1],
      features: [
        "업무 일정 중심",
        "1인 체류에 적합한 유형",
        "책상·와이파이 제공 여부 확인",
        "삼삼엠투에서 실제 조건 확인"
      ],
      platformUrl: ""
    },
    {
      id: "lake-d",
      name: "Jamsil Comfort Stay D",
      area: "잠실·석촌 생활권",
      status: "운영 준비 중",
      description:
        "병원 일정과 조용한 휴식을 고려한 생활형 오피스텔입니다.",
      image: "./assets/images/lobby.webp",
      imageAlt: "잠실 조용한 생활형 오피스텔 공용부 콘셉트 이미지",
      purposes: ["medical", "moving", "living"],
      priorities: ["quiet", "life"],
      guests: [1, 2],
      features: [
        "조용한 체류 유형",
        "병원·보호자 일정 고려",
        "생활 편의 중심",
        "정확한 위치는 계약 절차에서 확인"
      ],
      platformUrl: ""
    }
  ],

  uses: [
    {
      number: "01",
      title: "출장·프로젝트",
      description:
        "호텔보다 생활하기 편한 주·월 단위 공간이 필요한 경우"
    },
    {
      number: "02",
      title: "이사·인테리어 공백",
      description:
        "새집 입주 전 또는 공사 기간 동안 임시 거주가 필요한 경우"
    },
    {
      number: "03",
      title: "병원·보호자 일정",
      description:
        "송파·강남권 일정에 맞춰 생활 가능한 공간이 필요한 경우"
    },
    {
      number: "04",
      title: "한 달 살기·여행",
      description:
        "잠실 생활권을 실제 거주처럼 경험하고 싶은 경우"
    }
  ],

  faq: [
    {
      question: "홈페이지에서 바로 계약하나요?",
      answer:
        "아니요. 홈페이지에서는 지역과 숙소 유형을 비교하고 전화·문자로 문의합니다. 실제 숙소 사진, 후기, 이용 가능 날짜, 가격과 계약 조건은 삼삼엠투에서 확인합니다."
    },
    {
      question: "정확한 건물 주소를 왜 바로 공개하지 않나요?",
      answer:
        "여러 오피스텔을 순차적으로 운영할 예정이고 숙소마다 위치가 다르기 때문입니다. 등록이 완료된 숙소의 정확한 위치와 출입 정보는 삼삼엠투 상세 페이지와 계약 절차에서 확인합니다."
    },
    {
      question: "숙소 사진이 실제 사진인가요?",
      answer:
        "현재 홈페이지 이미지는 공간 방향을 보여주는 콘셉트 이미지입니다. 실제 구조, 전망, 가구와 시설은 삼삼엠투 숙소별 실사진을 기준으로 확인해야 합니다."
    },
    {
      question: "후기는 어디서 보나요?",
      answer:
        "후기 내용은 홈페이지에 복사하지 않습니다. 최신 후기는 삼삼엠투의 해당 숙소 페이지에서 확인합니다."
    },
    {
      question: "전화보다 문자가 좋은가요?",
      answer:
        "희망 입실일, 이용 기간, 인원, 주차 여부와 필요한 조건을 문자로 남기면 가능한 숙소를 확인하기 쉽습니다."
    }
  ],

  footer: {
    disclaimer:
      "본 사이트는 잠실 단기임대 운영자의 독립 안내 페이지이며 삼삼엠투 공식 사이트가 아닙니다. 실제 숙소 사진·위치·시설·가격·후기·계약 조건은 삼삼엠투의 최신 정보를 기준으로 확인하세요.",
    copyright: `© ${new Date().getFullYear()} JAMSIL STAY. All rights reserved.`
  }
};
