# 项目实机演示（GitHub Pages）

孙宇轩的嵌入式项目视频展示页，纯静态 HTML / CSS，无 JS、无外部依赖。

- **01**：FreeRTOS 多任务环境感知终端（STM32F407 + ESP32-C3 / ESP-AT + AHT20 + ST7789 + OneNET MQTT）
- **02**：车载平衡滚球运动控制系统（2026 电赛 H 题，TI MSPM0G3507 裸机控制固件，Q3–Q6 四段实机录像）

## 目录结构

```text
project-showcase/
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── style.css
    └── video/
        ├── p1-weather-clock.mp4   # 项目 1 实机录像（720×1280，H.264/AAC）
        ├── p1-weather-clock.jpg
        ├── p2-q3.mp4 / p2-q3.jpg  # 项目 2 · 第 3 问
        ├── p2-q4.mp4 / p2-q4.jpg
        ├── p2-q5.mp4 / p2-q5.jpg
        └── p2-q6.mp4 / p2-q6.jpg
```

## 线上地址

<https://doinnothin.github.io/project-showcase/>

## 修改 / 替换视频

- 改文案或替换视频：直接改 `index.html` 对应段落 / `src` / `poster`，视频文件放 `assets/video/`。
- 建议视频为 **H.264 + AAC 的 MP4**（`-movflags +faststart`），封面同名 `.jpg`。
- 本地改完后 `git add . && git commit -m "..." && git push` 即可（GitHub Pages 自动重新构建）。

## 备注

项目 2 的 Q3–Q6 视频与封面来自 `doinnothin/TI-Cup-2026-H-MSPM0` 仓库的 `docs/demo/`。
