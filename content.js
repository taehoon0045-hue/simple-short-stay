/**
 * ============================================================
 * 홈페이지 내용 설정 파일
 * ============================================================
 *
 * 이 파일만 수정하면 숙소명, 가격, 후기, 주소, 링크가 바뀝니다.
 *
 * 중요:
 * 현재 연결된 삼삼엠투 숙소는 천안 봉명동 숙소입니다.
 * 잠실 숙소는 실제 등록이 끝난 뒤 jamsilRooms에 링크를 추가하세요.
 * ============================================================
 */

window.SITE = {
  seo: {
    title: "아늑한 STAY COLLECTION | 천안 단기임대 및 잠실 준비 숙소",
    description:
      "천안 봉명동 단기임대 숙소의 가격, 구조, 편의시설, 주차, 후기, 환불 규정을 확인하고 삼삼엠투에서 계약을 진행하세요.",

    /*
     * 개인 도메인을 연결한 뒤 실제 주소로 교체하세요.
     * 예: "https://cozystay.kr/"
     */
    siteUrl: "https://taehoon0045-hue.github.io/simple-short-stay/"
  },

  brand: {
    name: "아늑한 STAY COLLECTION",
    subtitle: "현재 천안 운영 · 잠실 롯데월드타워 인근 준비"
  },

  platform: {
    roomUrl: "https://web.33m2.co.kr/guest/room/103148",
    note:
      "홈페이지에서 숙소 정보를 먼저 확인하고, 실제 일정·가격·계약·결제는 삼삼엠투에서 진행합니다.",
    nonAffiliation:
      "본 사이트는 삼삼엠투 공식 사이트가 아닌 개별 임대 운영자의 숙소 안내 페이지입니다."
  },

  nav: [
    { label: "숙소 정보", id: "details" },
    { label: "시설·주차", id: "facilities" },
    { label: "위치", id: "location" },
    { label: "후기·임대인", id: "reviews" },
    { label: "환불 규정", id: "refund" },
    { label: "잠실 준비", id: "jamsil" }
  ],

  hero: {
    eyebrow: "CHEONAN CURRENT · JAMSIL COMING",
    title: "단기 체류에 필요한 정보를, 계약 전에 충분히",
    description:
      "현재 운영 중인 천안 봉명동 숙소의 가격·구조·편의시설·주차·후기·환불 규정을 홈페이지에서 먼저 확인하세요. 잠실 롯데월드타워 인근 오피스텔은 별도로 준비 중입니다.",
    image: "./images/hero.webp",
    imageAlt: "밝고 단정한 단기임대 숙소 콘셉트 연출 이미지",
    caption:
      "공간 콘셉트 연출 이미지 · 실제 숙소 사진 18장은 삼삼엠투 상세 페이지에서 확인"
  },

  heroChips: [
    "최소 1주",
    "주 178,000원",
    "30㎡",
    "무료 주차",
    "평점 4.9"
  ],

  trust: [
    { value: "4.9", label: "숙소 후기 평점" },
    { value: "159", label: "임대인 받은 후기" },
    { value: "2년", label: "임대 경력" },
    { value: "완료", label: "본인 인증" }
  ],

  listing: {
    title: "통근 · 순천향 실습 · 출장 특가",
    address: "충청남도 천안시 동남구 쌍용대로 98 · 4층",
    minimumStay: "1주",
    weeklyTotal: "178,000원",
    priceBreakdown: [
      { label: "임대료", value: "139,000원" },
      { label: "관리비", value: "39,000원" }
    ],

    facts: [
      { label: "방", value: "1개" },
      { label: "화장실", value: "1개" },
      { label: "주방", value: "1개" },
      { label: "거실", value: "0개" },
      { label: "건물 유형", value: "오피스텔" },
      { label: "전용 면적", value: "9평 · 30㎡" },
      { label: "층수", value: "4층" },
      { label: "엘리베이터", value: "없음" }
    ]
  },

  intro: {
    lead: "믿을 수 있는 인기 호스트의 햇살 가득한 단기임대 공간입니다.",
    points: [
      "천안 순천향대학교병원 도보 통근·실습·간병 수요에 적합",
      "봉명역 약 5분 생활권으로 천안 전지역 이동이 편리",
      "에어컨, 세탁기, 냉장고, 전자레인지, 에어프라이어 등 생활 가전 구성",
      "개인 물품만 가져와 생활할 수 있도록 풀옵션으로 안내",
      "1인 기준이지만 넓은 분리형 원룸으로 2~3인 이용 가능하다고 소개",
      "모던한 분위기로 다시 방문하고 싶은 공간을 지향"
    ],
    closing: "모던함을 담아 다시 재방문하고 싶은 곳을 목표로 운영합니다.",

    cautions: [
      "건물이 오래되었다는 이용 후기 의견이 있습니다.",
      "여름철 외부 환경과 벌레 관련 이용 후기 의견이 있습니다.",
      "에어컨 소음이 있었다는 이용 후기 의견이 있습니다.",
      "4층이지만 엘리베이터가 없어 계단 이용이 필요합니다.",
      "2~3인 이용 가능 여부와 추가 비용은 삼삼엠투에서 최종 확인해야 합니다."
    ]
  },

  facilities: [
    { title: "냉방·난방", description: "에어컨 및 기본 냉난방 환경" },
    { title: "세탁", description: "세탁기 구비" },
    { title: "주방", description: "냉장고·전자레인지·에어프라이어·주방" },
    { title: "공간", description: "9평(30㎡) 분리형 원룸" },
    { title: "생활", description: "개인 생활물품만 준비하는 풀옵션 안내" },
    { title: "인원", description: "1인 기준 · 2~3인 가능 여부 확인 필요" }
  ],

  parking: {
    title: "무료 주차 · 선착순",
    description:
      "삼삼엠투 화면에는 무료 주차가 선착순으로 표시되어 있으며, 주변 갓길 흰색선 소형차 주차 가능 안내가 있습니다. 실제 가능 여부는 입실 전에 확인하세요."
  },

  location: {
    road: "충청남도 천안시 동남구 쌍용대로 98 4층",
    lot: "충청남도 천안시 동남구 봉명동 211-7 4층",
    maps: {
      naver:
        "https://map.naver.com/p/search/충청남도%20천안시%20동남구%20쌍용대로%2098",
      kakao:
        "https://map.kakao.com/?q=충청남도%20천안시%20동남구%20쌍용대로%2098"
    },
    benefits: [
      {
        title: "순천향대학교병원",
        description: "실습·간병·통근 목적의 단기 체류 수요에 적합"
      },
      {
        title: "봉명역 생활권",
        description: "숙소 소개에는 봉명역 약 5분으로 안내"
      },
      {
        title: "천안 전지역 이동",
        description: "대중교통과 주요 생활권 접근성을 장점으로 소개"
      },
      {
        title: "생활 편의",
        description: "주변 편의시설이 다양하다는 후기 태그 3회"
      }
    ]
  },

  reviews: {
    rating: "4.9",
    count: "숙소 후기 7개",
    tags: [
      { label: "깨끗한 내부", count: 6 },
      { label: "대중교통 이용 편리", count: 4 },
      { label: "멋진 인테리어", count: 4 },
      { label: "좋은 가성비", count: 3 },
      { label: "주변 편의시설 다양", count: 3 },
      { label: "멋진 동네 분위기", count: 3 }
    ],
    notes: [
      "깨끗한 내부가 가장 많이 언급되었습니다.",
      "대중교통 편의와 인테리어에 대한 긍정 평가가 있습니다.",
      "오래된 건물, 여름철 환경, 에어컨 소음 관련 의견도 있으므로 전체 후기를 확인하는 편이 좋습니다."
    ]
  },

  host: {
    avatar: "아",
    badge: "우수 임대인 · 본인 인증 완료",
    name: "아늑한",
    intro: "내 집처럼 아늑하고 편안한 쉼을 제공한다는 방향으로 운영합니다.",
    stats: [
      { label: "평점", value: "4.9점" },
      { label: "받은 후기", value: "159개" },
      { label: "임대 경력", value: "2년" }
    ]
  },

  refunds: [
    {
      timing: "입주일 15일 이전 취소",
      result: "임대료와 계약수수료의 20%"
    },
    {
      timing: "입주일 8일 이전 취소",
      result: "임대료와 계약수수료의 50%"
    },
    {
      timing: "입주일 1일 이전 취소",
      result: "임대료와 계약수수료의 70%"
    },
    {
      timing: "입주일 당일 이후 취소",
      result: "취소 불가"
    }
  ],

  refundNotes: [
    "계약 당일 취소 시 환급 규정과 관계없이 임대료와 계약수수료 합계의 10%가 위약금으로 부과된다는 안내가 있습니다.",
    "무료 취소 기간에 해당하는 경우 전액 환불된다고 안내되어 있습니다.",
    "계약 취소 시 관리비·청소비·보증금은 전액 환불된다고 안내되어 있습니다.",
    "환불 규정은 임대인의 설정과 삼삼엠투 최신 화면을 기준으로 다시 확인해야 합니다."
  ],

  jamsilRooms: [
    {
      name: "Jamsil Tower Stay A",
      area: "롯데월드타워·잠실역 생활권",
      status: "준비 중",
      description: "출장과 장기 체류를 위한 1~2인 오피스텔"
    },
    {
      name: "Jamsil Lake Stay B",
      area: "석촌호수·송리단길 생활권",
      status: "준비 중",
      description: "산책과 생활 편의를 함께 누리는 단기 체류 공간"
    },
    {
      name: "Jamsil Business Stay C",
      area: "송파·강남 업무 이동 생활권",
      status: "준비 중",
      description: "업무 이동과 재택근무를 고려한 오피스텔"
    }
  ],

  footer: {
    dataNote:
      "숙소 정보는 사용자가 제공한 삼삼엠투 화면을 기준으로 정리했습니다. 가격·후기·가능 일정·환불 규정은 변경될 수 있으므로 삼삼엠투의 최신 정보를 기준으로 확인하세요.",
    copyright: `© ${new Date().getFullYear()} 아늑한 STAY COLLECTION. All rights reserved.`
  }
};
