/* ─────────────────────────────────────────────────────────────
 * 디자인 템플릿
 *
 * 새 디자인 추가 방법 (README.md 참고)
 *   defineDesign({
 *     id: 'my-design',           // 영문 id (css 클래스 .d-my-design 로 꾸밉니다)
 *     name: '내 디자인',          // 화면에 보이는 이름
 *     desc: '짧은 설명',
 *     bg: '#FFFFFF',             // 선택했을 때 기본 배경색
 *     fields: [                  // 디자인 전용 입력칸 (선택)
 *       { key: 'photo',  type: 'image', label: '사진' },
 *       { key: 'label',  type: 'text',  label: '상단 문구', default: 'EXCERPT' },
 *       { key: 'accent', type: 'color', label: '포인트 색', default: '#F2BFCC' },
 *     ],
 *     render: ({ body, credit, creditPos, f, esc }) => `...html...`,
 *   });
 *
 * render 에서 쓸 수 있는 값
 *   body       본문 HTML (.x-body)  — 서체 설정이 자동 적용됩니다
 *   credit     작품명 / 작가명 HTML (.x-credit) — 비어 있으면 ''
 *   creditPos  'after'(본문 바로 아래) | 'bottom'(맨 아래)
 *   f          fields 값. image 는 있으면 true, text 는 문자열
 *   esc        글자 이스케이프 함수
 * CSS 에서 쓸 수 있는 변수
 *   var(--f-<key>)  color 필드 값 / image 필드는 url(...)
 *   var(--pad-in)   안쪽 여백,  var(--gap) 본문-출처 간격,  var(--v) 세로 정렬
 *   .card[data-shape="portrait|square|landscape|auto"] 로 비율별 반응형 처리
 * ───────────────────────────────────────────────────────────── */
window.DESIGNS = [];
function defineDesign(d) { window.DESIGNS.push(d); }
