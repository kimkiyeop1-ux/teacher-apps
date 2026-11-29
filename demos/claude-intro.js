// 클로드로 AI 입문 — 기능 소개 애니메이션 대본 (노트북, 17초 반복)
// 화면은 원본 페이지를 그대로 띄워 뜬 것(demos/claude-intro/*.html, 스크립트 없음)입니다.
(function () {
  const DIR = 'demos/claude-intro/';
  // 장면: [화면 파일, 나타나는 시각, 사라지는 시각, 맨 위에 올 요소(본문 영역), 위쪽 여백]
  const S = {
    home:    ['home', 0, 2.4],
    ch1:     ['ch1', 2.4, 4.4],
    token:   ['token', 4.4, 6.2, 'article#token', 16],
    halluc:  ['halluc', 6.2, 8.0, 'article#halluc', 16],
    prompt:  ['prompt', 8.0, 10.0],
    safe:    ['no-input', 10.0, 12.0],
    search:  ['search', 12.0, 14.3],
  };
  const find = (d, sel, text) => d && [...d.querySelectorAll(sel)].find((e) => e.textContent.includes(text));
  DemoKit.define('claude-intro', {
    device: 'laptop',
    label: '클로드로 AI를 처음 배우는 카드 코스의 장 목록, 용어 카드, 프롬프트 예시, 안전 수칙, 용어 검색을 보여 주는 예시 애니메이션',
    tag: '실제 페이지 화면',
    duration: 17,
    steps: ['7개 장·58장의 카드로 차근차근', '어려운 AI 용어를 쉬운 비유로', '프롬프트는 좋은 예·아쉬운 예를 비교하며', '개인정보·저작권 같은 안전 수칙까지'],
    timeline: [
      { at: 0, step: 0, cap: '처음 화면' },
      { at: 2.4, step: 1, cap: '1장 AI 기초 개념' },
      { at: 4.4, step: 1, cap: '1-4 토큰' },
      { at: 6.2, step: 1, cap: '1-6 할루시네이션' },
      { at: 8.0, step: 2, cap: '4장 프롬프트' },
      { at: 10.0, step: 3, cap: '6장 안전하게 쓰기' },
      { at: 12.0, step: 0, cap: '용어 검색' },
      { at: 14.3, step: -1, cap: '' },
    ],
    holds: [1.4, 3.4, 5.2, 7.0, 9.0, 11.0, 13.2, 15.8],
    end: { at: 14.3, title: '클로드로<br>AI 입문', sub: '처음 쓰는 선생님을 위한<br>카드 58장 · 약 50분' },
    html: '',
    setup(screen) {
      const sc = DemoKit.kit.loadScenes(screen, Object.fromEntries(Object.entries(S).map(([k, v]) => [k, DIR + v[0] + '.html'])), 960);
      for (const [k, v] of Object.entries(S)) {
        sc[k].onready = (d) => {
          const el = v[3] && d.querySelector(v[3]);
          d.defaultView.scrollTo(0, el ? el.getBoundingClientRect().top + d.defaultView.scrollY - v[4] : 0);
        };
      }
      return sc;
    },
    render(t, sc, k) {
      for (const [name, v] of Object.entries(S)) k.show(sc[name].wrap, t, v[1], v[2], 0.25);
      const tap = (el, at) => { if (el) k.tap(el, at); };
      const d = (n) => sc[n].doc();
      tap(find(d('home'), '#nav button, #nav a', 'AI 기초 개념'), 1.8);
      tap(d('ch1') && d('ch1').querySelector('#nav a[href="#token"]'), 3.9);
      tap(d('token') && d('token').querySelector('#nav a[href="#halluc"]'), 5.7);
      tap(d('safe') && d('safe').querySelector('#q'), 11.5);
    },
  });
})();
