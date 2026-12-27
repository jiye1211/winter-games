# 화면 기준 (제안)

현재 초안은 코드로 그린 일러스트입니다. 더 현실감 있는 질감으로 바꿀지는 검토 중입니다.

## 색과 글꼴

| 용도 | 색 |
|---|---|
| 밤하늘 | `#10234a` → `#4b6da0` |
| 눈밭 | `#eaf3fa`, `#d3e4f1` |
| 글자, 상태 표시 | `#22405f`, `#17304f` |
| 주요 버튼 | `#d8443c` |
| 강조 | `#ffd76a` |
| 오리 집게 | `#2f9c92` |

- 게임 타이틀: 덴키칩 한글(x10y12pxDenkiChipHangul), 코드 이름 `DK`. 픽셀 글꼴이라 크기는 12의 배수(24, 36, 48px)로 쓴다.
- 나머지 글: Jua.

`assets/fonts/denkichip-title.woff2`에는 용량을 줄이려고 타이틀에 쓰는 글자만 들어 있다. 타이틀 문구를 바꾸면 원본 글꼴에서 필요한 글자를 다시 뽑아야 한다(`pyftsubset 원본.woff2 --text="새 문구" --flavor=woff2`).
라이선스는 SIL OFL 1.1이며 `assets/licenses/denkichip.txt`에 있다.

## 눈오리 화면

- 장갑 낀 양손은 화면 아래 양쪽에서 들어오고, 집게는 가운데 축에서 교차한다.
- 벌리면 한쪽은 빈 틀 안쪽, 다른 쪽은 바깥 모양이 보인다.
- 위쪽에 남은 시간, 완성도, 일시정지를 둔다.

## 폰 화면

- 320 × 568부터 412 × 915까지 맞춘다.
- 가로로 돌리면 메뉴 카드를 옆으로 나란히 놓는다.
- 누르는 곳은 48px 이상.

## 로딩 속도 목표

아직 측정하지 않은 목표값입니다. 실사 이미지를 쓰면 용량 목표를 다시 정해야 합니다.

- 메뉴가 보이기까지 2초 이내 (4G 폰)
- 처음 받는 용량 300KB 이하
- 고른 게임만 불러오기
- 로딩 화면은 0.5초 넘게 걸릴 때만 표시

## 파비콘과 OG 이미지

메뉴 페이지의 `<head>`에 넣습니다. OG 이미지는 전체 주소로 적어야 합니다.

```html
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:title" content="겨울 미니게임">
<meta property="og:description" content="산타 배달, 썰매 레이싱, 눈오리 만들기">
<meta property="og:image" content="https://jiye1211.github.io/winter-games/assets/og.png">
```

`404.html`은 저장소 맨 위에 두고, 메뉴 링크는 `/winter-games/`로 적습니다.
