/* 사용할 수 있는 서체 목록
 * 새 서체를 추가하려면:
 *  1) index.html 의 Google Fonts <link> 에 family 를 추가하고
 *  2) 아래 배열에 { name, family, weights } 를 한 줄 추가하세요.
 */
window.FONTS = [
  { name: '프리텐다드', family: '"Pretendard Variable", Pretendard', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: '본고딕 (Noto Sans)', family: '"Noto Sans KR"', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: '본명조 (Noto Serif)', family: '"Noto Serif KR"', weights: [200, 300, 400, 500, 600, 700, 800, 900] },
  { name: '나눔명조', family: '"Nanum Myeongjo"', weights: [400, 700, 800] },
  { name: '고운바탕', family: '"Gowun Batang"', weights: [400, 700] },
  { name: '고운돋움', family: '"Gowun Dodum"', weights: [400] },
  { name: 'IBM Plex Sans KR', family: '"IBM Plex Sans KR"', weights: [100, 200, 300, 400, 500, 600, 700] },
  { name: '함렛', family: 'Hahmlet', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { name: '송명', family: '"Song Myung"', weights: [400] },
  { name: '나눔손글씨 펜', family: '"Nanum Pen Script"', weights: [400] },
  { name: '개구', family: 'Gaegu', weights: [300, 400, 700] },
  { name: '오르빗', family: 'Orbit', weights: [400] },
  { name: 'Cormorant (영문)', family: '"Cormorant Garamond"', weights: [300, 400, 500, 600, 700] },
  // 새 서체는 항상 맨 아래에 추가하세요 (저장된 작업이 순서를 기억해요). top: true 면 목록 위쪽에 보여요.
  { name: '갈무리11', family: 'Galmuri11', weights: [400, 700], top: true },
  { name: '갈무리11 좁은체', family: '"Galmuri11 Condensed"', weights: [400], top: true },
  { name: '갈무리14', family: 'Galmuri14', weights: [400], top: true },
  { name: '갈무리9', family: 'Galmuri9', weights: [400], top: true },
  { name: '갈무리7', family: 'Galmuri7', weights: [400], top: true },
];
