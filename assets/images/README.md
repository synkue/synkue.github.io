# 图片资源说明 · 星鹊软件 Synkue

本目录存放网站所需的品牌与视觉资源。

## 文件清单

| 文件 | 用途 | 尺寸 / 说明 |
| --- | --- | --- |
| `hero-visual.webp` / `.jpg` | 首屏 Hero 科技主视觉（光羽灵鹊与星辰） | 1024×964，webp 优先、jpg 回退 |
| `og-cover.jpg` | 社交分享封面（OG / Twitter Card） | 1200×630 |
| `synkue-logo.png` | 品牌完整 Logo 原图（渐变蓝飞鹊 + 星辰 + 环绕轨道） | 1254×1254，透明底 |
| `synkue-mark.png` | 品牌飞鹊图形标识（导航 / 页脚 / 电子名片 / OG 封面） | 640×514，透明底，由 `synkue-logo.png` 裁切主体飞鹊 |
| `synkue-logo-transparent.png` | 完整品牌 Logo 横版组合（结构化数据 / 对外物料） | 529×154，透明底 |
| `synkue-com.png` | 官网二维码（电子名片正面） | 706×710 |
| `wx.jpg` | 微信二维码（联系区 / 电子名片） | 814×814 |
| `favicon.ico` | 浏览器标签页图标（飞鹊主体方形裁切，16/32/48/64 多尺寸） | 透明底 ICO |
| `apple-touch-icon.png` | iOS 桌面图标（深空蓝底 + 飞鹊标识） | 180×180 |

## 替换建议

- **Hero 主视觉**：替换 `hero-visual.webp` 与 `hero-visual.jpg`，保持深色背景可无缝融入首屏；OG 封面 `og-cover.jpg` 建议同步更新。
- **微信二维码**：直接覆盖 `wx.jpg`，页面与电子名片会同步生效。
- **品牌 Logo**：原图为 `synkue-logo.png`（1254×1254，透明底）；网页各处的图形标识为 `synkue-mark.png`（640×514 透明底飞鹊图形），`synkue-logo-transparent.png` 为横版组合（529×154，JSON-LD `logo` 需同步宽高）。图标的 `width` / `height` 属性需与文件尺寸保持一致。替换时同步更新 `favicon.ico` 与 `apple-touch-icon.png`。
- **Favicon**：覆盖 `favicon.ico` 与 `apple-touch-icon.png` 即可。
