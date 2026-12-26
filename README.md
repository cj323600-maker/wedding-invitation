# 모바일 청첩장

주소: https://cj323600-maker.github.io/wedding-invitation/

- `index.html`: 청첩장 화면
- `config.js`: 회신 서버 주소, 사진첩 설정
- `photos/share.jpg`: 카카오톡으로 링크를 보냈을 때 나오는 사진(1200×630). 바꿀 때는 `index.html`의 `share.jpg?v=2` 숫자도 올려야 카카오톡이 새 사진을 가져갑니다
- `photos/cover.webp`: 첫 화면 사진. 받은 원본 그대로이며 보정하거나 자르지 않습니다
- `fonts`: 네이버 마루 부리를 필요한 글자만 남겨 나눈 글꼴. 라이선스는 `fonts/OFL.txt`

참석 회신은 Cloudflare에 저장되고, wedding-dashboard의 관리탭에서 봅니다. 서버 코드도 그 저장소의 `worker`에 있습니다.
저장소가 공개이므로 명단, 연락처, 계좌번호를 올리지 않습니다. 계좌번호와 연락처는 관리탭에 적습니다.
