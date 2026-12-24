# 星鹊软件 Synkue · 品牌官网

> 面向定制软件研发与数字化落地的品牌门户。
> **以协同为桥，让每个想法连接现实。**（Syn 取意协同，鹊取意连接）
> **零构建、零依赖、开箱即用。**

---

## 项目特点

- **高端科技视觉**：深空蓝 Hero + AI 生成的星鹊光羽主视觉 + 玻璃数据舱 + 粒子与轨道动效
- **丰富内容布局**：Bento 服务网格、五步交付流程、技术能力矩阵、案例 Mockup、合作模式、FAQ、需求表单
- **完全响应式**：移动端优先，自适应手机 / 平板 / 桌面
- **暗黑模式**：一键切换 + 自动跟随系统偏好 + LocalStorage 记忆
- **零构建工具**：纯 HTML + Tailwind CSS（本地引入）+ 原生 JavaScript
- **GEO / SEO 就绪**：Title / Description / OG / Twitter Card、JSON-LD（Organization / WebSite / WebPage / ProfessionalService / FAQPage）、`llms.txt`、AI 爬虫友好的 `robots.txt`
- **轻量动效**：滚动入场、数字滚动、磁吸按钮、卡片微倾、Hero 粒子，尊重 `prefers-reduced-motion`

---

## 目录结构

```
synkue/
├── index.html                    主页面（全部文案与结构）
├── llms.txt                      面向大模型 / 生成式搜索引擎的站点摘要
├── robots.txt                    爬虫策略（含 AI 爬虫）
├── sitemap.xml                   站点地图
├── CNAME                         自定义域名
├── README.md                     本文档
└── assets/
    ├── css/
    │   ├── googleapis.css        本地字体样式
    │   └── style.css             站点样式（设计变量、组件、响应式）
    ├── js/
    │   ├── tailwind.js           本地 Tailwind
    │   └── main.js               交互脚本
    └── images/
        ├── hero-visual.webp/.jpg 首屏科技主视觉
        ├── og-cover.jpg          1200×630 社交分享封面
        ├── synkue-logo.png       品牌完整 Logo 原图（渐变蓝飞鹊 + 星辰，1254×1254，透明底）
        ├── synkue-mark.png       品牌飞鹊图形标识（透明底，640×514，导航 / 页脚 / 名片 / OG 封面引用）
        ├── synkue-logo-transparent.png  横版完整 Logo（529×154，结构化数据）
        ├── synkue-com.png        官网二维码
        ├── wx.jpg                微信二维码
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

### 1. 修改文案
所有可见文案集中在 `index.html` 中，各模块均有清晰注释。

### 2. 修改配色
- 设计变量位于 `assets/css/style.css` 顶部的 `:root` 与 `.dark`（`--brand`、`--accent`、`--ink`、`--bg` 等）
- Tailwind 主题色位于 `index.html` 的 `tailwind.config`

### 3. 修改联系方式
全局搜索并替换：
- 手机 / 微信：`18051738385` / `180 5173 8385`
- 邮箱：`yuxink@126.com`
- 微信二维码：替换 `assets/images/wx.jpg`
- 备案号：替换页脚中的「苏ICP备案」为真实备案号

### 4. 替换案例
案例封面为纯 CSS / SVG 程序化 Mockup，可在 `index.html` 的 `#cases` 区段直接替换为真实截图或演示链接。

### 5. 表单接入后端
当前表单校验后唤起邮件客户端发送至 `yuxink@126.com`。如需接入后端，可修改 `assets/js/main.js` 中的表单提交逻辑为 `fetch('/api/lead', ...)`。

---

## 技术栈

| 类别 | 选型 | 说明 |
| --- | --- | --- |
| 标记 | HTML5 | 语义化标签、无障碍属性 |
| 样式 | Tailwind CSS + 自定义 CSS | 本地引入，零构建 |
| 脚本 | 原生 JavaScript | 无框架 / 库依赖 |
| 字体 | Inter + Noto Sans SC | 本地加载 |
| 图标 | 内联 SVG | 零依赖、可着色 |
| 动效 | CSS Animation + IntersectionObserver + Canvas | 轻量且可降级 |

---

## 许可

本网站源码与内容归 **星鹊软件 Synkue** 所有 · © 2026
