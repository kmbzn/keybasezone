---
title: "한동안 외면받던 Gemini의 반격, Gemini 4 Neon"
cover: "/images/article-covers/ai-gemini-4-neon.webp"
description: "Carbon과 Neon, Hydrogen의 출시로 Gemini 4의 경쟁력이 한층 높아졌다."
---

## 한동안 외면받던 Gemini의 반격, Gemini 4 Neon

Carbon과 Neon, Hydrogen의 출시로 Gemini 4의 경쟁력이 한층 높아졌다.

얼마 전까지만 해도 개발자들 사이에서는 Claude와 ChatGPT가 양강 구도를 이루고 있었고, Gemini는 사실상 선택지에서 배제되어 있었습니다. Claude는 Fable, ChatGPT는 Astra 같은 프론티어 모델을 공격적으로 출시하는 동안, 구글은 Gemini 3.1 Pro 이후로 상위 모델 업데이트 없이 Flash만 이어가며 요금 플랜의 메리트도 떨어졌거든요. 그래서 굳이 Gemini를 쓸 이유가 없다는 반응이 대다수였는데요. 지난 10월 Argon을 시작으로 Carbon, Hydrogen, 그리고 11월 18일 Neon이 차례로 나오면서 분위기가 완전히 달라졌습니다.

### Argon이 사라진 이유

Gemini 4의 첫 모델이었던 Argon은 최근 Gemini 앱 선택 목록에서 빠졌습니다. 출시 초기에는 기대와 달리 다소 불안정했다는 평가를 받았는데요. 이후 Carbon이 최상위 모델로 자리 잡고 Neon이 주력 역할을 맡게 되면서 포지션이 애매해졌습니다. 현재 Argon은 기존 API 연동 유지 용도로만 남아 있는 상황이며, Antigravity에서도 순차적으로 목록에서 빠질 예정입니다.

### Neon의 성능과 실사용 체감

Neon은 상위 모델인 Carbon을 경량화해 실사용에 맞춘 주력 모델입니다. 전반적인 성능은 Carbon에 거의 근접한 수준이며, Artificial Analysis 종합 지능 평가에서는 Claude Opus 5.5와 GPT-6.2 Sol을 앞섰습니다. 일부 코딩 벤치마크에서는 오히려 상위 모델인 Carbon보다 높은 점수를 기록하기도 했습니다.

실사용 후기도 꽤 긍정적인데요. 몇 달째 Claude만 쓰던 개발자들이 처음으로 구글 모델로 갈아탈지 고민한다는 반응이 나오고 있으며, 코드 맥락 파악 능력이 확실히 좋아졌다는 체감 평이 많습니다.

### 모델별 API 가격

정상 API 가격 표 참조 (2026년 12월 1일 적용, 100만 토큰당)

| 모델              | 입력    | 출력    | 주요 용도          |
| --------------- | ----- | ----- | -------------- |
| Carbon          | $4    | $20   | 고난도 추론, 대규모 개발 |
| Neon            | $3    | $15   | 코딩, 문서 분석      |
| Hydrogen        | $1.50 | $7.50 | 일상적인 작업        |
| Argon           | $4    | $20   | 기존 API 서비스     |
| Claude Opus 5.5 | $4    | $20   | 코딩, 전문 업무      |

Claude Opus 5.5와 비슷한 성능을 내면서도 API 단가는 25% 저렴한 모양새입니다. 실제 개발자들 사이에서는 단순 작업은 Hydrogen, 주력 코딩은 Neon, 대규모 코드 검토는 Carbon으로 나눠 쓰는 조합을 주로 사용하고 있습니다.

구글은 다른 회사와 달리 자체 TPU와 클라우드 인프라를 직접 보유하고 있다는 점이 큰 강점인데요, 여기에 강력한 모델까지 주목받고 있는 만큼, 양강 구도로 가던 AI 시장에서 OpenAI와 Anthropic이 어떤 카드로 맞대응할지 지켜볼 만합니다.