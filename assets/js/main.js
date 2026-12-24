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
      for (var i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.2 + 0.6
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
        ctx.fillStyle = BASE + '0.4)';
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
   * 8. FAQ 单开手风琴
   * ----------------------------------------------------------------- */
  var faqItems = $$('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) { if (other !== item) other.open = false; });
      }
    });
  });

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
