---
title: 'vscode 아이콘을 말차색으로 바꿔보기'
cover: '/images/article-covers/vscode-matcha.webp'
description: '매일 보는 VS Code의 파란 아이콘이 지겨워서 말차색으로 바꿔봤습니다.'
published: '2026-12-12'
---

VS Code는 거의 매일 쓰는 프로그램인데요. 매일 보는 파란색 아이콘이 조금 질려서 색을 바꿔보기로 했습니다. 기존 아이콘의 모양은 그대로 두고 색만 차분한 말차색으로 바꿔보기로 했습니다.

아래 명령어는 기존 아이콘의 색을 바꿔 사용자 폴더에 저장한 뒤 VS Code가 새 아이콘을 사용하도록 설정합니다. Ubuntu GNOME 환경에서 터미널에 그대로 붙여넣으면 됩니다.

### 적용

터미널에 다음 명령어를 입력합니다. 이미지 변환에는 Python의 Pillow가 필요합니다.

```bash
mkdir -p ~/.local/share/{icons,applications} && \
python3 -c '
import os, colorsys
from PIL import Image
im = Image.open("/usr/share/pixmaps/vscode.png").convert("RGBA")
px = im.load()
for y in range(im.height):
    for x in range(im.width):
        r, g, b, a = px[x, y]
        if a:
            h, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
            nr, ng, nb = colorsys.hsv_to_rgb((h - 0.315) % 1, s * 0.48, v * 0.78)
            px[x, y] = (int(nr * 255), int(ng * 255), int(nb * 255), a)
im.save(os.path.expanduser("~/.local/share/icons/vscode-matcha.png"))
' && \
sed "s|^Icon=vscode$|Icon=$HOME/.local/share/icons/vscode-matcha.png|g" \
  /usr/share/applications/com.microsoft.VSCode.desktop \
  > ~/.local/share/applications/com.microsoft.VSCode.desktop && \
update-desktop-database ~/.local/share/applications && \
T=$(gsettings get org.gnome.desktop.interface icon-theme | tr -d "'") && \
gsettings set org.gnome.desktop.interface icon-theme Adwaita && \
gsettings set org.gnome.desktop.interface icon-theme "$T"
```

### 롤백

원래 아이콘으로 돌아가고 싶다면, 아래 명령어를 사용해 주시면 됩니다.
앞에서 생성한 아이콘과 사용자 실행 항목을 삭제하게 됩니다.

```bash
rm -f ~/.local/share/icons/vscode-matcha.png \
      ~/.local/share/applications/com.microsoft.VSCode.desktop && \
update-desktop-database ~/.local/share/applications && \
T=$(gsettings get org.gnome.desktop.interface icon-theme | tr -d "'") && \
gsettings set org.gnome.desktop.interface icon-theme Adwaita && \
gsettings set org.gnome.desktop.interface icon-theme "$T"
```