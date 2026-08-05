# simple-short-stay 정적 홈페이지

공개된 `https://simple-short-stay.lovable.app` 화면을 기준으로 만든
HTML/CSS/JavaScript 버전입니다.

## 실행

`index.html`을 브라우저에서 열면 됩니다.

일부 브라우저는 로컬 파일에서 외부 아이콘 스크립트를 막을 수 있습니다.
그 경우 GitHub Pages에 올리거나 간단한 로컬 서버를 사용하세요.

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000` 접속.

## 가장 먼저 수정할 파일

`content.js`

이 파일에서 다음을 바꿉니다.

- 숙소명
- 소개 문구
- 전화번호
- 카카오톡 링크
- 이메일
- 주소와 지도 링크
- 편의시설
- 이용 안내
- FAQ
- 이미지 경로

## 사진 교체

`images` 폴더에 실제 사진을 넣은 뒤 `content.js`의 이미지 경로를 바꿉니다.

예시:

```javascript
image: "./images/my-room.jpg"
```

## 무료 공개

GitHub 저장소에 모든 파일을 올린 뒤 GitHub Pages를 켜면 무료로 공개할 수 있습니다.
결제, 회원가입, 데이터베이스는 포함하지 않았습니다.
