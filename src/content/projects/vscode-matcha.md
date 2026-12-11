---
title: 'vscode 아이콘을 말차색으로 바꿔보기'
cover: '/images/article-covers/os-no-animation.webp'
description: 'VS Code 아이콘을 말차색으로 바꾸고 원래대로 되돌리는 방법입니다.'
published: '2026-12-12'
---

### 적용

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

```bash
rm -f ~/.local/share/icons/vscode-matcha.png \
      ~/.local/share/applications/com.microsoft.VSCode.desktop && \
update-desktop-database ~/.local/share/applications && \
T=$(gsettings get org.gnome.desktop.interface icon-theme | tr -d "'") && \
gsettings set org.gnome.desktop.interface icon-theme Adwaita && \
gsettings set org.gnome.desktop.interface icon-theme "$T"
```
