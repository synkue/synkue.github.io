/* =====================================================================
 * 星鹊软件 SYNKUE · 电子名片高清 PNG 导出
 * - 纯 Canvas 2D 绘制（无第三方依赖），输出 2× 高清图片
 * - 支持：正面 / 反面 / 双面合图
 * ===================================================================== */
(function () {
  'use strict';

  var i18n = window.SYNKUE_I18N || { t: function (k, f) { return f; }, getLang: function () { return 'zh'; } };
  var FONT = "'Inter', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif";
  var MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  var W = 840, H = 500, SCALE = 2;
  var RADIUS = 26;
  var PAD = 34;

  var C = {
    blue: '#004cca',
    cyan: '#7cc4ff',
    accent: '#5cb4ff',
    ink: '#05122b',
    ink2: '#16376e',
    ink3: '#1c4a9a',
    muted: '#4a6ea8'
  };

  function T(key, fallback) {
    var f = typeof fallback === 'string' ? fallback : '';
    return i18n && typeof i18n.t === 'function' ? i18n.t(key, f) : f;
  }

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function setFont(ctx, weight, size, family) {
    ctx.font = weight + ' ' + size + 'px ' + (family || FONT);
  }

  function measureSpaced(ctx, text, sp) {
    var w = 0;
    for (var i = 0; i < text.length; i++) {
      w += ctx.measureText(text[i]).width + (i < text.length - 1 ? sp : 0);
    }
    return w;
  }

  function drawSpaced(ctx, text, x, y, sp, align) {
    var total = measureSpaced(ctx, text, sp);
    var cx = align === 'right' ? x - total : align === 'center' ? x - total / 2 : x;
    ctx.textAlign = 'left';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      ctx.fillText(ch, cx, y);
      cx += ctx.measureText(ch).width + sp;
    }
    return total;
  }

  function drawContained(ctx, img, x, y, w, h) {
    if (!img) return;
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var s = Math.min(w / iw, h / ih);
    var dw = iw * s, dh = ih * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawGrid(ctx, color, step) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var x = step; x < W; x += step) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
    for (var y = step; y < H; y += step) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
    ctx.stroke();
    ctx.restore();
  }

  function radialGlow(ctx, cx, cy, r, stops) {
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawCorners(ctx, color, inset, len, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'square';
    var pts = [
      [inset, inset, 1, 1],
      [W - inset, inset, -1, 1],
      [inset, H - inset, 1, -1],
      [W - inset, H - inset, -1, -1]
    ];
    pts.forEach(function (p) {
      ctx.beginPath();
      ctx.moveTo(p[0] + p[2] * len, p[1]);
      ctx.lineTo(p[0], p[1]);
      ctx.lineTo(p[0], p[1] + p[3] * len);
      ctx.stroke();
    });
    ctx.restore();
  }

  var NET_NODES = [
    [612, 96, 2.2], [676, 62, 3.4], [742, 92, 2.6], [704, 148, 2.2], [640, 140, 2.6]
  ];
  var NET_EDGES = [
    [612, 96, 676, 62], [676, 62, 742, 92], [742, 92, 704, 148], [704, 148, 640, 140],
    [640, 140, 612, 96], [676, 62, 704, 148], [742, 92, 704, 148], [640, 140, 704, 148]
  ];
  var BACK_NODES = [
    [560, 64, 2.2], [620, 44, 3.2], [676, 84, 2.4], [604, 128, 2.4], [646, 146, 2]
  ];
  var BACK_EDGES = [
    [560, 64, 620, 44], [620, 44, 676, 84], [676, 84, 604, 128], [604, 128, 560, 64],
    [620, 44, 604, 128], [676, 84, 604, 128], [560, 64, 646, 146], [646, 146, 604, 128]
  ];

  function drawNetwork(ctx, nodes, edges, stroke, fill) {
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    edges.forEach(function (e) { ctx.moveTo(e[0], e[1]); ctx.lineTo(e[2], e[3]); });
    ctx.stroke();
    ctx.fillStyle = fill;
    nodes.forEach(function (n) {
      ctx.beginPath();
      ctx.arc(n[0], n[1], n[2], 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  var ICONS = {
    phone: new Path2D('M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'),
    mail: new Path2D('M4.5 6.5h15a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2z M2.5 8.5l9.5 6.2 9.5-6.2'),
    globe: new Path2D('M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0z M2.5 12h19 M12 2.5a15 15 0 0 1 4 9.5 15 15 0 0 1-4 9.5 15 15 0 0 1-4-9.5 15 15 0 0 1 4-9.5z'),
    link: new Path2D('M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71')
  };

  function drawIcon(ctx, name, cx, cy, size) {
    var p = ICONS[name];
    if (!p) return;
    var s = size / 24;
    ctx.save();
    ctx.translate(cx - size / 2, cy - size / 2);
    ctx.scale(s, s);
    ctx.strokeStyle = C.blue;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(p);
    ctx.restore();
  }

  function dot(ctx, x, y, r, color, glow) {
    ctx.save();
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ------------------------- 正面 ------------------------- */
  function drawFrontContent(ctx, assets) {
    // 背景
    var bg = ctx.createLinearGradient(0, 0, W * 0.85, H);
    bg.addColorStop(0, '#0a2a63');
    bg.addColorStop(0.6, '#05122b');
    bg.addColorStop(1, '#04101f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    radialGlow(ctx, W, 0, W * 0.66, [[0, 'rgba(37,157,254,.34)'], [0.55, 'rgba(37,157,254,.1)'], [1, 'rgba(37,157,254,0)']]);
    radialGlow(ctx, 0, H, W * 0.45, [[0, 'rgba(37,157,254,.16)'], [1, 'rgba(37,157,254,0)']]);

    drawGrid(ctx, 'rgba(124,196,255,.08)', 44);
    drawNetwork(ctx, NET_NODES, NET_EDGES, 'rgba(124,196,255,.32)', '#7cc4ff');
    drawCorners(ctx, 'rgba(124,196,255,.55)', 14, 26, 2.2);

    // 品牌头部
    var logoH = 63, logoW = assets.mark ? logoH * ((assets.mark.naturalWidth || 640) / (assets.mark.naturalHeight || 514)) : logoH * 1.245;
    if (assets.mark) ctx.drawImage(assets.mark, PAD, 30, logoW, logoH);
    var textX = PAD + logoW + 14;

    setFont(ctx, 700, 31);
    ctx.fillStyle = '#ffffff';
    drawSpaced(ctx, T('nav.brandZh', '星鹊软件'), textX, 58, 31 * 0.06);

    setFont(ctx, 700, 16.4);
    ctx.fillStyle = 'rgba(121,187,255,.85)';
    drawSpaced(ctx, 'SYNKUE', textX + 1, 88, 16.4 * 0.3);

    // 右上角标签
    setFont(ctx, 700, 13.4);
    var chipText = 'DIGITAL CARD', chipSp = 13.4 * 0.16;
    var chipTextW = measureSpaced(ctx, chipText, chipSp);
    var chipW = 15 + 5.4 + 5.4 + chipTextW + 15;
    var chipH = 34, chipX = W - PAD - chipW, chipY = 30 + (63 - chipH) / 2;
    roundRect(ctx, chipX, chipY, chipW, chipH, chipH / 2);
    ctx.fillStyle = 'rgba(37,157,254,.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(124,196,255,.35)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    dot(ctx, chipX + 15 + 2.7, chipY + chipH / 2, 2.7, C.accent, 8);
    ctx.fillStyle = '#9fd2ff';
    ctx.textAlign = 'left';
    drawSpaced(ctx, chipText, chipX + 15 + 5.4 + 5.4, chipY + chipH / 2 + 4.9, chipSp);

    // 页脚基线
    var footTop = 428;
    var footGrad = ctx.createLinearGradient(PAD, 0, W - PAD, 0);
    footGrad.addColorStop(0, 'rgba(124,196,255,.45)');
    footGrad.addColorStop(0.62, 'rgba(124,196,255,.1)');
    footGrad.addColorStop(1, 'rgba(124,196,255,0)');
    ctx.fillStyle = footGrad;
    ctx.fillRect(PAD, footTop, W - PAD * 2, 1.2);

    // 中间主区域垂直中心
    var mainCenter = (93 + footTop) / 2;

    // 愿景文案
    var lines = T('card.visionHtml', '协同创造价值<br />连接无限可能')
      .split(/<br\s*\/?>/i)
      .map(function (s) { return s.replace(/<[^>]+>/g, '').trim(); })
      .filter(Boolean);
    var kickerH = 19.4, kickerGap = 12, lineH = 25.2 * 1.75;
    var visionH = kickerH + kickerGap + lines.length * lineH;
    var visionTop = mainCenter - visionH / 2;
    var visionX = PAD + 1 + 12;

    ctx.fillStyle = 'rgba(121,187,255,.42)';
    ctx.fillRect(PAD, visionTop, 1.2, visionH);

    // kicker
    setFont(ctx, 700, 13.9);
    var kickerSp = 13.9 * 0.2;
    dot(ctx, visionX + 3.6, visionTop + kickerH / 2, 3.6, C.accent, 8);
    ctx.fillStyle = C.cyan;
    drawSpaced(ctx, 'SYNERGY × CONNECTION', visionX + 7.2 + 9, visionTop + kickerH / 2 + 4.9, kickerSp);

    // 愿景正文
    setFont(ctx, 500, 25.2);
    ctx.fillStyle = 'rgba(255,255,255,.96)';
    lines.forEach(function (line, i) {
      var boxTop = visionTop + kickerH + kickerGap + i * lineH;
      drawSpaced(ctx, line, visionX, boxTop + lineH * 0.75, 25.2 * 0.04);
    });

    // 右侧官网二维码（单元格宽度随文字宽度自适应，整体右对齐，与 DOM 一致）
    var qrSize = 128.5, qrPadTop = 9, qrLineH = 16.4 * 1.6;
    var qrBlockH = qrSize + qrPadTop + qrLineH;
    var capText = T('card.qrFront', '官网 · 扫码访问'), capSp = 16.4 * 0.1;
    setFont(ctx, 400, 16.4);
    var capW = measureSpaced(ctx, capText, capSp);
    var cellW = Math.max(qrSize, capW);
    var cellRight = W - PAD, cellLeft = cellRight - cellW;
    var qrX = cellLeft + (cellW - qrSize) / 2;
    var qrY = mainCenter - qrBlockH / 2;
    roundRect(ctx, qrX, qrY, qrSize, qrSize, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    drawContained(ctx, assets.siteQr, qrX + 6.2, qrY + 6.2, qrSize - 12.4, qrSize - 12.4);

    // 二维码外框科技角标
    ctx.save();
    ctx.strokeStyle = 'rgba(124,196,255,.72)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'square';
    var tickIn = 7.7, tickLen = 15;
    ctx.beginPath();
    ctx.moveTo(qrX - tickIn + tickLen, qrY - tickIn); ctx.lineTo(qrX - tickIn, qrY - tickIn); ctx.lineTo(qrX - tickIn, qrY - tickIn + tickLen);
    ctx.moveTo(qrX + qrSize + tickIn - tickLen, qrY + qrSize + tickIn); ctx.lineTo(qrX + qrSize + tickIn, qrY + qrSize + tickIn); ctx.lineTo(qrX + qrSize + tickIn, qrY + qrSize + tickIn - tickLen);
    ctx.stroke();
    ctx.restore();

    setFont(ctx, 400, 16.4);
    ctx.fillStyle = '#a9cbec';
    drawSpaced(ctx, capText, cellLeft + cellW / 2, qrY + qrSize + qrPadTop + 19, capSp, 'center');

    // 页脚
    setFont(ctx, 500, 17.5);
    ctx.fillStyle = 'rgba(255,255,255,.62)';
    drawSpaced(ctx, T('card.services', '网站 / 小程序 / 系统 / AI / 外包'), PAD, 463.5, 17.5 * 0.1);

    setFont(ctx, 700, 18);
    ctx.fillStyle = C.cyan;
    drawSpaced(ctx, 'www.synkue.com', W - PAD, 463.5, 18 * 0.14, 'right');
  }

  /* ------------------------- 反面 ------------------------- */
  function drawBackContent(ctx, assets) {
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#f5f9ff');
    bg.addColorStop(1, '#e8f1ff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    radialGlow(ctx, 0, 0, W * 0.5, [[0, 'rgba(37,157,254,.16)'], [1, 'rgba(37,157,254,0)']]);
    radialGlow(ctx, W, H, W * 0.45, [[0, 'rgba(0,76,202,.1)'], [1, 'rgba(0,76,202,0)']]);

    drawGrid(ctx, 'rgba(0,76,202,.06)', 44);

    // 二维码外圈科技环
    var mainTop = 30, stripTop = 431.2, stripGap = 14;
    var mainBottom = stripTop - stripGap;
    var mainCenter = (mainTop + mainBottom) / 2;
    var qrSize = 128.5;
    var qrTextGap = 9, qrLineH = 16.4 * 1.6;
    var qrBlockH = qrSize + qrTextGap + qrLineH;
    var backCapText = T('card.qrBack', '微信 · 扫码添加'), backCapSp = 16.4 * 0.1;
    setFont(ctx, 400, 16.4);
    var backCapW = measureSpaced(ctx, backCapText, backCapSp);
    var cellW = Math.max(qrSize, backCapW);
    var qrX = W - PAD - cellW + (cellW - qrSize) / 2;
    var qrY = mainCenter - qrBlockH / 2;
    var qrCx = W - PAD - cellW / 2, qrCy = qrY + qrSize / 2;

    ctx.save();
    ctx.strokeStyle = 'rgba(0,76,202,.22)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 10]);
    ctx.beginPath(); ctx.arc(qrCx, qrCy, 97.5, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(0,76,202,.1)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(qrCx, qrCy, 83, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    drawNetwork(ctx, BACK_NODES, BACK_EDGES, 'rgba(0,76,202,.26)', '#004cca');
    drawCorners(ctx, 'rgba(0,76,202,.38)', 14, 26, 2.2);

    // 信息区：与 DOM 一致，在主体区域垂直居中
    var infoX = PAD;
    var brandLogoS = 50, brandLogoW = assets.mark ? brandLogoS * ((assets.mark.naturalWidth || 640) / (assets.mark.naturalHeight || 514)) : brandLogoS * 1.245;
    var brandGap = 7.2, brandPadBottom = 11.6;

    // 先测量各块高度
    var brandRowH = brandLogoS;
    var brandBlockH = brandRowH + brandPadBottom + 1;
    var gap = 14.1;
    var nameSize = 36, nameLineH = nameSize * 1.1;
    var titleSize = 20, titleMargin = 6.4, titleLineH = titleSize * 1.6;
    var personH = nameLineH + titleMargin + titleLineH;
    var cSize = 20.6, cLineH = cSize * 1.6, cGap = 10.3, cMargin = 3.85;
    var contactsH = 4 * cLineH + 3 * cGap + cMargin;
    var infoH = brandBlockH + gap + personH + gap + contactsH;
    var infoTop = mainTop + (mainBottom - mainTop - infoH) / 2;

    // 品牌行
    if (assets.mark) ctx.drawImage(assets.mark, infoX, infoTop, brandLogoW, brandLogoS);
    var brandRowCenter = infoTop + brandRowH / 2;
    var zx = infoX + brandLogoW + brandGap;
    setFont(ctx, 800, 28.3);
    var zhSp = 28.3 * 0.08;
    var zhW = measureSpaced(ctx, T('nav.brandZh', '星鹊软件'), zhSp);
    ctx.fillStyle = C.blue;
    drawSpaced(ctx, T('nav.brandZh', '星鹊软件'), zx, brandRowCenter + 10.2, zhSp);

    setFont(ctx, 700, 15.9);
    var enSp = 15.9 * 0.28;
    var enW = measureSpaced(ctx, 'SYNKUE', enSp);
    drawSpaced(ctx, 'SYNKUE', zx + zhW + brandGap, brandRowCenter + 10.2, enSp);

    var brandRowW = brandLogoW + brandGap + zhW + brandGap + enW;
    var underlineY = infoTop + brandRowH + brandPadBottom;

    // 姓名 / 职位
    var nameTop = infoTop + brandBlockH + gap;
    setFont(ctx, 700, nameSize);
    ctx.fillStyle = C.ink;
    drawSpaced(ctx, T('card.person', '于 鑫'), infoX, nameTop + nameLineH * 0.84, nameSize * 0.1);

    var titleTop = nameTop + nameLineH + titleMargin;
    setFont(ctx, 500, titleSize);
    ctx.fillStyle = C.ink3;
    var titleSp = titleSize * 0.05;
    drawSpaced(ctx, T('card.role', '创始人 · 全栈工程师'), infoX, titleTop + titleLineH * 0.72, titleSp);

    // 联系方式
    var contactsTop = titleTop + titleLineH + gap + cMargin;
    var rows = [
      { icon: 'phone', text: '180 5173 8385', tag: T('card.wechatSame', '微信同号') },
      { icon: 'mail', text: 'yuxink@126.com' },
      { icon: 'globe', text: T('card.scope', '全国 · 远程协作') },
      { icon: 'link', text: 'www.synkue.com' }
    ];
    var iconSize = 23.2, cGapX = 10.3;
    var contactsW = 0;
    rows.forEach(function (row, i) {
      var centerY = contactsTop + i * (cLineH + cGap) + cLineH / 2;
      drawIcon(ctx, row.icon, infoX + iconSize / 2, centerY, iconSize);
      setFont(ctx, 500, cSize);
      ctx.fillStyle = C.ink2;
      var tx = infoX + iconSize + cGapX;
      var tw = measureSpaced(ctx, row.text, 0);
      drawSpaced(ctx, row.text, tx, centerY + cSize * 0.36, 0);
      var rw = iconSize + cGapX + tw;
      if (row.tag) {
        var tagSize = 15.9, tagPad = 9, tagGap = 9;
        setFont(ctx, 400, tagSize);
        var tagW = measureSpaced(ctx, row.tag, 0);
        var tagX = tx + tw + cGapX;
        ctx.fillStyle = 'rgba(0,76,202,.25)';
        ctx.fillRect(tagX + 0.5, centerY - tagSize * 0.62, 1.2, tagSize * 1.24);
        setFont(ctx, 400, tagSize);
        ctx.fillStyle = C.muted;
        drawSpaced(ctx, row.tag, tagX + tagPad, centerY + tagSize * 0.36, 0);
        rw = tagX + tagPad + tagW - infoX;
      }
      if (rw > contactsW) contactsW = rw;
    });

    // 信息区底部分隔线
    var infoW = Math.max(brandRowW, contactsW, 180);
    var uGrad = ctx.createLinearGradient(infoX, 0, infoX + infoW, 0);
    uGrad.addColorStop(0, 'rgba(0,76,202,.22)');
    uGrad.addColorStop(1, 'rgba(0,76,202,.05)');
    ctx.fillStyle = uGrad;
    ctx.fillRect(infoX, underlineY, infoW, 1.2);

    // 微信二维码
    roundRect(ctx, qrX, qrY, qrSize, qrSize, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,76,202,.15)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    drawContained(ctx, assets.wx, qrX + 6.4, qrY + 6.4, qrSize - 12.8, qrSize - 12.8);

    // 二维码外框角标
    ctx.save();
    ctx.strokeStyle = 'rgba(0,76,202,.55)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'square';
    var tickIn = 7.7, tickLen = 15;
    ctx.beginPath();
    ctx.moveTo(qrX - tickIn + tickLen, qrY - tickIn); ctx.lineTo(qrX - tickIn, qrY - tickIn); ctx.lineTo(qrX - tickIn, qrY - tickIn + tickLen);
    ctx.moveTo(qrX + qrSize + tickIn - tickLen, qrY + qrSize + tickIn); ctx.lineTo(qrX + qrSize + tickIn, qrY + qrSize + tickIn); ctx.lineTo(qrX + qrSize + tickIn, qrY + qrSize + tickIn - tickLen);
    ctx.stroke();
    ctx.restore();

    setFont(ctx, 400, 16.4);
    ctx.fillStyle = C.muted;
    drawSpaced(ctx, backCapText, qrCx, qrY + qrSize + qrTextGap + 19, backCapSp, 'center');

    // 底部条
    var stripGrad = ctx.createLinearGradient(PAD, 0, W - PAD, 0);
    stripGrad.addColorStop(0, 'rgba(76,120,200,.28)');
    stripGrad.addColorStop(1, 'rgba(0,76,202,.05)');
    ctx.fillStyle = stripGrad;
    ctx.fillRect(PAD, stripTop, W - PAD * 2, 1.2);

    var stripBaseline = 463.8;
    dot(ctx, PAD + 3, stripBaseline - 5.6, 3, '#259dfe', 0);
    setFont(ctx, 700, 17);
    ctx.fillStyle = C.blue;
    drawSpaced(ctx, T('card.stripLabel', '星鹊软件 · SYNKUE'), PAD + 6 + 9.5, stripBaseline, 17 * 0.16);

    setFont(ctx, 600, 12.8, MONO);
    ctx.fillStyle = 'rgba(0,76,202,.5)';
    drawSpaced(ctx, 'SYNERGY × CONNECTION', W - PAD, stripBaseline, 12.8 * 0.14, 'right');
  }

  /* ------------------------- 绘制入口 ------------------------- */
  function drawCard(ctx, kind, ox, oy, assets) {
    // 阴影底
    ctx.save();
    ctx.shadowColor = kind === 'front' ? 'rgba(0,18,52,.5)' : 'rgba(0,22,64,.3)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = kind === 'front' ? '#05122b' : '#eef4ff';
    roundRect(ctx, ox, oy, W, H, RADIUS);
    ctx.fill();
    ctx.restore();

    // 卡片主体
    ctx.save();
    roundRect(ctx, ox, oy, W, H, RADIUS);
    ctx.clip();
    ctx.translate(ox, oy);
    if (kind === 'front') drawFrontContent(ctx, assets);
    else drawBackContent(ctx, assets);
    ctx.restore();

    // 细描边
    ctx.save();
    roundRect(ctx, ox + 0.75, oy + 0.75, W - 1.5, H - 1.5, RADIUS - 0.75);
    ctx.strokeStyle = kind === 'front' ? 'rgba(124,196,255,.3)' : 'rgba(0,76,202,.16)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawCompositeBg(ctx, w, h) {
    roundRect(ctx, 0, 0, w, h, 30);
    ctx.clip();
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0a1f46');
    g.addColorStop(0.55, '#05122b');
    g.addColorStop(1, '#030b1a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    var rg = ctx.createRadialGradient(w * 0.88, 0, 0, w * 0.88, 0, w * 0.6);
    rg.addColorStop(0, 'rgba(37,157,254,.24)');
    rg.addColorStop(1, 'rgba(37,157,254,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    var rg2 = ctx.createRadialGradient(0, h, 0, 0, h, w * 0.45);
    rg2.addColorStop(0, 'rgba(37,157,254,.14)');
    rg2.addColorStop(1, 'rgba(37,157,254,0)');
    ctx.fillStyle = rg2;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.strokeStyle = 'rgba(124,196,255,.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var x = 44; x < w; x += 44) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h); }
    for (var y = 44; y < h; y += 44) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); }
    ctx.stroke();
    ctx.restore();
  }

  /* ------------------------- 资源与导出 ------------------------- */
  var cache = {};
  function loadImage(src) {
    if (!cache[src]) {
      cache[src] = new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { resolve(null); };
        img.src = src;
      });
    }
    return cache[src];
  }

  function render(mode) {
    return Promise.all([
      loadImage('assets/images/synkue-mark.png'),
      loadImage('assets/images/synkue-com.png'),
      loadImage('assets/images/wx.jpg')
    ]).then(function (imgs) {
      var assets = { mark: imgs[0], siteQr: imgs[1], wx: imgs[2] };
      var lw, lh, canvas = document.createElement('canvas');
      if (mode === 'both') { lw = 40 + W + 32 + W + 40; lh = 40 + H + 40; }
      else { lw = W + 100; lh = H + 100; }
      canvas.width = Math.round(lw * SCALE);
      canvas.height = Math.round(lh * SCALE);
      var ctx = canvas.getContext('2d');
      if (!ctx) return Promise.reject(new Error('Canvas 2D unavailable'));
      ctx.scale(SCALE, SCALE);

      if (mode === 'both') {
        ctx.save();
        drawCompositeBg(ctx, lw, lh);
        ctx.restore();
        drawCard(ctx, 'front', 40, 40, assets);
        drawCard(ctx, 'back', 40 + W + 32, 40, assets);
      } else {
        drawCard(ctx, mode, 50, 50, assets);
      }

      var lang = i18n.getLang ? i18n.getLang() : 'zh';
      var name = mode === 'both'
        ? 'synkue-business-card-' + lang + '.png'
        : 'synkue-business-card-' + mode + '-' + lang + '.png';

      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (blob) resolve({ blob: blob, name: name });
          else reject(new Error('toBlob failed'));
        }, 'image/png');
      });
    });
  }

  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function toast(msg, type) {
    if (typeof window.SYNKUE_TOAST === 'function') window.SYNKUE_TOAST(msg, type);
  }

  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-card-download]'));
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.disabled) return;
      var mode = btn.getAttribute('data-card-download') || 'front';
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');

      var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      fontsReady.then(function () { return render(mode); }).then(function (out) {
        saveBlob(out.blob, out.name);
        toast(T('toast.cardSaved', '名片图片已保存到本地'), 'success');
      }).catch(function (err) {
        if (window.console && console.error) console.error('[SYNKUE card export]', err);
        toast(T('toast.cardFailed', '图片生成失败，请重试'));
      }).then(function () {
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
      });
    });
  });
})();
