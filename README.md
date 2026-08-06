# JAMSIL STAY 동적 반응형 홈페이지

잠실역·롯데월드타워·석촌호수 생활권으로 완전히 통일한 단기임대 홈페이지입니다.

## 적용된 기능

- 모바일·태블릿·PC 반응형
- 잠실 생활권 탭 전환
- 이용 목적별 숙소 필터
- 숙소 상세 모달
- 이용 목적·인원·우선 조건에 따른 숙소 추천
- 입실일·기간·인원·주차 조건으로 문자 문의 자동 작성
- 모바일 하단 전화·문자·삼삼엠투 고정 버튼
- FAQ 아코디언
- 스크롤 등장 애니메이션
- JavaScript 없이도 기본 콘텐츠는 표시
- 외부 프레임워크·외부 폰트 없음
- WebP 이미지 최적화
- 사진 전체 표시 `object-fit: contain`

## 파일 구조

```text
/
├── index.html
├── 404.html
├── robots.txt
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── content.js
    │   └── app.js
    └── images/
        ├── hero.webp
        ├── tower.webp
        ├── lake.webp
        ├── business.webp
        └── lobby.webp
```

## 가장 먼저 수정할 파일

`assets/js/content.js`

### 1. 개인 도메인

```javascript
seo: {
  siteUrl: "https://내도메인.com/"
}
```

### 2. 삼삼엠투 링크

현재는 다른 지역 숙소로 잘못 보내지 않기 위해 삼삼엠투 메인 주소를 사용합니다.

```javascript
platform: {
  url: "https://web.33m2.co.kr/"
}
```

실제 잠실 숙소가 등록되면 해당 숙소 주소로 교체합니다.

```javascript
platform: {
  url: "https://web.33m2.co.kr/guest/room/잠실숙소번호"
}
```

### 3. 전화번호

```javascript
contact: {
  phone: "01094670681",
  displayPhone: "010-9467-0681"
}
```

### 4. 숙소 추가

`rooms` 배열에 아래 형식으로 추가합니다.

```javascript
{
  id: "new-room",
  name: "Jamsil New Stay",
  area: "잠실역 생활권",
  status: "운영 중",
  description: "숙소 설명",
  image: "./assets/images/new-room.webp",
  imageAlt: "새 숙소 사진 설명",
  purposes: ["business", "living"],
  priorities: ["transport", "workspace"],
  guests: [1, 2],
  features: ["특징 1", "특징 2"],
  platformUrl: "https://실제-삼삼엠투-숙소-주소"
}
```

## 사진 교체

사진을 `assets/images` 폴더에 넣고 `content.js`의 이미지 경로를 바꿉니다.

이미지는 다음 CSS 때문에 잘리지 않습니다.

```css
object-fit: contain;
object-position: center;
```

빠른 로딩을 위해 WebP 형식과 한 장당 약 80~250KB를 권장합니다.

## 도메인 연결

상대경로만 사용하므로 GitHub Pages, 일반 웹호스팅, 개인 도메인에서 그대로 작동합니다.

개인 도메인 연결 후 `content.js`의 `seo.siteUrl`만 실제 주소로 바꾸면 됩니다.

## 중요 안내

현재 이미지는 공간 콘셉트 이미지입니다.
실제 잠실 숙소 등록 후에는 삼삼엠투의 실제 사진과 조건을 기준으로 교체해야 합니다.

후기는 홈페이지에 복사하지 않고 삼삼엠투에서 확인하도록 구성했습니다.
