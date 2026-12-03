# 코인선물 조건검색기 (PWA)

Gate.io USDT 무기한 선물을 7가지 전략으로 훑는 정적 웹 검색기입니다.
브라우저에서 열거나, 홈 화면에 추가해 앱처럼 쓸 수 있습니다.

- 1. BB40 (일목 구름·기준선 + BB(40,2) 상한 돌파)
- 2. 떡상이 (BB45·BB55·Env13·Env22 4선 돌파)
- 3. 이평 롱 / 4. 이평 숏 (7이평 눌림·되돌림)
- 5. 공구리직각선 (15봉 박스 상단 돌파)
- 6. 단테세력선(파란점선) (EMA20+2σ, 25봉 이동)
- 7. 과열숏(R1) (1시간 과열 상위 20% + 1h 역배열 + BB 상단 숏 · 16시간 청산)

시세는 열 때마다 Gate.io 공개 API에서 직접 불러오고, 지표 계산은 `scanner-engine.js`가 브라우저에서 합니다.
`scanner.html`(직접 링크)과 `index.html`(홈 화면 앱)은 같은 내용입니다.

- https://js2yeon.github.io/bada-office/scanner.html
- https://js2yeon.github.io/bada-office/ (홈 화면 앱)
