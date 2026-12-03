# 바다 오피스 · 코인선물 조건검색기 (PWA)

한 저장소에 두 개의 홈 화면 앱이 들어 있습니다. **경로(scope)가 분리되어 있어 안드로이드에서 각각 따로 설치됩니다.**

| 앱 | 주소 | 매니페스트 | 서비스워커 |
|---|---|---|---|
| 📈 코인검색기 | https://js2yeon.github.io/bada-office/scanner/ | `scanner/manifest.json` (`id`·`start_url`·`scope` = `/bada-office/scanner/`) | `scanner/sw.js` (`bada-scanner-v1`) |
| 🌊 바다 (비서실) | https://js2yeon.github.io/bada-office/office.html | `office-manifest.json` (`scope` = `/bada-office/`) | `sw.js` (`bada-office-v10`) |

## 코인선물 조건검색기 (PWA)

Gate.io USDT 무기한 선물을 7가지 전략으로 훑는 정적 웹 검색기입니다.

- 1. BB40 (일목 구름·기준선 + BB(40,2) 상한 돌파)
- 2. 떡상이 (BB45·BB55·Env13·Env22 4선 돌파)
- 3. 이평 롱 / 4. 이평 숏 (7이평 눌림·되돌림)
- 5. 공구리직각선 (15봉 박스 상단 돌파)
- 6. 단테세력선(파란점선) (EMA20+2σ, 25봉 이동)
- 7. 과열숏(R1) (1시간 과열 상위 20% + 1h 역배열 + BB 상단 숏 · 16시간 청산)

시세는 열 때마다 Gate.io 공개 API에서 직접 불러오고, 지표 계산은 `scanner/scanner-engine.js`가 브라우저에서 합니다.

### 경로 정리 메모 (2026-12-03)
- 검색기는 `scanner/` 하위 폴더(=별도 앱 scope)로 옮겼습니다. 예전 주소는 리다이렉트됩니다.
  - `https://js2yeon.github.io/bada-office/scanner.html` → `/bada-office/scanner/`
  - `https://js2yeon.github.io/bada-office/` → `/bada-office/scanner/`
- 루트의 `scanner-icon-*.png`, `scanner-apple-icon.png`, `scanner-engine.js`, `scanner-manifest.json`은 예전 링크·설치본 호환용으로만 남겨 둔 파일입니다.
- 루트 `manifest.json`은 남아 있는 링크가 없을 때를 대비해 검색기 앱과 같은 `id`를 가리키게 맞춰 두었습니다(루트 scope 앱이 새로 생기지 않도록).
