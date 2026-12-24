/* =====================================================================
 * 星鹊软件 Synkue · 主交互脚本
 * 模块：导航与滚动进度 / 移动菜单 / 主题切换 / 滚动入场 / 数字滚动 /
 *      Hero 粒子与视差 / 磁吸与卡片微交互 / FAQ / 表单 / 电子名片弹窗
 * ===================================================================== */

(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const docEl = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* -------------------------------------------------------------------
   * 1. 导航栏、滚动进度与当前区块高亮
   * ----------------------------------------------------------------- */
  const navbar = $('#navbar');
  const navLinks = $$('.nav-link');
  const sections = $$('main section[id]');
  const scrollProgress = $('#scroll-progress');
  const backToTop = $('#back-to-top');

  const onScroll = () => {
    const maxScroll = docEl.scrollHeight - window.innerHeight;
    if (scrollProgress) {
      scrollProgress.style.width = (maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0) + '%';
    }
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);

    const scrollPos = window.scrollY + 140;
    let currentId = 'home';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });

    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 480);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------------
   * 2. 移动端菜单
   * ----------------------------------------------------------------- */
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');

  if (menuToggle && mobileMenu) {
    const setMenu = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      menuToggle.setAttribute('aria-expanded', String(open));
    };
    menuToggle.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
    $$('.mobile-link', mobileMenu).forEach((l) => l.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  /* -------------------------------------------------------------------
   * 3. 主题切换（持久化）
   * ----------------------------------------------------------------- */
  const themeToggle = $('#theme-toggle');
  if (themeToggle) {
    const iconLight = $('.theme-icon-light', themeToggle);
    const iconDark = $('.theme-icon-dark', themeToggle);
    const syncThemeIcon = () => {
      const isDark = docEl.classList.contains('dark');
      if (iconLight) iconLight.classList.toggle('hidden', isDark);
      if (iconDark) iconDark.classList.toggle('hidden', !isDark);
    };
    syncThemeIcon();
    themeToggle.addEventListener('click', () => {
      const willBeDark = !docEl.classList.contains('dark');
      docEl.classList.toggle('dark', willBeDark);
      localStorage.setItem('synkue-theme', willBeDark ? 'dark' : 'light');
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) themeMeta.setAttribute('content', willBeDark ? '#05122b' : '#ffffff');
      syncThemeIcon();
    });
  }

  /* -------------------------------------------------------------------
   * 4. 滚动入场动画
   * ----------------------------------------------------------------- */
  const observed = $$('[data-animate]');
  if ('IntersectionObserver' in window && observed.length && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (idx % 4) * 70 + 'ms';
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    observed.forEach((el) => io.observe(el));
  } else {
    observed.forEach((el) => el.classList.add('in-view'));
  }

  /* -------------------------------------------------------------------
   * 5. 回到顶部
   * ----------------------------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
  }

  /* -------------------------------------------------------------------
   * 6. 首屏错峰入场 + 数字滚动
   * ----------------------------------------------------------------- */
  $$('[data-hero-reveal]').forEach((el, i) => { el.style.animationDelay = i * 95 + 'ms'; });

  const counters = $$('[data-count]');
  if (counters.length) {
    if (reducedMotion) {
      counters.forEach((el) => { el.textContent = el.dataset.count; });
    } else {
      setTimeout(() => {
        counters.forEach((el) => {
          const target = parseInt(el.dataset.count, 10);
          const duration = 1500;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, 420);
    }
  }

  /* -------------------------------------------------------------------
   * 7. Hero 粒子背景
   * ----------------------------------------------------------------- */
  const canvas = $('#particles');
  if (canvas && canvas.getContext && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let dpr, w, h, particles = [], rafId = null;
    const pointer = { x: -9999, y: -9999, active: false };
    const PARTICLE_COUNT = window.innerWidth < 768 ? 26 : 52;
    const LINK_DIST = window.innerWidth < 768 ? 88 : 138;
    const BASE_COLOR = 'rgba(96, 170, 255, ';

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK_DIST) {
            ctx.strokeStyle = BASE_COLOR + (0.16 * (1 - d / LINK_DIST)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140 && d > 0.1) {
            const force = (1 - d / 140) * 0.5;
            p.x += (dx / d) * force;
            p.y += (dy / d) * force;
            ctx.strokeStyle = BASE_COLOR + (0.28 * (1 - d / 140)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
          }
        }
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = BASE_COLOR + '0.58)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(rafId);
      resize();
      init();
      tick();
    };

    start();
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(start, 180);
    });

    window._synkuePointer = pointer;
  }

  /* -------------------------------------------------------------------
   * 8. 指针交互：Hero 聚光 / 视差 / 磁吸按钮 / 卡片微倾
   * ----------------------------------------------------------------- */
  if (finePointer && !reducedMotion) {
    const pointer = window._synkuePointer || { x: 0, y: 0, active: false };
    const glowSpot = $('#hero-spotlight');
    const heroSection = $('#home');
    const heroVisual = $('#hero-visual');
    const heroCards = $$('.hero-float-card');

    let targetRotX = 0, targetRotY = 0, curRotX = 0, curRotY = 0;
    let scrollRX = 0, scrollRY = 0, curSX = 0, curSY = 0;
    let px = 0, py = 0;

    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.active) pointer.active = true;

      if (glowSpot && heroSection) {
        const r = heroSection.getBoundingClientRect();
        const inHero = e.clientY >= r.top && e.clientY <= r.bottom;
        glowSpot.style.opacity = inHero ? '1' : '0';
        glowSpot.style.transform = `translate3d(${e.clientX - 280}px, ${e.clientY - 280}px, 0)`;
      }

      if (heroVisual) {
        const r = heroVisual.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 1.4)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 1.4)));
        targetRotY = nx * 7;
        targetRotX = -ny * 6;
        px = nx; py = ny;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => { pointer.active = false; });

    const animate = () => {
      curRotX += (targetRotX - curRotX) * 0.07;
      curRotY += (targetRotY - curRotY) * 0.07;
      curSX += (scrollRX - curSX) * 0.06;
      curSY += (scrollRY - curSY) * 0.06;

      if (heroVisual) {
        heroVisual.style.transform =
          `perspective(1100px) rotateX(${curRotX + curSX}deg) rotateY(${curRotY + curSY}deg)`;
      }
      heroCards.forEach((card) => {
        const d = parseFloat(card.dataset.depth || '10');
        card.style.transform = `translate3d(${px * d}px, ${py * d}px, 0)`;
      });
      requestAnimationFrame(animate);
    };
    animate();

    // 磁吸按钮
    $$('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.26;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });

    // 卡片 3D 微倾 + 光斑跟随
    $$('.service-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
        card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
      });
    });
    $$('.service-card, .stack-card, .case-card, .why-card, .info-tile, .mode-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = (0.5 - (e.clientY - r.top) / r.height) * 4;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        card.style.transform = `perspective(1000px) translateY(-4px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* -------------------------------------------------------------------
   * 9. FAQ 单开手风琴
   * ----------------------------------------------------------------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) faqItems.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* -------------------------------------------------------------------
   * 10. 联系表单（前端校验 → 唤起邮件客户端）
   * ----------------------------------------------------------------- */
  const form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (!String(data.name || '').trim() || !String(data.contact || '').trim() || !String(data.message || '').trim()) {
        showToast('请完整填写称呼、联系方式与需求描述');
        return;
      }
      const subject = encodeURIComponent('[星鹊软件官网咨询] ' + (data.type || '项目需求'));
      const body = encodeURIComponent(
        `称呼：${data.name}\n` +
        `联系方式：${data.contact}\n` +
        `项目类型：${data.type || '未填写'}\n\n` +
        `需求描述：\n${data.message}\n\n` +
        `（来自星鹊软件官网在线表单）`
      );
      window.location.href = `mailto:yuxink@126.com?subject=${subject}&body=${body}`;
      showToast('已为您打开邮件客户端，发送即可与我们联系', 'success');
      form.reset();
    });
  }

  let toastTimer = null;
  function showToast(msg, type) {
    let toast = $('#synkue-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'synkue-toast';
      toast.setAttribute('role', 'status');
      toast.style.cssText = `
        position: fixed; left: 50%; top: 28px;
        transform: translateX(-50%) translateY(-16px);
        max-width: calc(100vw - 32px);
        padding: 11px 20px; border-radius: 12px;
        background: rgba(7, 22, 52, .95);
        color: #fff; font-size: 13px; font-weight: 500;
        box-shadow: 0 14px 38px -12px rgba(0, 0, 0, .45);
        border: 1px solid rgba(124, 196, 255, .28);
        opacity: 0; transition: opacity .3s ease, transform .3s ease;
        z-index: 9999; pointer-events: none;
        backdrop-filter: blur(12px);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.background = type === 'success'
      ? 'linear-gradient(135deg, #003fb0, #0a6bf5)'
      : 'rgba(7, 22, 52, .95)';
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(-16px)';
    }, 3200);
  }

  /* -------------------------------------------------------------------
   * 11. 电子名片弹窗
   * ----------------------------------------------------------------- */
  const cardModal = $('#card-modal');
  const openCardBtn = $('#open-card');
  if (openCardBtn && cardModal) {
    const openModal = () => {
      cardModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };
    const closeModal = () => {
      cardModal.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    openCardBtn.addEventListener('click', openModal);
    cardModal.querySelectorAll('[data-card-close]').forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cardModal.classList.contains('is-open')) closeModal();
    });
  }
})();
