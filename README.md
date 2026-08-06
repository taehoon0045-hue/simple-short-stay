# JAMSIL STAY COLLECTION

잠실 롯데월드타워 인근 여러 오피스텔을 소개하고,
방문자를 삼삼엠투 숙소 상세 페이지로 연결하는 정적 홈페이지입니다.

## 핵심 특징

- 흰색 기반 프리미엄 반응형 디자인
- 삼삼엠투 숙소 링크 연결
- 평점 4.9, 받은 후기 159개, 임대 경력 2년 등 신뢰 지표
- 여러 오피스텔 운영 중/준비 중 표시
- 사진이 절대 잘리지 않는 `object-fit: contain`
- WebP 이미지 6장, 총 용량 약 500KB
- 이미지 지연 로딩과 대표 이미지 우선 로딩
- `content.js` 하나에서 대부분 수정
- GitHub Pages와 개인 도메인에서 바로 실행

## 가장 먼저 수정할 곳

`content.js`

### 1. 도메인

```javascript
seo: {
  siteUrl: "https://내도메인.com/"
}
```

### 2. 삼삼엠투 숙소 링크

```javascript
platform: {
  roomUrl: "https://web.33m2.co.kr/guest/room/103148"
}
```

### 3. 잠실 숙소별 링크

```javascript
{
  name: "Jamsil Tower Stay A",
  status: "운영 중",
  url: "https://실제-삼삼엠투-숙소-주소"
}
```

준비 중이면:

```javascript
status: "준비 중",
url: ""
```

## 사진 교체

`images` 폴더에 WebP 이미지를 넣고 `content.js`의 경로를 바꿉니다.

```javascript
image: "./images/jamsil-a.webp"
```

사진은 CSS에서 아래 방식으로 표시되므로 잘리지 않습니다.

```css
object-fit: contain;
object-position: center;
```

## 데이터 주의

현재 평점·후기·임대 경력은 사용자가 제공한 삼삼엠투 화면을 기준으로 작성했습니다.
플랫폼 정보가 바뀌면 `content.js`의 숫자를 수정하세요.

현재 일부 공간 이미지는 연출 이미지입니다.
실제 숙소와 다른 사진은 반드시 연출 이미지라고 표시하고,
삼삼엠투의 실제 숙소 사진을 기준으로 안내해야 합니다.
