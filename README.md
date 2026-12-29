# cysekeen.github.io

cysekeen 的个人学习博客：**CSAPP / Pwn 笔记、AI 使用心得与提示词工作流实验记录**。

- 在线地址：https://cysekeen.github.io/
- 托管方式：**GitHub Pages**（`main` 分支根目录，纯静态 HTML/CSS/JS，含 `.nojekyll`，无需 GitHub Actions 构建）
- 首篇文章：[提示词越乱反而越好？拆解 xQc 的「咆哮编程」与那条 B 站视频后，我重新理解了提示词](https://cysekeen.github.io/posts/xqc-messy-prompts/)

## 目录结构

```text
index.html                              # 首页（文章列表、标签筛选、搜索）
about/index.html                        # 关于页
posts/xqc-messy-prompts/index.html      # 第一篇博客（网页版，含目录、一键复制提示词）
posts/xqc-messy-prompts/article.md      # 第一篇博客（Markdown 源稿，方便同步到看雪/知乎）
assets/style.css                        # 全站样式（浅色/深色模式）
assets/site.js                          # 主题切换、目录高亮、复制按钮、首页筛选
assets/favicon.svg                      # 图标
feed.xml / sitemap.xml                  # RSS 订阅与站点地图
.nojekyll                               # 关闭 Jekyll，直接静态托管
```

## 以后怎么更新文章

### 最简单的零命令行方式（GitHub 网页直接改）
1. 要修改已有文章：在 GitHub 上打开对应的 `index.html` 或编辑 `posts/<slug>/article.md` 源稿。
2. 要发新文章：在仓库页面点 **Add file → Create new file**，路径填 `posts/你的新文章英文slug/index.html`（可参照第一篇的结构复制修改），然后在 `index.html` 的文章列表里加一张卡片即可。

### 本地 Git 方式（以后在电脑安装 Git 后）
克隆仓库到本地编辑，提交后 `git push`，GitHub Pages 会在几十秒内自动更新。
