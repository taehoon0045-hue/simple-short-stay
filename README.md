# 잠실 스테이 홈페이지

잠실 롯데월드타워 인근의 여러 오피스텔을 소개하고,
방문자를 삼삼엠투 숙소 상세 페이지로 유도하는 정적 홈페이지입니다.

## 가장 먼저 수정할 파일

`content.js`

다음 3개를 우선 바꾸세요.

1. `seo.siteUrl`
2. `platform.mainUrl`
3. `rooms` 배열의 각 숙소 `url`

## 삼삼엠투 링크 교체 예시

```javascript
platform: {
  mainUrl: "https://실제-삼삼엠투-주소"
}
```

숙소별 링크:

```javascript
{
  name: "잠실 스테이 A",
  status: "운영중",
  url: "https://실제-숙소-상세-주소"
}
```

## 사진이 잘리지 않는 이유

`style.css`에서 모든 주요 사진에 아래 설정을 사용합니다.

```css
object-fit: contain;
object-position: center;
```

원본 전체가 보이기 때문에 사진이 잘리지 않습니다.

## 사진 교체

`images` 폴더에 WebP 파일을 넣은 뒤 `content.js`의 경로를 바꿉니다.

```javascript
image: "./images/room-a.webp"
```

속도를 위해 한 장당 100~250KB 정도를 권장합니다.

## 도메인 연결

모든 경로는 상대경로라서 GitHub Pages, 개인 도메인, 일반 웹호스팅에서 그대로 실행됩니다.

개인 도메인을 연결한 뒤 `content.js`의 `seo.siteUrl`만 실제 도메인으로 바꾸면 됩니다.

## 주의

- 실제 숙소와 다른 연출 이미지는 연출 이미지라고 표시해야 합니다.
- 실제 가격·주소·시설·계약 조건은 삼삼엠투 상세 페이지의 최신 정보를 기준으로 안내하세요.
- 삼삼엠투 공식 사이트로 오해되지 않도록 하단 비제휴 문구를 유지하세요.
