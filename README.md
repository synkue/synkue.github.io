# 星鹊软件 SYNKUE · 品牌官网

> 面向定制软件研发与数字化落地的品牌门户。
> **协同创造价值，连接无限可能。** / **Better Together. Beyond Possibilities.**
> Synergy × Connection —— Syn 取意协同，鹊取意连接（鹊桥）。
> **零构建、零依赖、开箱即用。**

---

## 项目特点

- **品牌理念驱动**：Synergy（协同）× Connection（连接），包含品牌理念、核心价值、愿景与品牌故事
- **中英文双语切换**：右上角一键切换 ZH / EN，全站文案、表单提示、电子名片与 Meta 信息同步切换，LocalStorage 记忆
- **高端科技视觉**：科技蓝 / 深蓝 / 白色为主色，独立喜鹊图形 Logo + 轻量连接节点视觉，克制留白
- **丰富内容布局**：Bento 服务网格、五步交付流程、技术能力矩阵、案例 Mockup、合作模式、FAQ、需求表单、电子名片（科技感双面设计，支持导出高清 PNG）
- **完全响应式**：移动端优先，自适应手机 / 平板 / 桌面
- **暗黑模式**：一键切换 + 自动跟随系统偏好 + LocalStorage 记忆
- **零构建工具**：纯 HTML + 原生 CSS + 原生 JavaScript
- **GEO / SEO 就绪**：Title / Description / OG / Twitter Card、JSON-LD（Organization / WebSite / WebPage / ProfessionalService / FAQPage）、`llms.txt`、AI 爬虫友好的 `robots.txt`
- **轻量动效**：滚动入场、数字滚动、克制连接节点背景，尊重 `prefers-reduced-motion`

---

## 目录结构

```
synkue/
├── index.html                    主页面（语义化结构，内嵌中文默认文案 + i18n 标记）
├── llms.txt                      面向大模型 / 生成式搜索引擎的站点摘要
├── robots.txt                    爬虫策略（含 AI 爬虫）
├── sitemap.xml                   站点地图
├── CNAME                         自定义域名
├── README.md                     本文档
└── assets/
    ├── css/
    │   ├── googleapis.css        本地字体样式（Inter / Noto Sans SC）
    │   └── style.css             站点样式（设计变量、组件、响应式、动效降级）
    ├── js/
    │   ├── i18n.js               中英文切换（英文词典 + 文案 / 属性切换 + 记忆）
    │   ├── main.js               交互脚本（导航、主题、表单、FAQ、名片弹窗等）
    │   └── card-export.js        电子名片高清 PNG 导出（纯 Canvas 绘制）
    └── images/
        ├── synkue-mark.png       喜鹊图形标识（透明底，导航 / Hero / 页脚 / 名片引用）
        ├── synkue-logo-transparent.png  横版完整 Logo（结构化数据）
        ├── synkue-com.png        官网二维码
        ├── wx.jpg                微信二维码
        ├── hero-visual.webp/.jpg 历史主视觉（保留备用）
        ├── og-cover.jpg          1200×630 社交分享封面
        ├── favicon.ico / apple-touch-icon.png
        └── README.md             图片资源说明
```

---

## 本地预览

```bash
# 方式 1：Python
python -m http.server 8000
# 访问 http://localhost:8000

# 方式 2：Node.js
npx serve .
```

也可直接双击 `index.html` 预览（部分浏览器对 `file://` 字体加载有限制，建议本地服务器）。

---

## 部署上线

纯静态站点，可部署到 GitHub Pages / Vercel / Netlify，或上传至国内云服务器 / 虚拟主机 / OSS / COS。

- **GitHub Pages**：`Settings → Pages → Deploy from a branch → main / (root)`，仓库已包含 `.github/workflows/static.yml`
- **自定义域名**：已通过 `CNAME` 指向 `www.synkue.com`
- **国内托管**：上线前需完成 ICP 备案，并在页脚替换真实备案号

---

## 自定义指南

### 1. 修改中文文案
中文默认文案直接写在 `index.html` 中，对应元素带有 `data-i18n` / `data-i18n-html` / `data-i18n-attr` 标记。

### 2. 修改英文文案
英文词典位于 `assets/js/i18n.js` 的 `EN` 对象中，键名与 `index.html` 中的 `data-i18n*` 一一对应。修改后可在浏览器控制台运行以下脚本检查覆盖情况：

```js
Array.from(document.querySelectorAll('[data-i18n],[data-i18n-html]'))
  .map(el => el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html'))
  .filter(k => !(k in SYNKUE_I18N.en));
```

### 3. 修改配色
- 设计变量位于 `assets/css/style.css` 顶部的 `:root` 与 `.dark`（`--brand`、`--accent`、`--ink`、`--bg` 等）

### 4. 修改联系方式
全局搜索并替换：
- 手机 / 微信：`18051738385` / `180 5173 8385`
- 邮箱：`yuxink@126.com`
- 微信二维码：替换 `assets/images/wx.jpg`
- 备案号：替换页脚中的「苏ICP备案」为真实备案号

### 5. 替换案例
案例封面为纯 CSS / SVG 程序化 Mockup，可在 `index.html` 的 `#cases` 区段直接替换为真实截图或演示链接，并同步更新 `assets/js/i18n.js` 中的英文。

### 6. 表单接入后端
当前表单校验后唤起邮件客户端发送至 `yuxink@126.com`。如需接入后端，可修改 `assets/js/main.js` 中的表单提交逻辑为 `fetch('/api/lead', ...)`。

### 7. 语言切换
点击导航栏的 `EN / 中文` 按钮即可切换，选择会写入 `localStorage('synkue-lang')`；同时在 `<html lang>`、`document.title` 与 Meta 描述上同步语言。

---

## 技术栈

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 标记 | HTML5 | 语义化标签、无障碍属性 |
| 样式 | 原生 CSS | 设计变量、响应式、零构建 |
| 脚本 | 原生 JavaScript | 无框架 / 库依赖 |
| 字体 | Inter + Noto Sans SC | 本地样式文件加载 |
| 图标 | 内联 SVG | 零依赖、可着色 |
| 动效 | CSS Animation + IntersectionObserver + Canvas | 轻量且可降级 |
| 国际化 | 原生 JS 词典（`assets/js/i18n.js`） | ZH / EN 全站切换 |

---

## 许可

本网站源码与内容归 **星鹊软件 SYNKUE** 所有 · Copyright © 2026 SYNKUE. All Rights Reserved.
