# 쇼더스 전환율 실험 프로토타입

패스트뷰 Product Engineer 사전과제. 쇼더스(ShortUs)의 **만들기 → 완성 → 요금제** 흐름을 재현하고, 두 주제의 1순위 가설을 실험 변형으로 구현했다.

- **지정 주제 (무료 → 유료 전환):** 완성 직후 워터마크 비교와 맥락에 맞는 플랜 추천
- **자유 주제 (만족도):** '자동 완성'을 고른 뒤 끼어드는 사진 추가 단계 없애기

배포: https://shortus-sigma.vercel.app/

## 실행

```bash
npm install
npm run dev        # 개발 서버
npm test           # 단위 테스트
npm run build      # 타입 체크 + 프로덕션 빌드
```

## 화면과 변형

### 자유 주제 · 만들기 흐름 (`?view=create`에서 시작)

| URL | 내용 |
|---|---|
| `/?view=create&flow=control` | A · 자동 완성 → 사진 추가 단계 → 생성 (현재 쇼더스) |
| `/?view=create&flow=skip_photo_step` | B · 자동 완성 → 바로 생성, 사진 보강은 완성 후 다듬기로 |

### 지정 주제 · 완성 화면 업셀

| URL | 내용 |
|---|---|
| `/?arm=control` | A · 현재 쇼더스 재현 (워터마크 미리보기를 직접 눌러야 업셀이 보임, Pro 추천) |
| `/?arm=compare_featured` | B · 워터마크 비교 기본 노출 + 저장 시 선택 + 내 영상 기준 편수, Pro 추천 |
| `/?arm=compare_cheapest` | C · B와 같고 워터마크 제거가 가능한 최저가 플랜(Creator) 추천 |
| `/?view=ds` | 디자인 시스템 카탈로그 |

`?arm=`·`?flow=`가 없으면 방문자 ID 해시로 변형이 배정된다(두 실험은 서로 독립 배정). 오른쪽 아래 **실험 패널**에서 변형을 바꾸고 이벤트 로그를 확인할 수 있다.

## 구조

```
src/
  app/            진입, 화면 전환, 변형 결정, 레이아웃, 실험 패널
  components/ui/  디자인 시스템 기본 컴포넌트
  components/     여러 기능이 함께 쓰는 쇼더스 컴포넌트 (VideoPreview)
  features/       가설 단위 기능 (auto-create, result-upsell, plan-recommend)
  domain/         크레딧·편수 계산, 플랜 추천 규칙 (순수 함수 + 테스트)
  lib/            분석 이벤트, 실험 배정
  utils/          cn, 포맷 함수
  mocks/          가격표·영상·크레딧 목 데이터
```

설계 결정과 근거는 [docs/decisions.md](docs/decisions.md)에 있다.

## 기술 스택

React 19 · TypeScript · Vite · Tailwind CSS v4 · cva · Vitest
