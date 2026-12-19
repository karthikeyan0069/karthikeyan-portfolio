/**
 * Karthikeyan V. — Main Controller (V16 Realistic 3D Universe)
 * - Scroll-driven 3D camera journey across 10 connected worlds (wheel, touch, keyboard, HUD)
 * - World Map destination selector drawer with "Previous Location" history
 * - Interactive 3D Object / Project / Skill / NOVAA HQ Department Inspector Modal
 * - Live portrait photo loader (file://-safe Data URI)
 * - Lenis + GSAP ScrollTrigger + project filters + working contact form on subpages
 */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHome = document.body.classList.contains('immersive-home');

  // ---------------------------------------------------------
  // 1. PRELOADER CURTAIN
  // ---------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  if (preloader) {
    if (reduceMotion) {
      preloader.classList.add('done');
    } else {
      if (preloaderFill) requestAnimationFrame(function () { preloaderFill.style.width = '75%'; });
      window.addEventListener('load', function () {
        if (preloaderFill) preloaderFill.style.width = '100%';
        setTimeout(function () { preloader.classList.add('done'); }, 280);
      });
      setTimeout(function () {
        if (preloaderFill) preloaderFill.style.width = '100%';
        preloader.classList.add('done');
      }, 1500);
    }
  }

  // ---------------------------------------------------------
  // 2. FOOTER YEAR & RESPONSIVE MOBILE NAVIGATION
  // ---------------------------------------------------------
  document.querySelectorAll('.year').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  const menuBtn = document.querySelector('.menu');
  const navLinks = document.querySelector('.links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      }
    });
  }

  // ---------------------------------------------------------
  // 3. INTERACTIVE INSPECTOR MODAL (PROJECTS, SKILLS, NOVAA HQ)
  // ---------------------------------------------------------
  const modal = document.getElementById('inspectorModal');
  const modalBadge = document.getElementById('inspectorBadge');
  const modalTitle = document.getElementById('inspectorTitle');
  const modalPhoto = document.getElementById('inspectorPhoto');
  const modalDesc = document.getElementById('inspectorDesc');
  const portalFlash = document.getElementById('portalWarpFlash');
  const modalTags = document.getElementById('inspectorTags');
  const modalLink = document.getElementById('inspectorLink');
  const modalClose = document.getElementById('inspectorClose');

  function openInspector(data) {
    if (!data) return;

    // Special interactive NOVAA STUDY Portal navigation with activation effect
    if (data.action === 'novaaStudyPortal') {
      const cfgUrl = (window.PORTFOLIO_CONFIG && typeof window.PORTFOLIO_CONFIG.NOVAA_STUDY_URL === 'string')
        ? window.PORTFOLIO_CONFIG.NOVAA_STUDY_URL.trim()
        : '';
      if (portalFlash) {
        portalFlash.classList.add('active');
        setTimeout(function () { portalFlash.classList.remove('active'); }, 480);
      }
      if (cfgUrl && /^https?:\/\//i.test(cfgUrl)) {
        setTimeout(function () {
          window.open(cfgUrl, '_blank', 'noopener,noreferrer');
        }, 340);
        return;
      }
      // If no live URL is configured yet, show the clean product vision + config guide
      data = {
        badge: '08 · NOVAA STUDY PORTAL',
        title: 'NOVAA STUDY — Digital Learning Campus',
        summary: 'NOVAA STUDY is my planned Tamil and English web learning platform currently in planning and development. To link your live website to this 3D portal, set NOVAA_STUDY_URL inside js/config.js and clicking the portal will open it automatically in a new browser tab.',
        tags: ['Tamil & English', 'Configure in js/config.js', 'Product Vision'],
        link: 'business.html',
        linkText: 'Explore NOVAA Vision ↗'
      };
    }

    if (!modal) return;
    if (modalBadge) modalBadge.textContent = data.badge || '3D UNIVERSE';
    if (modalTitle) modalTitle.textContent = data.title || '';
    if (modalPhoto) {
      if (data.image) {
        modalPhoto.src = data.image;
        modalPhoto.alt = data.imageAlt || data.title || '3D Universe Photo';
        modalPhoto.classList.add('visible');
      } else {
        modalPhoto.removeAttribute('src');
        modalPhoto.classList.remove('visible');
      }
    }
    if (modalDesc) modalDesc.textContent = data.summary || '';
    if (modalTags) {
      modalTags.innerHTML = '';
      (data.tags || []).forEach(function (tag) {
        const sp = document.createElement('span');
        sp.textContent = tag;
        modalTags.appendChild(sp);
      });
    }
    if (modalLink) {
      if (data.link) {
        modalLink.href = data.link;
        modalLink.textContent = data.linkText || 'Explore more ↗';
        modalLink.style.display = 'inline-flex';
        if (data.external) {
          modalLink.target = '_blank';
          modalLink.rel = 'noopener noreferrer';
        } else {
          modalLink.removeAttribute('target');
          modalLink.removeAttribute('rel');
        }
      } else {
        modalLink.style.display = 'none';
      }
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeInspector() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  modalClose?.addEventListener('click', closeInspector);
  modal?.addEventListener('click', function (e) { if (e.target === modal) closeInspector(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeInspector();
  });

  // Live Portrait Photo File Picker (Data URI — never taints WebGL even on file://)
  const portraitInput = document.getElementById('portraitFileInput');
  portraitInput?.addEventListener('change', function (e) {
    const file = e.target.files && e.target.files[0];
    if (file && window.PortfolioWorld3D && typeof window.PortfolioWorld3D.setPortraitFile === 'function') {
      window.PortfolioWorld3D.setPortraitFile(file);
    }
  });

  // NOVAA HQ Department Hotspot Buttons inside Zone 06
  document.querySelectorAll('.novaa-hotspot-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.dataset.dept;
      if (window.PortfolioWorld3D && typeof window.PortfolioWorld3D.getDepartmentInfo === 'function') {
        const info = window.PortfolioWorld3D.getDepartmentInfo(key);
        if (info) {
          openInspector({
            badge: info.badge,
            title: info.title,
            summary: info.summary,
            tags: info.tags,
            link: 'business.html',
            linkText: 'Explore NOVAA Page ↗'
          });
        }
      }
    });
  });

  // ---------------------------------------------------------
  // 4. CUSTOM MAGNETIC CURSOR (DESKTOP POINTER:FINE ONLY)
  // ---------------------------------------------------------
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);

    let cx = -100, cy = -100, tx = -100, ty = -100;
    let visible = false;

    window.addEventListener('pointermove', function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) { visible = true; cursor.classList.add('active'); }
    }, { passive: true });

    document.addEventListener('mouseover', function (e) {
      if (e.target.closest('a, button, input, textarea, label.portrait-upload-btn')) cursor.classList.add('hovering');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest('a, button, input, textarea, label.portrait-upload-btn')) cursor.classList.remove('hovering');
    });

    function renderCursor() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

  // ---------------------------------------------------------
  // 5. INITIALIZE 3D UNIVERSE ENGINE
  // ---------------------------------------------------------
  const chapters = Array.from(document.querySelectorAll('.chapter'));
  if (window.PortfolioWorld3D) {
    window.PortfolioWorld3D.init({
      isHome: isHome && chapters.length > 0,
      pageKey: document.body.dataset.page || 'about',
      onSelectObject: openInspector
    });
  }

  // ---------------------------------------------------------
  // 6. SCROLL-DRIVEN 3D CAMERA & WORLD MAP NAVIGATION
  // ---------------------------------------------------------
  if (isHome && chapters.length > 0) {
    const ZONE_NAMES = [
      '00 · HOME PAVILION',
      '01 · UNIVERSITY CAMPUS',
      '02 · AI TECHNOLOGY LAB',
      '03 · PROJECT EXHIBITION HALL',
      '04 · AWS LEADERSHIP ARENA',
      '05 · ACHIEVEMENT GALLERY',
      '06 · NOVAA DIGITAL HUB HQ',
      '07 · NOVAA PAGES SANCTUARY',
      '08 · NOVAA STUDY CAMPUS',
      '09 · CONTACT HORIZON'
    ];

    const dots = Array.from(document.querySelectorAll('#stepDots button'));
    const mapItems = Array.from(document.querySelectorAll('.world-map-item'));
    const mapToggle = document.getElementById('worldMapToggle');
    const mapDrawer = document.getElementById('worldMapDrawer');
    const mapBackBtn = document.getElementById('worldMapBack');
    const stepNumber = document.getElementById('stepNumber');
    const topProgress = document.getElementById('topProgress');
    const scrollLabel = document.getElementById('scrollLabel');
    const prevBtn = document.getElementById('prevChapter');
    const nextBtn = document.getElementById('nextChapter');

    const maxStep = chapters.length - 1;
    const state = { target: 0, current: 0 };
    let previousZone = 0;
    let lastCommittedZone = 0;
    let jumpTween = null;

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function setTarget(nextVal, useGsapJump) {
      const clamped = clamp(nextVal, 0, maxStep);
      if (useGsapJump) {
        const curZone = Math.round(state.current);
        if (Math.round(clamped) !== curZone) {
          previousZone = curZone;
        }
      }
      if (jumpTween) { jumpTween.kill(); jumpTween = null; }
      if (useGsapJump && window.gsap && !reduceMotion) {
        jumpTween = window.gsap.to(state, {
          target: clamped,
          duration: 1.1,
          ease: 'power3.inOut',
          overwrite: true
        });
      } else {
        state.target = clamped;
      }
    }

    function paintChapters() {
      const cur = state.current;
      const nearest = Math.round(cur);
      if (nearest !== lastCommittedZone) {
        previousZone = lastCommittedZone;
        lastCommittedZone = nearest;
      }

      chapters.forEach(function (section, idx) {
        const delta = idx - cur;
        const absDelta = Math.abs(delta);
        const opacity = clamp(1 - absDelta * 1.45, 0, 1);
        const translateY = delta * 76;
        const scale = 1 - Math.min(0.06, absDelta * 0.045);

        section.style.opacity = opacity.toFixed(4);
        section.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
        section.style.transform = 'translate3d(0,' + translateY.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
        section.style.pointerEvents = opacity > 0.55 ? 'auto' : 'none';
        section.classList.toggle('active', opacity > 0.5);
        section.setAttribute('aria-hidden', opacity > 0.5 ? 'false' : 'true');
      });

      dots.forEach(function (dot, idx) {
        const isActive = idx === nearest;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'step' : 'false');
      });

      mapItems.forEach(function (item, idx) {
        item.classList.toggle('active', idx === nearest);
        item.setAttribute('aria-current', idx === nearest ? 'location' : 'false');
      });

      if (stepNumber) stepNumber.textContent = String(nearest).padStart(2, '0');
      if (topProgress) topProgress.style.width = ((cur / maxStep) * 100).toFixed(2) + '%';
      if (scrollLabel) scrollLabel.textContent = ZONE_NAMES[nearest] || 'SCROLL TO TRAVEL';

      window.portfolioStoryProgress = cur / maxStep;
    }

    function loop() {
      const ease = reduceMotion ? 1 : 0.09;
      state.current += (state.target - state.current) * ease;
      if (Math.abs(state.target - state.current) < 0.0004) state.current = state.target;
      paintChapters();
      requestAnimationFrame(loop);
    }

    // World Map Drawer Toggle & Destination Selection
    mapToggle?.addEventListener('click', function () {
      const open = mapDrawer.classList.toggle('open');
      mapToggle.setAttribute('aria-expanded', String(open));
    });

    mapItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const idx = Number(item.dataset.zone || 0);
        setTarget(idx, true);
        mapDrawer?.classList.remove('open');
        mapToggle?.setAttribute('aria-expanded', 'false');
      });
    });

    mapBackBtn?.addEventListener('click', function () {
      setTarget(previousZone, true);
      mapDrawer?.classList.remove('open');
      mapToggle?.setAttribute('aria-expanded', 'false');
    });

    // Wheel input
    window.addEventListener('wheel', function (e) {
      if ((modal && modal.classList.contains('open')) || e.target.closest('.world-map-drawer')) return;
      const scrollableCard = e.target.closest('.copy-card');
      if (scrollableCard && scrollableCard.scrollHeight > scrollableCard.clientHeight + 2) {
        const atTop = scrollableCard.scrollTop <= 0 && e.deltaY < 0;
        const atBottom = scrollableCard.scrollTop + scrollableCard.clientHeight >= scrollableCard.scrollHeight - 2 && e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }
      e.preventDefault();
      let delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) delta *= 24;
      if (e.deltaMode === 2) delta *= 300;
      delta = clamp(delta, -180, 180);
      setTarget(state.target + delta / 560, false);
    }, { passive: false });

    // Touch gestures with inertia
    let lastTouchY = 0;
    let touchVel = 0;
    window.addEventListener('touchstart', function (e) {
      if (!e.touches.length) return;
      lastTouchY = e.touches[0].clientY;
      touchVel = 0;
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
      if (!e.touches.length || (modal && modal.classList.contains('open')) || e.target.closest('.world-map-drawer')) return;
      const scrollableCard = e.target.closest('.copy-card');
      const y = e.touches[0].clientY;
      const dy = lastTouchY - y;
      lastTouchY = y;
      if (scrollableCard && scrollableCard.scrollHeight > scrollableCard.clientHeight + 2) {
        const atTop = scrollableCard.scrollTop <= 0 && dy < 0;
        const atBottom = scrollableCard.scrollTop + scrollableCard.clientHeight >= scrollableCard.scrollHeight - 2 && dy > 0;
        if (!atTop && !atBottom) return;
      }
      if (Math.abs(dy) > 0.5) {
        e.preventDefault();
        touchVel = dy;
        setTarget(state.target + dy / 320, false);
      }
    }, { passive: false });

    window.addEventListener('touchend', function () {
      if (Math.abs(touchVel) > 4) setTarget(state.target + clamp(touchVel, -40, 40) / 140, false);
    }, { passive: true });

    // Keyboard navigation
    window.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea') || (modal && modal.classList.contains('open'))) return;
      if (e.code === 'ArrowDown' || e.code === 'PageDown' || e.code === 'Space') {
        e.preventDefault(); setTarget(Math.round(state.target) + 1, true);
      } else if (e.code === 'ArrowUp' || e.code === 'PageUp') {
        e.preventDefault(); setTarget(Math.round(state.target) - 1, true);
      } else if (e.code === 'Home') {
        e.preventDefault(); setTarget(0, true);
      } else if (e.code === 'End') {
        e.preventDefault(); setTarget(maxStep, true);
      }
    });

    document.getElementById('beginJourney')?.addEventListener('click', function (e) {
      e.preventDefault(); setTarget(1, true);
    });
    prevBtn?.addEventListener('click', function () { setTarget(Math.round(state.target) - 1, true); });
    nextBtn?.addEventListener('click', function () { setTarget(Math.round(state.target) + 1, true); });
    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () { setTarget(idx, true); });
    });

    paintChapters();
    requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------
  // 7. SUBPAGES: LENIS, SCROLLTRIGGER, FILTERS & CONTACT FORM
  // ---------------------------------------------------------
  if (!isHome) {
    const progressFill = document.querySelector('.progress i');
    function updateSubpageProgress() {
      const top = window.scrollY || document.documentElement.scrollTop || 0;
      const maxH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, top / maxH));
      window.subpageScrollProgress = ratio;
      if (progressFill) progressFill.style.width = (ratio * 100).toFixed(2) + '%';
    }
    window.addEventListener('scroll', updateSubpageProgress, { passive: true });
    updateSubpageProgress();

    if (!reduceMotion && typeof window.Lenis === 'function') {
      try {
        const lenis = new window.Lenis({
          duration: 1.05,
          easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
          smoothWheel: true
        });
        function lenisRaf(time) { lenis.raf(time); requestAnimationFrame(lenisRaf); }
        requestAnimationFrame(lenisRaf);
      } catch (err) {}
    }

    if (!reduceMotion && window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      document.querySelectorAll('.reveal').forEach(function (el, idx) {
        window.gsap.from(el, {
          y: 24, opacity: 0, duration: 0.7, delay: Math.min(idx * 0.05, 0.22),
          ease: 'power3.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
      });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');
    if (filterButtons.length && projectCards.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const cat = btn.dataset.filter;
          filterButtons.forEach(function (b) {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', String(b === btn));
          });
          projectCards.forEach(function (card) {
            card.classList.toggle('hidden-card', !(cat === 'all' || card.dataset.category === cat));
          });
        });
      });
    }

    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      const statusEl = document.getElementById('formStatus');
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (contactForm.querySelector('[name="name"]')?.value || '').trim();
        const email = (contactForm.querySelector('[name="email"]')?.value || '').trim();
        const message = (contactForm.querySelector('[name="message"]')?.value || '').trim();
        if (!name || !email || !message) {
          if (statusEl) { statusEl.textContent = 'Please fill in your name, email, and message.'; statusEl.style.color = '#fbbf24'; }
          return;
        }
        const subject = encodeURIComponent('Portfolio Inquiry from ' + name);
        const body = encodeURIComponent('Hi Karthikeyan,\n\n' + message + '\n\n---\nFrom: ' + name + '\nEmail: ' + email);
        window.location.href = 'mailto:karthikeyanv0069@gmail.com?subject=' + subject + '&body=' + body;
        if (statusEl) {
          statusEl.textContent = 'Opening your email app with your message pre-filled to karthikeyanv0069@gmail.com.';
          statusEl.style.color = '#34d399';
        }
      });
    }

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText('karthikeyanv0069@gmail.com').then(function () {
          const prev = copyBtn.textContent;
          copyBtn.textContent = 'Email copied ✓';
          setTimeout(function () { copyBtn.textContent = prev; }, 2200);
        }).catch(function () {});
      });
    }
  }
})();
