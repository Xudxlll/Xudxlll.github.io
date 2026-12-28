# 徐嘉皓 (Jiahao Xu) — 个人学术主页

托管于 GitHub Pages 的单页中英双语学术简历主页（默认中文，支持右上角一键切换英文）。

- 在线地址：`https://xudxlll.github.io/`
- 架构：纯静态 HTML / CSS / JavaScript（零外部依赖，国内及海外访问均快速稳定）

## 如何更新内容

- **修改文字与经历**：直接编辑 `assets/js/content.js` 中的 `zh`（中文）与 `en`（英文）内容块即可。
- **更换头像或配图**：替换 `assets/images/avatar.jpg` 或 `assets/images/proj-*.svg`。
- **本地预览**：
  ```bash
  python3 -m http.server 8000
  ```
  浏览器打开 `http://localhost:8000`。
- **推送更新**：
  ```bash
  git add .
  git commit -m "Update homepage content"
  git push
  ```
