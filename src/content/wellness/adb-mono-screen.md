---
title: "컬러 화면은 잠깐만, 흑백을 잊지 않게 해주는 MonoScreen"
cover: "/images/article-covers/wellness-mono-screen.webp"
description: '도파민 디톡스를 위해 휴대폰을 흑백으로 쓰다가 잠깐 켠 컬러 화면을 자동으로 되돌리는 Android 도구를 소개한다.'
---

도파민 디톡스를 위해 휴대폰을 흑백 모드로 쓰면 시각적 자극이 줄어 손이 덜 가게 됩니다. 그런데 쇼핑이나 배달 주문을 할 때는 색을 확인해야 해서 잠시 컬러로 바꾸게 되는데요, 정작 용무를 마치고 원래대로 되돌리는 걸 잊은 채 하루를 넘기기 일쑤입니다. 매번 기억해서 일일이 다시 켜는 일이 생각보다 번거로웠습니다. 그래서 잠깐 풀어둔 흑백 설정을 자동으로 복구하는 Android 도구인 MonoScreen을 만들었습니다.

*[https://github.com/kmbzn/adb-mono-screen](https://github.com/kmbzn/adb-mono-screen)*

### 동작 방식

MonoScreen은 별도의 루팅 없이 Android 백그라운드에서 가볍게 동작합니다. 평소에는 흑백으로 쓰다가 컬러가 필요할 때만 상단바에서 수동으로 끄면 되는데요, 이후 화면을 끄거나 잠금을 해제하면 흑백 모드가 자동으로 다시 켜집니다.

### 설치 방법

Android 시스템 설정을 변경해야 하므로, APK를 설치한 뒤 USB 디버깅이 켜진 PC에서 아래 ADB 명령어를 한 번 실행해 주시면 됩니다.

```bash
adb install -r app-debug.apk
adb shell pm grant com.custom.grayscaleauto android.permission.WRITE_SECURE_SETTINGS
adb shell am start -n com.custom.grayscaleauto/.MainActivity
```

APK를 직접 빌드하거나 GitHub Actions에서 내려받는 방법은 저장소의 README를 참고하시면 됩니다.

매번 의지력으로 습관을 지키려 애쓰기보다, 잊어버려도 원래 설정으로 돌아오는 구조를 만들어 두는 편이 훨씬 현실적입니다. 컬러 화면을 잠깐 썼다가 다시 켜는 걸 자꾸 놓치고 계셨다면 한 번 활용해 보셔도 좋겠습니다.

> 시스템 설정을 변경하는 권한이 필요하므로, 설치 전에 소스 코드를 직접 확인하고 본인이 신뢰하는 기기에서만 사용하시기 바랍니다.
