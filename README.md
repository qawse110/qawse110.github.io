# ORBITAL INDEX

一份关于 Android、AI Agent 与移动端体验的匿名作品档案。静态页面，直出 GitHub Pages。

在线地址：[qawse110.github.io](https://qawse110.github.io/) · GitHub：[github.com/qawse110](https://github.com/qawse110)

## 这里有什么

- **暗夜轨道首屏**：预渲染的透明 AVIF / WebP 液态光晕（480–1180w 响应式），叠加三条静态 SVG 轨道与轨道节点；不依赖 WebGL 或第三方脚本。
- **四张作品档案**：每件作品都有独立的矢量场景、简介与可核对的仓库事实，链接直达对应公开仓库。长短两个版本的文案见 [WORKS.md](WORKS.md)。
- **暖白制作原则区**：三条工作线索与四项技术索引。
- **轻量交互**：移动导航对话框、滚动揭示、卡片聚光、磁吸按钮、scroll-spy，均支持键盘与 reduced-motion。
- **完整静态入口**：`404.html`、`robots.txt`、`sitemap.xml`、Open Graph 封面与 favicon。

## 本地预览

仓库没有构建步骤，也不需要安装依赖。任意静态服务器均可：

```bash
python -m http.server 4173
# 打开 http://localhost:4173/
```

## 编辑内容

- `assets/js/site-content.js` 是站点运行时的唯一内容源：修改项目、原则或技术索引，刷新即可。内容只使用公开仓库 README 可核实的事实。
- `WORKS.md` 是作品介绍文案库：每件作品包含一句话、与站点同步的短介绍、完整介绍、技术索引和仓库链接。修改站内短文时同步更新该文件。
- `assets/css/site.css` 定义颜色、字体、布局与作品矢量场景。`index.html` 内联了它的压缩副本以避免渲染阻塞请求；若改样式请同步两处（内联副本的字体与图片 URL 从文档根写起）。`404.html` 继续直接引用 `site.css`。
- `assets/js/main.js` 渲染作品卡、导航、揭示与交互。首屏光晕是 `assets/img/orbit-poster-*.avif`（WebP 回退）响应式静态图，轨道节点内联在 `index.html` 中。
- 图片位于 `assets/img/`；自托管字体与 OFL 许可位于 `assets/fonts/`。

## 可访问性与降级

- 语义化地标与标题层级、跳转链接、可见的 `:focus-visible` 焦点、对话框焦点管理。
- 系统开启 `prefers-reduced-motion: reduce` 时，所有动画与过渡关闭。
- 光晕是本地 `<picture>`：优先 AVIF，旧浏览器回退 WebP；不依赖 WebGL，也不启动 Worker。
- 所有字体、脚本、样式与图像均从本站加载；没有分析、追踪或 cookie。
- `.work`、`.approach`、`.site-footer` 设置 `content-visibility: auto` 与按视口校准的 `contain-intrinsic-size`，在浏览器可跳过渲染时提供稳定占位。

## 部署

直接推送到 `master`。GitHub Pages 从仓库根目录发布。`.nojekyll` 让资源按原样提供。

```bash
git push origin master
```

## 字体

Instrument Serif（Latin）、Manrope、JetBrains Mono 通过 `@font-face` 自托管，均采用 SIL Open Font License 1.1。许可原文见 `assets/fonts/licences/`。

## 许可

站点代码与原创视觉内容 © qawse110。所列项目的事实与名称来自对应公开仓库，项目自身许可以各仓库为准。
