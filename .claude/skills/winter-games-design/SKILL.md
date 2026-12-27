---
name: winter-games-design
description: 겨울 미니게임의 화면을 그리거나 고칠 때, 새 모양 틀을 추가할 때, 게임 화면을 코드로 만들 때 사용한다.
---

# 겨울 미니게임 화면 작업

1. `docs/game-design.md`와 `docs/ui-guide.md`를 읽는다. "결정"은 지키고, "제안"을 바꾸면 문서도 고친다.
2. 최신 초안을 본다. 눈오리는 `drafts/snow-duck-draft.png`가 기준이고, `winter-games-draft.png` 안의 눈오리 화면은 이전 버전이다.
3. 그림은 `drafts/source/`의 코드를 다시 쓴다.
   - `lib.js`: 산타, 썰매, 집, 나무, 눈사람 등 공통 그림
   - `snow-duck.html`: 모양 틀(`SH`), 틀 색(`COL`), 양손 집게(`tongs`)
   - `extras.html`: 파비콘, OG 이미지, 404, 폰 화면, 로딩
4. 새 모양 틀은 `SH`에 도형과 표정, `COL`에 색 3개, `names`에 이름을 추가한다. 가운데가 (0, 0)이고 가로세로 약 ±55 안에 들어오게 그린다.
5. 기존 캐릭터나 시중 제품의 모양을 따라 하지 않는다. 참고 사진에서는 구조만 가져온다.
6. 브라우저로 열어 글자 겹침, 잘림, 점수 계산이 맞는지 확인한다.
