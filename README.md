# 모바일 청첩장

보내는 주소: https://jaejun-yourim.pages.dev/?270327

이 저장소를 고치면 깃허브의 원본(https://cj323600-maker.github.io/wedding-invitation/)이 먼저 바뀌고, 보내는 주소에도 저절로 나옵니다. 둘을 잇는 프로그램은 wedding-dashboard 저장소의 `site`에 있습니다. 예전에 보낸 깃허브 주소도 그대로 열립니다.

- `index.html`: 청첩장 화면
- `config.js`: 서버 주소, 보내는 주소, 카카오 키. 사진첩 사진은 여기가 아니라 관리탭에서 넣습니다
- `share.js`: 카카오톡으로 보내기 버튼. 대시보드도 함께 씁니다
- `map/index.html`: 카드의 위치 보기 버튼이 여는 곳. 바로 카카오맵으로 넘어갑니다. 카카오에는 `https://jaejun-yourim.pages.dev`만 등록되어 있어 이 주소를 거칩니다. 예전 카드가 여는 `#way` 주소도 `index.html`이 이리로 보냅니다
- `photos/cover.webp`: 첫 화면 사진. 받은 원본 그대로이며 보정하거나 자르지 않습니다
- `photos/card-wide.jpg`: 링크를 보냈을 때와 카카오톡으로 보내기 버튼에 함께 쓰는 카드(1600×800). 카카오톡은 이 사진을 가로 2 대 1로 맞추고 넘치는 부분을 자르므로, 세로 사진 세 장을 자르지 않고 나란히 놓았습니다. 사진은 손대지 않고 위에 글씨만 얹었습니다
- `photos/share-card.jpg`, `photos/share.jpg`, `photos/share-0327.jpg`: 예전에 보낸 링크의 미리 보기에 남아 있는 사진
- `photos/map.jpg`, `photos/yakdo.jpg`: 오시는 길 지도와 약도
- `fonts`: 송명, 고운바탕을 필요한 글자만 남겨 나눈 글꼴. 라이선스는 `fonts/OFL.txt`

카카오톡 미리 보기는 설명 글의 줄바꿈 표시를 무시하고 글자 중간에서도 줄을 바꿉니다. `og:description`의 "예식"은 첫 줄을 꽉 채워 호텔 이름이 둘째 줄에서 시작하게 하는 자리이므로, 문장을 고칠 때는 첫 줄 길이를 그대로 맞춥니다.

카카오톡은 한 번 읽은 주소의 사진을 오래 기억합니다. 미리 보기 사진을 바꿀 때는 사진 파일 이름을 새로 짓고, 보내는 주소 끝에도 `?270327`처럼 전에 쓰지 않은 표시를 붙입니다. 고칠 곳은 `index.html` 위쪽의 `og:url`과 `og:image`, `config.js`의 `link`, `share.js`의 `imageUrl`입니다.

참석 회신과 방명록은 Cloudflare에 저장되고, wedding-dashboard의 관리탭에서 봅니다. 서버 코드도 그 저장소의 `worker`에 있습니다.
저장소가 공개이므로 명단, 연락처, 계좌번호를 올리지 않습니다. 계좌번호는 관리탭에 적고, 전화번호는 신상 보호를 위해 어디에도 싣지 않습니다.
