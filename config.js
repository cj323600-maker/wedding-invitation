// 청첩장 설정. 이 파일은 누구나 볼 수 있으므로 비밀번호나 하객 정보는 넣지 않습니다.
window.INVITE = {
  api: 'https://wedding-rsvp.cj323600.workers.dev', // 참석 회신과 방명록을 받는 Cloudflare 서버
  link: 'https://jaejun-yourim.pages.dev/?270327', // 하객에게 보내는 주소. 끝의 ?270327은 카카오톡이 새 미리 보기를 읽게 하는 표시. 바꾸면 index.html의 og:url도 같게 맞춥니다.
  kakao: 'bbadb5988867d3e4659b592290b83b09', // 카카오 디벨로퍼스의 JavaScript 키. 비어 있으면 카카오톡으로 보내기 버튼이 나오지 않습니다.
  middle: ''   // 참석 의사 아래에 크게 넣을 사진 한 장. 비어 있으면 나오지 않습니다.
};
