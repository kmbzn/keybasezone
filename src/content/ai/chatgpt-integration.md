---
cover: "/images/article-covers/ai-chatgpt-integration.webp"
description: "달라진 점과 유저들의 반응, 그리고 내가 Claude로 갈아탄 이유"
published: "2026-12-26"
---

# ChatGPT의 Work 통합으로 인한 한도 개악, 이제 아껴 써야만 합니다

2026년 12월 14일부터 ChatGPT의 Chat과 Work 탭이 하나로 통합되었다. OpenAI 측에서는 이번 통합을 통해 사용자 경험을 단순하고 편리하게 개편했다는 입장이다.

![Chat과 Work의 통합을 알리는 ChatGPT 공식 계정의 게시물](/images/articles/chatgpt-work.webp)

*출처: X @ChatGPT*

하지만 그건 명분일 뿐이고, 실상은 채팅 세션과 Codex의 이용 한도 또한 통합되어 같이 차감되는 방식으로 업데이트되었다. 그동안 유저들이 ChatGPT Plus 요금제를 이용해 왔던 주된 이유는 채팅 세션에서 사실상 무제한으로 작업할 수 있어서 구독 요금제의 가성비가 엄청나다고 평가받았기 때문이다. 그 장점이 이번 업데이트에서 없어진 셈이니 불만이 클 수밖에 없다. 이전에는 Codex 한도를 다 써도 웹 챗봇에서 작업은 별도로 가능했었지만, 지금은 예를 들어 Codex 토큰을 다 쓰면 채팅 세션에서 이미지조차도 생성할 수 없게 된다.

커뮤니티 유저들의 반발이 거세지자 OpenAI의 Tibo Sottiaux는 [Instant는 무제한](https://community.openai.com/t/congratulations-on-solving-2-240-complaints-by-locking-the-door-a-masterclass-in-mocking-paying-customers/1435511)이라고 답해 사람들을 어이없게 했다. Instant 쓰자고 매월 구독료를 지불하는 사람이 얼마나 될까.

![Instant는 무제한이라고 답한 Tibo Sottiaux의 게시물](/images/articles/instant-unlimited.webp)

*출처: X @thsottiaux*

물론 OpenAI 측에서도 억울한 부분은 있겠다. Claude는 이전부터 통합 한도로 운영해 왔고, 이제 Astra 6.3과 같은 Claude를 뛰어넘는 모델도 제공할 수 있게 된 상황에서 수익성 악화를 타파하기 위한 불가피한 개편이라는 내부적 논의가 있었을 수도 있다. 하지만 기존에 제공했던 혜택을 빼앗는 것에 대한 사람들의 심리적 저항은 클 수밖에 없다. 또한 Astra 6.3에 대한 한도 3배 혜택은 일시적인 프로모션이 아니라 앞으로도 지속적으로 제공할 것이라고 발표하며 민심 달래기에 나선 모양이다.

Reddit 커뮤니티에서 사용자들 사이에서는 Claude로 넘어가겠다는 반응들이 보인다.

> Merging the ChatGPT and Codex limits is straight up bullshit. You just killed the only reason I stayed over Claude.\
> (ChatGPT와 Codex 한도를 합친 건 완전 헛소리다. Claude 대신 여기 남아있던 유일한 이유를 니들이 없애버렸다.)\
> *— [r/ChatGPT](https://www.reddit.com/r/ChatGPT/comments/1yo5170/merging_the_chatgpt_and_codex_limits_is_straight/)*

> Went from unlimited, introduce work mode thats limited with usage, remove the unlimited mode , now ur left with limited mode. Even a monkey can see what they are trying to do. I think ill just switch to Claude it is better with usage anyway.\
> (무제한이었다가, 한도 있는 Work 모드를 도입하더니, 무제한 모드를 없애서 결국 한도 있는 모드만 남겼다. 무슨 수작인지 원숭이도 알겠다. 어차피 사용량 면에서도 Claude가 나으니까 그냥 갈아타야겠다.)\
> *— [r/ChatGPT](https://www.reddit.com/r/ChatGPT/comments/1yley88/openai_merged_chat_and_work_usage_limits_worst/)*

> No question—Claude gets way better results than Codex in a single prompt, and on top of that, the 5-hour limit lasts way longer. Merging the two was a complete disaster.\
> (의심의 여지 없이 프롬프트 한 번으로 뽑히는 결과물은 Claude가 Codex보다 훨씬 낫고, 거기다 5시간 한도도 훨씬 오래 간다. 둘을 합쳐버린 건 완전한 재앙이다.)\
> *— [r/OpenAI](https://www.reddit.com/r/OpenAI/comments/1yf1qyn/merging_normal_chat_into_the_work_usage_limit/)*

실제로 나도 이번 개편 이후 ChatGPT Plus 구독을 해지하고 Claude Pro 요금제를 새로 구독하였다. Opus 5.6과 같은 최신 모델들을 Claude Code로 이용해 보고 있는데, 현재로서는 매우 만족스럽게 사용하고 있다. 특히 기존 Codex로 작업했었던 코드들을 일괄적으로 최적화시키는 태스크를 시켜 보고 있는데, 그 부분에서 Codex에 비해 뛰어난 점들이 많이 보인다. (Codex가 기존에 만들어놓은 스파게티 코드들을 깔끔하게 정리하는 역할 측면에서 아주 잘 수행해 주고 있다.)