// 카카오톡으로 보내기 버튼. 청첩장과 대시보드가 함께 씁니다.
// config.js의 kakao에 JavaScript 키가 있고 카카오 도구를 불러왔을 때만 버튼이 나옵니다.
// 사진, 제목, 버튼으로 된 카드로 가므로 대화방에 주소가 보이지 않습니다.
window.kakaoShare = (button, say) => {
  const C = window.INVITE || {}, home = 'https://cj323600-maker.github.io/wedding-invitation/';
  if (!C.kakao || !button) return;
  const s = document.createElement('script');
  s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.8.5/kakao.min.js';
  s.integrity = 'sha384-v6JKY3z4FUkWq21oZDHZe74YvuPk/WUrVLrDHTBojHXClOSa3iXy7sCXPY1jkFbj'; // 카카오 안내 문서에 적힌 값. 파일이 바뀌면 불러오지 않음
  s.crossOrigin = 'anonymous';
  s.onload = () => {
    try { if (!Kakao.isInitialized()) Kakao.init(C.kakao); } catch (e) { return console.warn('카카오톡 공유를 준비하지 못했습니다.', e); }
    button.hidden = false;
    button.onclick = () => {
      const to = url => ({ mobileWebUrl: url, webUrl: url }), link = C.link || home;
      try {
        Kakao.Share.sendDefault({
          objectType: 'feed',
          content: {
            title: '이재준 · 이유림 결혼합니다', description: '2027년 3월 27일 토요일 오후 1시\n켄싱턴호텔 여의도 15층',
            imageUrl: home + 'photos/share-tall.jpg', imageWidth: 1080, imageHeight: 1440, link: to(link)
          },
          buttons: [{ title: '청첩장 보기', link: to(link) }, { title: '오시는 길', link: to(link + '#way') }]
        });
      } catch (e) { console.warn(e); say('카카오톡을 열지 못했습니다. 링크를 복사해 보내 주세요.'); }
    };
  };
  document.head.append(s);
};
