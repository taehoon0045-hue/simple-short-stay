# LOTTE TOWER STAY

롯데월드타워 인근 숙소만 소개하는 단기임대 홈페이지입니다.

## 포함된 기능

- 모바일·태블릿·PC 반응형
- 대표·침실·주방·업무 공간 이미지 4장
- 사진 확대 보기
- 전화번호 010-9467-0681 연결
- 입실일·기간·인원·주차 조건 문자 자동 작성
- 삼삼엠투 이동 버튼
- FAQ 아코디언
- 스크롤 등장 효과
- 사진 전체 표시 `object-fit: contain`

## 다른 지역 설정

없습니다. 위치와 소개 문구는 롯데월드타워 인근으로만 구성되어 있습니다.

## 수정할 파일

대부분의 문구와 링크는 아래 파일에서 수정합니다.

```text
assets/js/content.js
```

### 개인 도메인

```javascript
seo: {
  siteUrl: "https://내도메인.com/"
}
```

### 실제 삼삼엠투 숙소 링크

```javascript
platform: {
  url: "https://web.33m2.co.kr/guest/room/실제숙소번호"
}
```

현재는 다른 지역 숙소로 잘못 연결하지 않도록 삼삼엠투 메인 주소를 사용합니다.

### 사진 교체

아래 파일을 실제 숙소 사진으로 교체하면 됩니다.

```text
assets/images/hero.webp
assets/images/bedroom.webp
assets/images/kitchen.webp
assets/images/workspace.webp
```
