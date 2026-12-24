/* =====================================================================
 * 星鹊软件 SYNKUE · 主交互脚本
 * 模块：导航与滚动进度 / 移动菜单 / 主题切换 / 滚动入场 / 数字滚动 /
 *      Hero 连接节点背景 / FAQ / 表单 / 电子名片弹窗 / 回到顶部
 * ===================================================================== */

(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var docEl = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var i18n = window.SYNKUE_I18N || { t: function (k, f) { return f; } };

  /* -------------------------------------------------------------------
   * 1. 导航栏、滚动进度与当前区块高亮
   * ----------------------------------------------------------------- */
  var navbar = $('#navbar');
  var navLinks = $$('.nav-link');
  var sections = $$('main section[id]');
  var scrollProgress = $('#scroll-progress');
  var backToTop = $('#back-to-top');

  function onScroll() {
    var maxScroll = docEl.scrollHeight - window.innerHeight;
    if (scrollProgress) {
      scrollProgress.style.width = (maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0) + '%';
    }
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);

    var scrollPos = window.scrollY + 160;
    var currentId = 'home';
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });

    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 520);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------------
   * 2. 移动端菜单
   * ----------------------------------------------------------------- */
  var menuToggle = $('#menu-toggle');
  var mobileMenu = $('#mobile-menu');

  if (menuToggle && mobileMenu) {
    var setMenu = function (open) {
      mobileMenu.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.classList.toggle('is-active', open);
    };
    menuToggle.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });
    $$('.mobile-link, .mobile-cta', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* -------------------------------------------------------------------
   * 2.1 站内锚点平滑跳转（移动菜单关闭后仍准确落位）
   * ----------------------------------------------------------------- */
  var navInner = $('.navbar-inner');

  function navOffset() {
    var pad = parseFloat(window.getComputedStyle(docEl).scrollPaddingTop);
    if (!isNaN(pad) && pad > 0) return pad;
    return (navInner ? navInner.getBoundingClientRect().height : 72) + 16;
  }

  function scrollToTarget(target, instant) {
    if (!target) return;
    var top = 0;
    if (target.id !== 'home') {
      top = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - navOffset()));
    }
    if (instant || reducedMotion) {
      var prev = docEl.style.scrollBehavior;
      docEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, top);
      docEl.style.scrollBehavior = prev;
    } else {
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    var hash = link.getAttribute('href');
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    if (typeof setMenu === 'function') setMenu(false);
    scrollToTarget(target, false);
    try { if (window.history && history.pushState) history.pushState(null, '', hash); } catch (err) { /* ignore */ }
  });

  if (location.hash) {
    window.addEventListener('load', function () {
      var target = document.getElementById(location.hash.slice(1));
      if (target) scrollToTarget(target, true);
    });
  }

  /* -------------------------------------------------------------------
   * 3. 主题切换（持久化）
   * ----------------------------------------------------------------- */
  var themeToggle = $('#theme-toggle');
  if (themeToggle) {
    var iconLight = $('.theme-icon-light', themeToggle);
    var iconDark = $('.theme-icon-dark', themeToggle);
    var syncThemeIcon = function () {
      var isDark = docEl.classList.contains('dark');
      if (iconLight) iconLight.classList.toggle('hidden', isDark);
      if (iconDark) iconDark.classList.toggle('hidden', !isDark);
    };
    syncThemeIcon();
    themeToggle.addEventListener('click', function () {
      var willBeDark = !docEl.classList.contains('dark');
      docEl.classList.toggle('dark', willBeDark);
      try { localStorage.setItem('synkue-theme', willBeDark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
      var themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', willBeDark ? '#05122b' : '#ffffff');
      syncThemeIcon();
    });
  }

  /* -------------------------------------------------------------------
   * 4. 滚动入场动画
   * ----------------------------------------------------------------- */
  var observed = $$('[data-animate]');
  if ('IntersectionObserver' in window && observed.length && !reducedMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, idx) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (idx % 4) * 70 + 'ms';
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    observed.forEach(function (el) { io.observe(el); });
  } else {
    observed.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* -------------------------------------------------------------------
   * 5. 回到顶部
   * ----------------------------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* -------------------------------------------------------------------
   * 6. 首屏错峰入场 + 数字滚动
   * ----------------------------------------------------------------- */
  $$('[data-hero-reveal]').forEach(function (el, i) {
    el.style.animationDelay = (reducedMotion ? 0 : i * 90) + 'ms';
  });

  var counters = $$('[data-count]');
  if (counters.length) {
    if (reducedMotion) {
      counters.forEach(function (el) { el.textContent = el.dataset.count; });
    } else {
      setTimeout(function () {
        counters.forEach(function (el) {
          var target = parseInt(el.dataset.count, 10);
          var duration = 1400;
          var start = performance.now();
          var step = function (now) {
            var p = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, 380);
    }
  }

  /* -------------------------------------------------------------------
   * 7. Hero 连接节点背景（稀疏、克制）
   * ----------------------------------------------------------------- */
  var canvas = $('#particles');
  if (canvas && canvas.getContext && !reducedMotion) {
    var ctx = canvas.getContext('2d');
    var dpr, w, h, nodes = [], rafId = null;
    var NODE_COUNT = window.innerWidth < 768 ? 9 : 18;
    var LINK_DIST = window.innerWidth < 768 ? 110 : 150;
    var BASE = 'rgba(37, 157, 254, ';

    var resize = function () {
      dpr = window.devicePixelRatio || 1;
      var rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    var init = function () {
      nodes = [];
      var tones = [BASE, BASE, BASE, 'rgba(124, 92, 255, ', 'rgba(34, 211, 238, '];
      for (var i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.2 + 0.6,
          tone: tones[i % tones.length]
        });
      }
    };

    var tick = function () {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            ctx.strokeStyle = BASE + (0.12 * (1 - d / LINK_DIST)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (var k = 0; k < nodes.length; k++) {
        var p = nodes[k];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = p.tone + '0.55)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };

    var start = function () {
      cancelAnimationFrame(rafId);
      resize();
      init();
      tick();
    };

    start();
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(start, 180);
    });
  }

  /* -------------------------------------------------------------------
   * 8. FAQ 手风琴（单开 + 高度平滑展开 / 收起）
   * ----------------------------------------------------------------- */
  var faqItems = $$('.faq-item');
  if (faqItems.length) {
    var FAQ_MS_OPEN = 380;
    var FAQ_MS_CLOSE = 280;
    var FAQ_EASE_OPEN = 'cubic-bezier(.22, 1, .36, 1)';
    var FAQ_EASE_CLOSE = 'cubic-bezier(.4, 0, .2, 1)';
    var canAnimateFaq = !reducedMotion && typeof Element.prototype.animate === 'function';

    var cancelFaqAnim = function (answer) {
      if (answer && answer._faqAnim) {
        var anim = answer._faqAnim;
        answer._faqAnim = null;
        anim.onfinish = null;
        anim.oncancel = null;
        anim.cancel();
      }
    };

    var openFaq = function (item) {
      var answer = $('.faq-answer', item);
      item._faqOpen = true;
      if (!answer) { item.open = true; return; }
      if (!canAnimateFaq) {
        cancelFaqAnim(answer);
        item.open = true;
        return;
      }
      var from = 0;
      if (item.open) from = answer.getBoundingClientRect().height;
      cancelFaqAnim(answer);
      item.open = true;
      var target = answer.scrollHeight;
      if (from >= target - 1) return;
      var anim = answer.animate(
        [
          { height: from + 'px', opacity: from > 0 ? 0.5 : 0 },
          { height: target + 'px', opacity: 1 }
        ],
        { duration: FAQ_MS_OPEN, easing: FAQ_EASE_OPEN }
      );
      answer._faqAnim = anim;
      anim.onfinish = function () { if (answer._faqAnim === anim) answer._faqAnim = null; };
    };

    var closeFaq = function (item) {
      var answer = $('.faq-answer', item);
      item._faqOpen = false;
      if (!answer) { item.open = false; return; }
      if (!canAnimateFaq) {
        cancelFaqAnim(answer);
        item.open = false;
        return;
      }
      var from = item.open ? answer.getBoundingClientRect().height : 0;
      cancelFaqAnim(answer);
      if (!item.open || from <= 0) {
        item.open = false;
        return;
      }
      var anim = answer.animate(
        [{ height: from + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
        { duration: FAQ_MS_CLOSE, easing: FAQ_EASE_CLOSE }
      );
      answer._faqAnim = anim;
      anim.onfinish = function () {
        if (answer._faqAnim === anim) answer._faqAnim = null;
        if (!item._faqOpen) item.open = false;
      };
    };

    faqItems.forEach(function (item) {
      item._faqOpen = item.open;
      var summary = $('summary', item);
      if (!summary) return;
      summary.addEventListener('click', function (e) {
        e.preventDefault();
        if (item._faqOpen) {
          closeFaq(item);
          return;
        }
        faqItems.forEach(function (other) {
          if (other !== item && other._faqOpen) closeFaq(other);
        });
        openFaq(item);
      });
    });
  }

  /* -------------------------------------------------------------------
   * 8.1 磁吸按钮（仅精确指针 + 允许动效时启用）
   * ----------------------------------------------------------------- */
  var magneticEls = $$('[data-magnetic]');
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (magneticEls.length && !reducedMotion && finePointer) {
    var MAG_STRENGTH = 0.22;
    var MAG_MAX = 7;
    magneticEls.forEach(function (el) {
      var resetMag = function () {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      };
      el.addEventListener('pointermove', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        var rect = el.getBoundingClientRect();
        var dx = e.clientX - (rect.left + rect.width / 2);
        var dy = e.clientY - (rect.top + rect.height / 2);
        var mx = Math.max(-MAG_MAX, Math.min(MAG_MAX, dx * MAG_STRENGTH));
        var my = Math.max(-MAG_MAX, Math.min(MAG_MAX, dy * MAG_STRENGTH));
        el.style.setProperty('--mag-x', mx.toFixed(2) + 'px');
        el.style.setProperty('--mag-y', my.toFixed(2) + 'px');
      });
      el.addEventListener('pointerleave', resetMag);
      el.addEventListener('pointercancel', resetMag);
      el.addEventListener('blur', resetMag);
      el.addEventListener('click', resetMag);
    });
  }

  /* -------------------------------------------------------------------
   * 8.2 点击涟漪反馈
   * ----------------------------------------------------------------- */
  if (!reducedMotion) {
    var RIPPLE_SELECTOR = '.btn, .nav-cta, .icon-btn, .mobile-link, .info-tile, .faq-item summary';
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      var host = e.target && e.target.closest ? e.target.closest(RIPPLE_SELECTOR) : null;
      if (!host || host.disabled) return;
      var rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var size = Math.max(rect.width, rect.height) * 2.1;
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (x - size / 2) + 'px';
      ripple.style.top = (y - size / 2) + 'px';
      host.appendChild(ripple);
      var cleanup = function () {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      };
      ripple.addEventListener('animationend', cleanup);
      setTimeout(cleanup, 800);
    });
  }

  /* -------------------------------------------------------------------
   * 8.3 鼠标星芒跟随 + 点击星芒迸发
   * ----------------------------------------------------------------- */
  if (!reducedMotion) {
    var SVG_NS = 'http://www.w3.org/2000/svg';
    var STAR_PALETTE = ['var(--brand)', 'var(--violet)', 'var(--cyan)', 'var(--amber)', 'var(--rose)'];
    var canAnimateStars = typeof Element.prototype.animate === 'function';
    var rand = function (min, max) { return min + Math.random() * (max - min); };
    var pickStarColor = function () { return STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)]; };

    var starLayer = document.createElement('div');
    starLayer.className = 'star-cursor-layer';
    starLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(starLayer);

    var makeStar = function (className, shape, x, y, size, color) {
      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('class', className);
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.style.left = x + 'px';
      svg.style.top = y + 'px';
      svg.style.width = size + 'px';
      svg.style.height = size + 'px';
      svg.style.marginLeft = (-size / 2) + 'px';
      svg.style.marginTop = (-size / 2) + 'px';
      if (color) svg.style.color = color;
      var use = document.createElementNS(SVG_NS, 'use');
      use.setAttribute('href', shape);
      svg.appendChild(use);
      return svg;
    };

    /* 点击星芒迸发 */
    document.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      if (!canAnimateStars) return;
      var x = e.clientX;
      var y = e.clientY;
      var count = e.pointerType === 'touch' ? 5 : 7;

      var ring = makeStar('star-burst-ring', '#spark-star-line', x, y, 30, 'var(--brand)');
      starLayer.appendChild(ring);
      ring.animate([
        { transform: 'scale(.35) rotate(-20deg)', opacity: .7 },
        { transform: 'scale(1.7) rotate(35deg)', opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.22,.61,.36,1)' }).onfinish = function () { ring.remove(); };

      for (var i = 0; i < count; i++) {
        var angle = (Math.PI * 2 * i) / count + rand(-.28, .28);
        var dist = rand(26, 58);
        var size = rand(8, 16);
        var shape = i % 3 === 0 ? '#spark-star-line' : '#spark-star';
        let star = makeStar('star-burst', shape, x, y, size, pickStarColor());
        starLayer.appendChild(star);
        var dx = (Math.cos(angle) * dist).toFixed(1);
        var dy = (Math.sin(angle) * dist).toFixed(1);
        star.animate([
          { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 0 },
          { offset: .25, opacity: 1 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + rand(.55, 1.05).toFixed(2) + ') rotate(' + rand(-140, 140).toFixed(0) + 'deg)', opacity: 0 }
        ], { duration: rand(520, 780), easing: 'cubic-bezier(.16,.74,.3,1)' }).onfinish = function () { star.remove(); };
      }
    });

    /* 光标跟随星芒（仅精确指针） */
    if (finePointer) {
      var cursorStar = makeStar('cursor-star', '#spark-star', 0, 0, 18, 'var(--brand)');
      starLayer.appendChild(cursorStar);

      var curX = -100, curY = -100, tgtX = -100, tgtY = -100;
      var starVisible = false, rafId = null, lastT = 0, rot = 0, pressUntil = 0;
      var lastTrailT = 0, lastTrailX = 0, lastTrailY = 0;

      var starFrame = function (now) {
        var dt = Math.min(40, now - lastT) || 16;
        lastT = now;
        curX += (tgtX - curX) * 0.22;
        curY += (tgtY - curY) * 0.22;
        rot = (rot + dt * 0.045) % 360;
        var scale = (now < pressUntil ? 1.35 : 1) * (1 + Math.sin(now / 520) * 0.07);
        cursorStar.style.transform =
          'translate3d(' + curX.toFixed(2) + 'px,' + curY.toFixed(2) + 'px,0) rotate(' +
          rot.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
        if (starVisible) {
          rafId = window.requestAnimationFrame(starFrame);
        } else {
          rafId = null;
        }
      };

      var showCursorStar = function (x, y) {
        tgtX = x;
        tgtY = y;
        if (starVisible) return;
        starVisible = true;
        curX = x;
        curY = y;
        lastTrailX = x;
        lastTrailY = y;
        lastT = performance.now();
        cursorStar.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        cursorStar.classList.add('is-visible');
        if (!rafId) rafId = window.requestAnimationFrame(starFrame);
      };

      var hideCursorStar = function () {
        starVisible = false;
        cursorStar.classList.remove('is-visible');
      };

      window.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        showCursorStar(e.clientX, e.clientY);

        /* 移动时的星芒拖尾 */
        var now = performance.now();
        var moved = Math.hypot(tgtX - lastTrailX, tgtY - lastTrailY);
        if (canAnimateStars && moved > 18 && now - lastTrailT > 46) {
          var trail = makeStar(
            'star-trail',
            Math.random() < 0.35 ? '#spark-star-line' : '#spark-star',
            tgtX + rand(-9, 9),
            tgtY + rand(-9, 9),
            rand(5, 11),
            pickStarColor()
          );
          starLayer.appendChild(trail);
          trail.animate([
            { transform: 'translate(0,0) scale(.9) rotate(0deg)', opacity: .85 },
            {
              transform: 'translate(' + rand(-14, 14).toFixed(1) + 'px,' + rand(6, 22).toFixed(1) + 'px) scale(.15) rotate(' +
                rand(-120, 120).toFixed(0) + 'deg)',
              opacity: 0
            }
          ], { duration: rand(480, 760), easing: 'ease-out' }).onfinish = function () { trail.remove(); };
          lastTrailT = now;
          lastTrailX = tgtX;
          lastTrailY = tgtY;
        }
      }, { passive: true });

      window.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch') return;
        pressUntil = performance.now() + 200;
        showCursorStar(e.clientX, e.clientY);
      }, { passive: true });

      document.documentElement.addEventListener('pointerleave', hideCursorStar);
      window.addEventListener('blur', hideCursorStar);
    }
  }

  /* -------------------------------------------------------------------
   * 9. 联系表单（前端校验 → 唤起邮件客户端）
   * ----------------------------------------------------------------- */
  var form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = Object.fromEntries(new FormData(form).entries());
      if (!String(data.name || '').trim() || !String(data.contact || '').trim() || !String(data.message || '').trim()) {
        showToast(i18n.t('toast.required', '请完整填写称呼、联系方式与需求描述'));
        return;
      }
      var typeSelect = form.querySelector('#cf-type');
      var typeText = typeSelect && typeSelect.options[typeSelect.selectedIndex]
        ? typeSelect.options[typeSelect.selectedIndex].textContent
        : (data.type || i18n.t('mail.defaultType', '项目需求'));
      var subject = encodeURIComponent(
        i18n.t('mail.subjectPrefix', '[星鹊软件官网咨询] ') + typeText
      );
      var body = encodeURIComponent(
        i18n.t('mail.name', '称呼：') + data.name + '\n' +
        i18n.t('mail.contact', '联系方式：') + data.contact + '\n' +
        i18n.t('mail.type', '项目类型：') + typeText + '\n\n' +
        i18n.t('mail.desc', '需求描述：\n') + data.message + '\n\n' +
        i18n.t('mail.source', '（来自星鹊软件官网在线表单）')
      );
      window.location.href = 'mailto:yuxink@126.com?subject=' + subject + '&body=' + body;
      showToast(i18n.t('toast.success', '已为您打开邮件客户端，发送即可与我们联系'), 'success');
      form.reset();
    });
  }

  var toastTimer = null;
  function showToast(msg, type) {
    var toast = $('#synkue-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'synkue-toast';
      toast.setAttribute('role', 'status');
      toast.style.cssText =
        'position:fixed;left:50%;top:28px;z-index:9999;pointer-events:none;' +
        'transform:translateX(-50%) translateY(-16px);max-width:calc(100vw - 32px);' +
        'padding:11px 20px;border-radius:12px;font-size:13px;font-weight:500;color:#fff;' +
        'box-shadow:0 14px 38px -12px rgba(0,0,0,.45);border:1px solid rgba(124,196,255,.28);' +
        'opacity:0;transition:opacity .3s ease,transform .3s ease;backdrop-filter:blur(12px);';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.background = type === 'success'
      ? 'linear-gradient(135deg,#003fb0,#0a6bf5)'
      : 'rgba(7,22,52,.95)';
    requestAnimationFrame(function () {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(-16px)';
    }, 3200);
  }
  window.SYNKUE_TOAST = showToast;

  /* -------------------------------------------------------------------
   * 10. 电子名片弹窗
   * ----------------------------------------------------------------- */
  var cardModal = $('#card-modal');
  var openCardBtn = $('#open-card');
  if (openCardBtn && cardModal) {
    var openModal = function () {
      cardModal.classList.add('is-open');
      cardModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var closeBtn = cardModal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    };
    var closeModal = function () {
      cardModal.classList.remove('is-open');
      cardModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      openCardBtn.focus();
    };
    openCardBtn.addEventListener('click', openModal);
    $$('[data-card-close]', cardModal).forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && cardModal.classList.contains('is-open')) closeModal();
    });
  }
})();
