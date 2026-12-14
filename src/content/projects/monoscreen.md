---
title: "컬러 화면은 잠깐만, 흑백을 잊지 않게 해주는 MonoScreen"
cover: "/images/article-covers/wellness-mono-screen.webp"
description: '잠시 컬러로 바꾼 휴대폰 화면을 자동으로 흑백으로 되돌려주는 Android 도구.'
---

도파민 디톡스를 위해 휴대폰을 흑백으로 쓰고 있습니다. 색이 없으니 휴대폰에 손이 덜 갑니다. 쇼핑이나 배달 주문을 할 때는 색을 확인하려고 잠시 컬러로 바꾸곤 하는데요. 볼일을 마치고도 흑백으로 돌려놓는 걸 잊어버려 하루 종일 컬러로 쓰는 일이 많았습니다.

매번 다시 켜는 것도 귀찮아서 MonoScreen이라는 Android 도구를 만들었습니다.

[https://github.com/kmbzn/adb-mono-screen](https://github.com/kmbzn/adb-mono-screen)

## 동작 방식

MonoScreen은 루팅 없이 Android 백그라운드에서 동작합니다. 컬러 화면이 필요할 때는 평소처럼 상단바에서 흑백 모드를 끄면 됩니다. 화면을 끄거나 잠금을 해제하면 자동으로 흑백으로 돌아옵니다.

## 설치 방법

APK를 설치하고 USB 디버깅을 켠 뒤 PC에서 다음 ADB 명령어를 한 번 실행하면 됩니다.

```sql
adb install -r app-debug.apk
adb shell pm grant com.custom.grayscaleauto android.permission.WRITE_SECURE_SETTINGS
adb shell am start -n com.custom.grayscaleauto/.MainActivity
```

APK를 직접 빌드하거나 GitHub Actions에서 내려받는 방법은 저장소의 README를 참고하면 됩니다.

저처럼 흑백 모드를 다시 켜는 걸 자주 잊는 분이라면 한 번 써보셔도 좋겠습니다.

시스템 설정을 변경하는 권한이 필요한 앱이므로 설치 전 소스 코드를 직접 확인하고 신뢰하는 기기에서만 사용해 주세요.
