# 모바일 청첩장

주소: https://cj323600-maker.github.io/wedding-invitation/?0327

- `index.html`: 청첩장 화면
- `config.js`: 서버 주소, 보내는 주소, 카카오 키, 사진첩 설정
- `share.js`: 카카오톡으로 보내기 버튼. 대시보드도 함께 씁니다
- `photos/cover.webp`: 첫 화면 사진. 받은 원본 그대로이며 보정하거나 자르지 않습니다
- `photos/share-0327.jpg`: 카카오톡으로 보냈을 때 나오는 사진(1200×630)
- `photos/map.jpg`, `photos/yakdo.jpg`: 오시는 길 지도와 약도
- `fonts`: 송명, 고운바탕을 필요한 글자만 남겨 나눈 글꼴. 라이선스는 `fonts/OFL.txt`

카카오톡은 한 번 읽은 주소의 사진을 오래 기억합니다. 미리 보기 사진을 바꿀 때는 사진 파일 이름과 보내는 주소 끝의 `?0327`을 함께 새로 바꿉니다. 고칠 곳은 `index.html` 위쪽의 `og:url`과 `og:image`, `config.js`의 `link`, `share.js`의 `imageUrl`입니다.

참석 회신과 방명록은 Cloudflare에 저장되고, wedding-dashboard의 관리탭에서 봅니다. 서버 코드도 그 저장소의 `worker`에 있습니다.
저장소가 공개이므로 명단, 연락처, 계좌번호를 올리지 않습니다. 계좌번호는 관리탭에 적고, 전화번호는 신상 보호를 위해 어디에도 싣지 않습니다.
