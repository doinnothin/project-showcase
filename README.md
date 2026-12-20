# 嵌入式项目实机演示（GitHub Pages）

孙宇轩的嵌入式项目视频展示页：

- **Project 01**：FreeRTOS 多任务环境感知终端（STM32F407 + ESP32-C3 / ESP-AT + AHT20 + ST7789 + OneNET MQTT）
- **Project 02**：车载平衡滚球运动控制系统（2026 电赛 H 题，TI MSPM0G3507 裸机控制固件）—— Q3–Q6 四段实机录像全部内嵌在页面中直接播放（无需跳转）

纯静态 HTML / CSS / JS，无外部 CDN 与构建步骤，直接丢进 GitHub Pages 即可。

## 目录结构

```text
project-showcase/
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── style.css
    ├── app.js
    └── video/
        ├── p1-weather-clock.mp4   # 项目 1 实机录像（720×1280，H.264/AAC）
        ├── p1-weather-clock.jpg   # 项目 1 封面
        ├── p2-q3.mp4 / p2-q3.jpg  # 项目 2 · 第 3 问
        ├── p2-q4.mp4 / p2-q4.jpg  # 项目 2 · 第 4 问
        ├── p2-q5.mp4 / p2-q5.jpg  # 项目 2 · 第 5 问
        └── p2-q6.mp4 / p2-q6.jpg  # 项目 2 · 第 6 问
```

## 部署到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `project-showcase`；
2. 在本目录执行：
   ```bash
   git init
   git add .
   git commit -m "Add embedded project demo showcase"
   git branch -M main
   git remote add origin https://github.com/doinnothin/project-showcase.git
   git push -u origin main
   ```
3. 仓库 **Settings → Pages → Build and deployment**：Source 选 `Deploy from a branch`，Branch 选 `main` / `(root)`，Save；
4. 等 1–2 分钟，访问 `https://doinnothin.github.io/project-showcase/`。

> 如果仓库名直接叫 `doinnothin.github.io`，则访问 `https://doinnothin.github.io/`。

## 替换 / 新增视频

- 视频文件放在 `assets/video/`，页面里直接引用；替换同名文件即可生效。
- 建议统一为 **H.264 + AAC 的 MP4**（`-movflags +faststart`），浏览器兼容性最好；封面用同名的 `.jpg`。
- 项目 2 的 Q3–Q6 四段视频直接写在 `index.html` 的 `.q-grid` 里（每张 `.q-card` 一个 `<video>`），改文案/换视频直接改对应 card 的 `poster` / `src` 或 `<p>`。
- 项目 1 视频来自原始竖屏录像（720×1280，HEVC），已转码为 H.264：
  ```bash
  ffmpeg -i input.mp4 -vf "scale=720:1280:flags=lanczos,format=yuv420p" \
    -c:v libx264 -preset slow -crf 23 -profile:v high -level 4.0 -movflags +faststart \
    -c:a aac -b:a 96k p1-weather-clock.mp4
  ```

## 备注

- 项目 2 的 Q3–Q6 视频与封面来自 `doinnothin/TI-Cup-2026-H-MSPM0` 仓库的 `docs/demo/`。
- 页面不开源依赖：没有外部字体/脚本，离线双击 `index.html` 也能预览（视频用相对路径）。
