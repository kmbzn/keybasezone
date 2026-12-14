---
title: "한동안 외면받던 Gemini의 반격, Gemini 4 Neon"
cover: "/images/article-covers/ai-gemini-4-neon.webp"
description: "Carbon, Neon, Hydrogen의 출시로 Gemini 4의 경쟁력이 높아졌다."
---

얼마 전까지만 해도 개발자들 사이에서는 Claude와 ChatGPT를 주로 썼고 Gemini를 쓰는 사람은 드물었습니다. Claude가 Fable을, ChatGPT가 Astra 같은 프론티어 모델을 내놓는 동안 구글은 Gemini 3.1 Pro 이후 상위 모델 업데이트 없이 Flash만 출시했었죠. 요금 플랜도 매력적이지 않아 굳이 Gemini를 쓸 이유가 없다는 반응이 대다수였습니다.

지난 10월 Argon에 이어 Carbon과 Hydrogen, 11월 18일 Neon까지 나오면서 분위기가 꽤 달라졌습니다.

## Argon이 사라진 이유

Gemini 4의 첫 모델이었던 Argon은 최근 Gemini 앱의 모델 선택 목록에서 빠졌습니다. 출시 초기에는 기대와 달리 다소 불안정하다는 평가를 받았습니다. Carbon이 최상위 모델이 되고 Neon이 주력 모델로 나오면서 Argon의 자리가 애매해졌습니다.

현재 Argon은 기존 API 연동을 유지하기 위한 용도로 남아 있으며 Antigravity에서도 순차적으로 목록에서 빠질 예정입니다.

## Neon의 성능과 실사용 체감

Neon은 Carbon을 경량화한 주력 모델입니다. 성능은 대체로 Carbon에 근접하고 Artificial Analysis의 종합 지능 평가에서는 Claude Opus 5.5와 GPT-6.2 Sol을 앞섰습니다. 일부 코딩 벤치마크에서는 오히려 Carbon보다 점수가 높았습니다.

몇 달째 Claude만 쓰다가 구글 모델로 갈아탈지 고민된다는 개발자들의 반응도 나오고 있습니다. 특히 코드의 맥락을 파악하는 능력이 확실히 좋아졌다는 평이 많습니다.

## 모델별 API 가격

정상 API 가격 (2026년 12월 1일 적용, 100만 토큰당)

| 모델              |    입력 |    출력 | 주요 용도          |
| --------------- | ----: | ----: | -------------- |
| Carbon          |    $4 |   $20 | 고난도 추론, 대규모 개발 |
| Neon            |    $3 |   $15 | 코딩, 문서 분석      |
| Hydrogen        | $1.50 | $7.50 | 일상적인 작업        |
| Argon           |    $4 |   $20 | 기존 API 서비스     |
| Claude Opus 5.5 |    $4 |   $20 | 코딩, 전문 업무      |

Neon은 Claude Opus 5.5와 비슷한 성능을 내면서 API 가격은 25% 저렴합니다. 개발자들 사이에서는 단순한 작업에 Hydrogen을 쓰고 평소 코딩은 Neon, 규모가 큰 코드 검토는 Carbon에 맡기는 식으로 모델을 나눠 쓰는 경우가 많습니다.

구글은 자체 TPU와 클라우드 인프라를 보유하고 있다는 강점도 있습니다. 한동안 Claude와 ChatGPT를 주로 쓰던 개발자들이 Gemini로 갈아탈지 고민할 만큼 성능도 좋아졌습니다. OpenAI와 Anthropic이 앞으로 어떻게 대응할지 궁금합니다.
