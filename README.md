# cysekeen.github.io

cysekeen 的个人学习博客：**CSAPP / Pwn 笔记、AI 使用心得与提示词工作流实验记录**。

- 在线地址：https://cysekeen.github.io/
- 托管方式：**GitHub Pages**（`main` 分支根目录，纯静态 HTML/CSS/JS，含 `.nojekyll`，无需 GitHub Actions 构建）
- 首篇文章：[提示词越乱反而越好？拆解 xQc 的「咆哮编程」与那条 B 站视频后，我重新理解了提示词](https://cysekeen.github.io/posts/xqc-messy-prompts/)

## 目录结构

```text
index.html                              # 首页（文章列表、标签筛选、搜索）
about/index.html                        # 关于页
videos/index.html                       # 「影像记录」视频栏目首页
videos/2026-annual-summary/             # 2026 年度切片视频播放页与本地同步媒体文件
posts/xqc-messy-prompts/index.html      # 第 001 篇博客（网页版，含目录、一键复制提示词）
posts/seven-ai-prompts-verified/index.html # 第 002 篇博客（7 条提示词逐条核对）

assets/style.css                        # 全站样式（浅色/深色模式）
assets/site.js                          # 主题切换、目录高亮、复制按钮、首页筛选
assets/skins.css / skins.js             # 首页与关于页的界面风格切换（原方案 / 终端 / 手帖）
assets/favicon.svg                      # 图标
feed.xml / sitemap.xml                  # RSS 订阅与站点地图
.nojekyll                               # 关闭 Jekyll，直接静态托管
```

## 以后怎么更新文章

### 本地 Git + SSH 方式（已配置）
- 私有源稿目录（不上传公网）：`D:\deskbox\文档\个人博客源码\`，内含 `src_md/`、`about.md`、`meta.json`、`build_site.py`（该目录另有纯本地 git 快照，无远程仓库）。
- 公开 Git 工作仓库（只放生成的静态网页）：`D:\deskbox\文档\cysekeen.github.io\`，通过 SSH `git@github.com:cysekeen/cysekeen.github.io.git` 推送。
- Git 可执行文件位于 `D:\tools\Git\`（PortableGit，已加入用户 PATH）。
- 更新流程：
  1. 修改 `src_md/` 里的 Markdown 源稿或 `about.md` / `meta.json`。
  2. 运行 `python build_site.py` 重新生成 `dist/`（源稿 `.md` 不会写入 `dist/`，不会公开）。
  3. 将 `dist/` 中的文件同步到 `D:\deskbox\文档\cysekeen.github.io\`（注意不要删除仓库中 `dist/` 未包含的公开文件，先检查 `git status`）。
  4. 在该仓库目录执行 `git add -A && git commit -m "更新说明" && git push`，GitHub Pages 约 1 分钟内自动发布。
