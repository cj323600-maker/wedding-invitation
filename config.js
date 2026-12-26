// 청첩장 설정. 이 파일은 누구나 볼 수 있으므로 비밀번호나 하객 정보는 넣지 않습니다.
window.INVITE = {
  api: 'https://wedding-rsvp.cj323600.workers.dev', // 참석 회신을 받는 Cloudflare 서버
  cover: 'photos/cover.jpg',   // 첫 화면 사진. 예: 'photos/cover.jpg'
  photos: []   // 사진첩. 예: ['photos/01.jpg', 'photos/02.jpg']. 비어 있으면 사진 영역이 나오지 않습니다.
};
