/* ==========================================================================
   VØLT — Engineered for Velocity
   Main Interactive Engine (Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Product Catalog Data
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'apex-carbon-pro',
      name: 'VØLT Apex Carbon Pro',
      category: 'Run',
      price: 280,
      badge: 'New',
      image: 'assets/img/shoe-1.jpg',
      initials: 'AC',
      desc: 'Full-length forked carbon propulsion plate paired with dual-density PEBA supercritical foam for 86% energy return.',
      colors: [
        { name: 'Volt Lime', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Stealth Red', hex: '#FF3D2E', filter: 'hue-rotate(-78deg) saturate(1.3)' },
        { name: 'Ice Cyan', hex: '#00F0FF', filter: 'hue-rotate(115deg)' }
      ],
      sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12']
    },
    {
      id: 'court-pulse-high',
      name: 'Court Pulse High',
      category: 'Court',
      price: 215,
      badge: 'Pro Spec',
      image: 'assets/img/shoe-2.jpg',
      initials: 'CP',
      desc: 'Carbon heel torsion cradle and 360-degree herringbone traction engineered for explosive lateral cuts on hardwood.',
      colors: [
        { name: 'Volt Obsidian', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Infrared', hex: '#FF3D2E', filter: 'hue-rotate(-75deg) saturate(1.25)' }
      ],
      sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12']
    },
    {
      id: 'aero-shell-jacket',
      name: 'Aero-Shell Wind Jacket',
      category: 'Run',
      price: 195,
      badge: 'New',
      image: 'assets/img/apparel-1.jpg',
      initials: 'AS',
      desc: 'Ultralight 98g Japanese ripstop shell with laser-cut thermal vents, 15K waterproof membrane, and 360° reflective seams.',
      colors: [
        { name: 'Carbon Black', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Glacier Slate', hex: '#00F0FF', filter: 'hue-rotate(120deg)' }
      ],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'kinetic-comp-top',
      name: 'Kinetic Compression Top',
      category: 'Train',
      price: 110,
      badge: '-20%',
      badgeType: 'sale',
      image: 'assets/img/apparel-2.jpg',
      initials: 'KC',
      desc: 'Seamless body-mapped compression knit supporting postural alignment and rapid moisture evaporation during peak intervals.',
      colors: [
        { name: 'Graphite Lime', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Crimson Volt', hex: '#FF3D2E', filter: 'hue-rotate(-80deg)' }
      ],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'smartbell-pro',
      name: 'SmartBell Telemetry 24KG',
      category: 'Train',
      price: 340,
      badge: 'Lab Tech',
      image: 'assets/img/gear-1.jpg',
      initials: 'SB',
      desc: 'Machined anodized aluminum adjustable dumbbell with integrated IMU velocity tracker and real-time rep force LED ring.',
      colors: [
        { name: 'Obsidian', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Titanium', hex: '#8a8a90', filter: 'saturate(0.3) brightness(1.15)' }
      ],
      sizes: ['4–24 KG', '4–36 KG']
    },
    {
      id: 'velo-match-ball',
      name: 'Velo Match Football',
      category: 'Court',
      price: 145,
      badge: 'FIFA Pro',
      image: 'assets/img/gear-2.jpg',
      initials: 'VM',
      desc: 'Thermo-bonded 12-panel flight shell with micro-textured aerodynamic grooves for pinpoint knuckleball stability.',
      colors: [
        { name: 'Volt Neon', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Hyper Red', hex: '#FF3D2E', filter: 'hue-rotate(-78deg)' }
      ],
      sizes: ['Size 5']
    },
    {
      id: 'volt-watch-01',
      name: 'VØLT Watch 01 Titanium',
      category: 'Gear',
      price: 490,
      badge: 'Flagship',
      image: 'assets/img/gear-3.jpg',
      initials: 'W1',
      desc: 'Grade-5 titanium chassis, sapphire AMOLED display, dual-band multi-GNSS telemetry, and 18-day endurance battery.',
      colors: [
        { name: 'Stealth Lime', hex: '#D4FF00', filter: 'hue-rotate(0deg)' },
        { name: 'Cyan Pulse', hex: '#00F0FF', filter: 'hue-rotate(115deg)' }
      ],
      sizes: ['46mm']
    },
    {
      id: 'transit-duffel-45l',
      name: 'Transit Duffel 45L',
      category: 'Gear',
      price: 165,
      badge: '-20%',
      badgeType: 'sale',
      image: 'assets/img/bag-1.jpg',
      initials: 'TD',
      desc: 'Ballistic TPU weatherproof expedition duffel featuring ventilated shoe vault, magnetic compression straps, and laptop sleeve.',
      colors: [
        { name: 'Matte Black', hex: '#D4FF00', filter: 'hue-rotate(0deg)' }
      ],
      sizes: ['45L']
    }
  ];

  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Image Resilience Fallback
     ------------------------------------------------------------------------ */
  function attachImageFallback(img, label) {
    if (!img) return;
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      const parent = img.parentElement;
      if (!parent) return;
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.textContent = label || img.dataset.fallback || 'VØLT';
      img.style.display = 'none';
      parent.insertBefore(fallback, img);
    });
  }

  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    attachImageFallback(img, img.dataset.fallback);
  });

  /* ------------------------------------------------------------------------
     1. Preloader & Hero Staggered Letter Reveal
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderBar = document.getElementById('preloaderBar');
  const heroSection = document.getElementById('hero');

  function splitHeroLetters() {
    let charIndex = 0;
    document.querySelectorAll('#heroHeadline [data-split]').forEach((line) => {
      const text = line.dataset.split || '';
      line.textContent = '';
      for (const ch of text) {
        const span = document.createElement('span');
        span.className = 'hero__char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.transitionDelay = `${charIndex * 32}ms`;
        line.appendChild(span);
        charIndex++;
      }
    });
  }

  function finishPreloader() {
    if (!preloader || preloader.classList.contains('is-done')) return;
    if (preloaderCount) preloaderCount.textContent = '100%';
    if (preloaderBar) preloaderBar.style.width = '100%';
    preloader.classList.add('is-done');
    if (heroSection) heroSection.classList.add('is-ready');
  }

  function runPreloader() {
    splitHeroLetters();
    if (prefersReducedMotion || !preloader) {
      finishPreloader();
      return;
    }

    const duration = 1250;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);
      if (preloaderCount) preloaderCount.textContent = `${pct}%`;
      if (preloaderBar) preloaderBar.style.width = `${pct}%`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(finishPreloader, 140);
      }
    }

    requestAnimationFrame(step);
    // Hard safety fallback so preloader never locks the screen
    setTimeout(finishPreloader, 2200);
  }

  /* ------------------------------------------------------------------------
     2. Custom Cursor & Magnetic Buttons
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorState = {
    tx: -100, ty: -100,
    x: -100, y: -100,
    active: false
  };

  if (!isTouchDevice && !prefersReducedMotion && cursorDot && cursorRing) {
    document.body.classList.add('has-custom-cursor');

    window.addEventListener('mousemove', (e) => {
      cursorState.tx = e.clientX;
      cursorState.ty = e.clientY;
      if (!cursorState.active) {
        cursorState.x = e.clientX;
        cursorState.y = e.clientY;
        cursorState.active = true;
      }

      const target = e.target;
      const isProduct = target.closest('.product-card__media');
      const isInteractive = target.closest('a, button, input, .filter-tab, .lab-swatch, .size-chip, .cat-panel');

      cursorRing.classList.toggle('is-view', Boolean(isProduct));
      cursorRing.classList.toggle('is-hover', Boolean(!isProduct && isInteractive));
    }, { passive: true });

    // Magnetic CTA pull
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Smart Navigation & Mobile Menu
     ------------------------------------------------------------------------ */
  const mainNav = document.getElementById('mainNav');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenu || !burgerBtn) return;
    const open = forceClose ? false : !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => toggleMobileMenu());
  }

  document.querySelectorAll('.mobile-menu__link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* ------------------------------------------------------------------------
     4. Live Drop Countdown
     ------------------------------------------------------------------------ */
  const countdownEl = document.getElementById('dropCountdown');
  let remainingSec = 2 * 3600 + 14 * 60 + 33;

  function updateCountdown() {
    if (!countdownEl) return;
    const h = String(Math.floor(remainingSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((remainingSec % 3600) / 60)).padStart(2, '0');
    const s = String(remainingSec % 60).padStart(2, '0');
    countdownEl.textContent = `${h}:${m}:${s}`;
    remainingSec = remainingSec > 0 ? remainingSec - 1 : 2 * 3600 + 14 * 60 + 33;
  }
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     5. Hero Canvas Particle / Speed-Line Field (Pauses Offscreen)
     ------------------------------------------------------------------------ */
  const heroCanvas = document.getElementById('heroCanvas');
  const ctx = heroCanvas ? heroCanvas.getContext('2d') : null;
  let heroVisible = true;
  let canvasW = 0;
  let canvasH = 0;
  const pointer = { x: 0.5, y: 0.5 };
  const particles = [];

  function initHeroCanvas() {
    if (!heroCanvas || !ctx) return;
    const resize = () => {
      const rect = heroCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = rect.width;
      canvasH = rect.height;
      heroCanvas.width = canvasW * dpr;
      heroCanvas.height = canvasH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = isTouchDevice ? 26 : 54;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvasW,
        y: Math.random() * canvasH,
        len: 28 + Math.random() * 75,
        speed: 1.8 + Math.random() * 4.2,
        alpha: 0.1 + Math.random() * 0.35
      });
    }

    if (!isTouchDevice) {
      window.addEventListener('mousemove', (e) => {
        pointer.x = e.clientX / window.innerWidth;
        pointer.y = e.clientY / window.innerHeight;
      }, { passive: true });
    }

    const heroObserver = new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    heroObserver.observe(heroSection);
  }

  function drawHeroParticles() {
    if (!ctx || !heroVisible || prefersReducedMotion) return;
    ctx.clearRect(0, 0, canvasW, canvasH);
    const windX = (pointer.x - 0.5) * 4.5 + 1.8;
    const windY = (pointer.y - 0.5) * 1.6;

    for (const p of particles) {
      p.x += p.speed * windX;
      p.y += p.speed * windY;

      if (p.x > canvasW + p.len) p.x = -p.len;
      if (p.x < -p.len) p.x = canvasW + p.len;
      if (p.y > canvasH + 20) p.y = -20;
      if (p.y < -20) p.y = canvasH + 20;

      ctx.strokeStyle = `rgba(212, 255, 0, ${p.alpha})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.len * 0.65 * Math.sign(windX || 1), p.y - windY * 6);
      ctx.stroke();
    }
  }

  /* ------------------------------------------------------------------------
     6. Dual Infinite Marquee Setup
     ------------------------------------------------------------------------ */
  const marqueeRow1 = document.getElementById('marqueeRow1');
  const marqueeRow2 = document.getElementById('marqueeRow2');
  const marqueeState = { x1: 0, x2: 0, w1: 0, w2: 0 };

  function initMarquee() {
    [marqueeRow1, marqueeRow2].forEach((row) => {
      if (!row) return;
      const track = row.querySelector('.marquee-track');
      if (!track) return;
      // Duplicate track once for seamless infinite loop
      row.appendChild(track.cloneNode(true));
      row.appendChild(track.cloneNode(true));
    });

    const measure = () => {
      if (marqueeRow1) marqueeState.w1 = marqueeRow1.firstElementChild.offsetWidth || 1000;
      if (marqueeRow2) marqueeState.w2 = marqueeRow2.firstElementChild.offsetWidth || 1000;
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
  }

  function updateMarquee() {
    if (prefersReducedMotion) return;
    const boost = Math.min(Math.abs(scrollVelocity) * 0.08, 6);
    const speed = 0.85 + boost;

    if (marqueeRow1 && marqueeState.w1) {
      marqueeState.x1 -= speed;
      if (marqueeState.x1 <= -marqueeState.w1) marqueeState.x1 += marqueeState.w1;
      marqueeRow1.style.transform = `translate3d(${marqueeState.x1}px, 0, 0)`;
    }

    if (marqueeRow2 && marqueeState.w2) {
      marqueeState.x2 += speed * 0.82;
      if (marqueeState.x2 >= 0) marqueeState.x2 -= marqueeState.w2;
      marqueeRow2.style.transform = `translate3d(${marqueeState.x2}px, 0, 0)`;
    }
  }

  /* ------------------------------------------------------------------------
     7. Products Grid, FLIP Filtering, 3D Tilt & Glare
     ------------------------------------------------------------------------ */
  const productsGrid = document.getElementById('productsGrid');
  let activeFilter = 'All';

  function renderProducts() {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    PRODUCTS.forEach((product) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.id = product.id;
      card.dataset.category = product.category;

      const swatchesHtml = product.colors.map((c, idx) => `
        <button class="swatch-dot ${idx === 0 ? 'is-active' : ''}"
                style="background:${c.hex}"
                data-color-idx="${idx}"
                aria-label="${product.name} in ${c.name}"></button>
      `).join('');

      card.innerHTML = `
        <div class="product-card__glare" aria-hidden="true"></div>
        <div class="product-card__media">
          ${product.badge ? `<span class="product-card__badge ${product.badgeType === 'sale' ? 'product-card__badge--sale' : ''}">${product.badge}</span>` : ''}
          <img src="${product.image}" alt="${product.name}" class="product-card__img" data-fallback="${product.initials}" loading="lazy" />
          <button class="product-card__quick" data-qv="${product.id}">Quick View</button>
        </div>
        <div class="product-card__body">
          <div class="product-card__top">
            <span class="product-card__cat">${product.category}</span>
            <div class="product-card__swatches">${swatchesHtml}</div>
          </div>
          <h3 class="product-card__title">${product.name}</h3>
          <div class="product-card__footer">
            <span class="product-card__price">$${product.price}</span>
            <button class="product-card__add" data-add="${product.id}">Add to Bag</button>
          </div>
        </div>
      `;

      const img = card.querySelector('.product-card__img');
      attachImageFallback(img, product.initials);

      // Swatch click updates image filter & selected colorway
      card.querySelectorAll('.swatch-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          card.querySelectorAll('.swatch-dot').forEach((d) => d.classList.remove('is-active'));
          dot.classList.add('is-active');
          const c = product.colors[Number(dot.dataset.colorIdx)];
          if (c && img) img.style.filter = c.filter;
        });
      });

      // 3D Tilt & Glare (Desktop hover only)
      if (!isTouchDevice && !prefersReducedMotion) {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (0.5 - py) * 10;
          const ry = (px - 0.5) * 10;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
          card.style.setProperty('--mx', `${px * 100}%`);
          card.style.setProperty('--my', `${py * 100}%`);
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }

      productsGrid.appendChild(card);
    });
  }

  function filterProducts(category) {
    if (!productsGrid) return;
    activeFilter = category;

    document.querySelectorAll('.filter-tab').forEach((tab) => {
      const match = tab.dataset.filter === category;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
    });

    const cards = Array.from(productsGrid.children);
    // FLIP First: record positions of visible cards
    const firstRects = new Map();
    cards.forEach((c) => {
      if (c.style.display !== 'none') {
        firstRects.set(c, c.getBoundingClientRect());
      }
    });

    // Apply visibility
    cards.forEach((c) => {
      const show = category === 'All' || c.dataset.category === category;
      c.style.display = show ? 'flex' : 'none';
    });

    if (prefersReducedMotion) return;

    // FLIP Last & Invert
    cards.forEach((c) => {
      if (c.style.display === 'none') return;
      const first = firstRects.get(c);
      const last = c.getBoundingClientRect();
      if (first) {
        const dx = first.left - last.left;
        const dy = first.top - last.top;
        c.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(0.96)`, opacity: 0.7 },
            { transform: 'translate(0, 0) scale(1)', opacity: 1 }
          ],
          { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      } else {
        c.animate(
          [
            { transform: 'scale(0.92) translateY(16px)', opacity: 0 },
            { transform: 'scale(1) translateY(0)', opacity: 1 }
          ],
          { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }
    });
  }

  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => filterProducts(tab.dataset.filter));
  });

  // Jump links from Nav / Categories / Footer
  document.querySelectorAll('[data-filter-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      filterProducts(link.dataset.filterJump);
    });
  });

  /* ------------------------------------------------------------------------
     8. Horizontal Scroll Categories (Sticky on Desktop)
     ------------------------------------------------------------------------ */
  const hscrollSection = document.getElementById('categories');
  const hscrollTrack = document.getElementById('hscrollTrack');
  const catImages = document.querySelectorAll('.cat-panel__img');
  let hscrollMaxX = 0;

  function layoutHorizontalScroll() {
    if (!hscrollSection || !hscrollTrack) return;
    if (window.innerWidth <= 1024) {
      hscrollSection.style.height = 'auto';
      hscrollTrack.style.transform = '';
      catImages.forEach((img) => { img.style.transform = ''; });
      return;
    }

    const totalWidth = hscrollTrack.scrollWidth;
    hscrollMaxX = Math.max(0, totalWidth - window.innerWidth + 64);
    hscrollSection.style.height = `${window.innerHeight + hscrollMaxX}px`;
  }

  function updateHorizontalScroll() {
    if (!hscrollSection || !hscrollTrack || window.innerWidth <= 1024) return;
    const rect = hscrollSection.getBoundingClientRect();
    const scrollable = hscrollSection.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    const tx = -progress * hscrollMaxX;
    hscrollTrack.style.transform = `translate3d(${tx}px, 0, 0)`;

    // Subtle parallax shift on each panel image
    catImages.forEach((img, idx) => {
      const shift = (progress - 0.5) * 24 * (idx % 2 === 0 ? 1 : 0.75);
      img.style.transform = `translate3d(${shift}px, 0, 0) scale(1.06)`;
    });
  }

  layoutHorizontalScroll();
  window.addEventListener('resize', layoutHorizontalScroll, { passive: true });

  /* ------------------------------------------------------------------------
     9. VØLT LAB — Shoe Configurator
     ------------------------------------------------------------------------ */
  const labStage = document.getElementById('labStage');
  const labGlow = document.getElementById('labGlow');
  const labShoeImg = document.getElementById('labShoeImg');
  const labColorName = document.getElementById('labColorName');
  const labColorTag = document.getElementById('labColorTag');
  const labSizeLabel = document.getElementById('labSizeLabel');
  const labAddBtn = document.getElementById('labAddBtn');

  let labSelectedColor = 'Volt Lime';
  let labSelectedSize = 'US 10';
  let labRingColor = '#D4FF00';

  document.querySelectorAll('#labSwatches .lab-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#labSwatches .lab-swatch').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      labSelectedColor = btn.dataset.color;
      labRingColor = btn.dataset.ring;
      if (labColorName) labColorName.textContent = labSelectedColor;
      if (labColorTag) labColorTag.textContent = `${labSelectedColor.toUpperCase()} / OBSIDIAN`;
      if (labGlow) labGlow.style.setProperty('--lab-glow', btn.dataset.glow);
      if (labShoeImg) {
        labShoeImg.style.filter = `${btn.dataset.filter} drop-shadow(0 28px 40px rgba(0,0,0,0.75))`;
      }
      document.querySelectorAll('#labSpecs .spec-ring__fg').forEach((ring) => {
        ring.style.stroke = labRingColor;
      });
    });
  });

  document.querySelectorAll('#labSizes .size-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#labSizes .size-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      labSelectedSize = chip.dataset.size;
      if (labSizeLabel) labSizeLabel.textContent = labSelectedSize;
    });
  });

  if (labAddBtn) {
    labAddBtn.addEventListener('click', () => {
      const baseProduct = PRODUCTS[0];
      addToCart(baseProduct, labSelectedSize, labSelectedColor, labShoeImg);
    });
  }

  // Animate Lab SVG spec rings when visible
  const labSpecsEl = document.getElementById('labSpecs');
  if (labSpecsEl) {
    const ringObserver = new IntersectionObserver((entries, obs) => {
      if (!entries[0].isIntersecting) return;
      const circumference = 2 * Math.PI * 26;
      labSpecsEl.querySelectorAll('.spec-ring__fg').forEach((circle) => {
        const pct = Number(circle.dataset.pct || 80);
        circle.style.strokeDashoffset = String(circumference * (1 - pct / 100));
      });
      obs.disconnect();
    }, { threshold: 0.35 });
    ringObserver.observe(labSpecsEl);
  }

  /* ------------------------------------------------------------------------
     10. Performance Stats Count-Up & SVG Telemetry Line Draw
     ------------------------------------------------------------------------ */
  const telemetryPath = document.getElementById('telemetryPath');
  let pathLength = 0;

  if (telemetryPath) {
    pathLength = telemetryPath.getTotalLength();
    telemetryPath.style.strokeDasharray = `${pathLength}`;
    telemetryPath.style.strokeDashoffset = `${pathLength}`;
  }

  function updateTelemetryDraw() {
    if (!telemetryPath || !pathLength) return;
    const section = document.getElementById('stats');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const start = window.innerHeight * 0.88;
    const end = window.innerHeight * 0.22;
    const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
    telemetryPath.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
  }

  const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1350;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('.stat-card__num').forEach((num) => statObserver.observe(num));

  /* ------------------------------------------------------------------------
     11. Testimonials Draggable & Auto Carousel
     ------------------------------------------------------------------------ */
  const revViewport = document.getElementById('reviewsViewport');
  const revTrack = document.getElementById('reviewsTrack');
  const revPrev = document.getElementById('revPrev');
  const revNext = document.getElementById('revNext');
  let revIndex = 0;
  let isDraggingRev = false;
  let dragStartX = 0;
  let revAutoTimer = null;

  function getVisibleReviews() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function goReview(nextIdx) {
    if (!revTrack) return;
    const cards = revTrack.children;
    const maxIdx = Math.max(0, cards.length - getVisibleReviews());
    revIndex = nextIdx < 0 ? maxIdx : nextIdx > maxIdx ? 0 : nextIdx;
    const cardWidth = cards[0] ? cards[0].getBoundingClientRect().width + 24 : 0;
    revTrack.style.transform = `translate3d(${-revIndex * cardWidth}px, 0, 0)`;
  }

  function startReviewAuto() {
    if (prefersReducedMotion) return;
    clearInterval(revAutoTimer);
    revAutoTimer = setInterval(() => goReview(revIndex + 1), 4600);
  }

  if (revPrev) revPrev.addEventListener('click', () => { goReview(revIndex - 1); startReviewAuto(); });
  if (revNext) revNext.addEventListener('click', () => { goReview(revIndex + 1); startReviewAuto(); });

  if (revViewport) {
    revViewport.addEventListener('pointerdown', (e) => {
      isDraggingRev = true;
      dragStartX = e.clientX;
      revViewport.classList.add('is-dragging');
      clearInterval(revAutoTimer);
    });
    window.addEventListener('pointerup', (e) => {
      if (!isDraggingRev) return;
      isDraggingRev = false;
      revViewport.classList.remove('is-dragging');
      const delta = e.clientX - dragStartX;
      if (Math.abs(delta) > 45) {
        goReview(delta < 0 ? revIndex + 1 : revIndex - 1);
      }
      startReviewAuto();
    });
    window.addEventListener('resize', () => goReview(revIndex), { passive: true });
    startReviewAuto();
  }

  /* ------------------------------------------------------------------------
     12. Newsletter Validation & Feedback
     ------------------------------------------------------------------------ */
  const clubForm = document.getElementById('clubForm');
  const clubEmail = document.getElementById('clubEmail');
  const clubMsg = document.getElementById('clubMsg');

  if (clubForm) {
    clubForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (clubEmail?.value || '').trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

      if (!valid) {
        if (clubMsg) {
          clubMsg.textContent = 'Enter a valid athlete email address.';
          clubMsg.className = 'club-msg is-error';
        }
        return;
      }

      if (clubMsg) {
        clubMsg.textContent = 'Welcome to VØLT Club — Prototype Drop Pass sent.';
        clubMsg.className = 'club-msg is-success';
      }
      if (clubEmail) clubEmail.value = '';
      showToast('Early access pass unlocked ✓');
    });
  }

  /* ------------------------------------------------------------------------
     13. Cart State, Drawer, Fly-to-Cart, Quick View & Search Modals
     ------------------------------------------------------------------------ */
  const STORAGE_KEY = 'volt_cart_v1';
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    cart = [];
  }

  const backdrop = document.getElementById('backdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartCountHead = document.getElementById('cartCountHead');
  const cartItemsEl = document.getElementById('cartItems');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const quickViewModal = document.getElementById('quickViewModal');
  const qvContent = document.getElementById('qvContent');
  const closeQvBtn = document.getElementById('closeQvBtn');

  const searchModal = document.getElementById('searchModal');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const toastStack = document.getElementById('toastStack');

  function showToast(msg) {
    if (!toastStack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    toastStack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage unavailable; keep in-memory
    }
  }

  function renderCart() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (cartBadge) cartBadge.textContent = String(totalQty);
    if (cartCountHead) cartCountHead.textContent = String(totalQty);
    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toLocaleString()}`;

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Your performance bag is empty.</p>
          <button class="btn-ghost" id="browseDropBtn">Browse Drop 04</button>
        </div>
      `;
      const browseBtn = document.getElementById('browseDropBtn');
      if (browseBtn) browseBtn.addEventListener('click', closeAllOverlays);
      return;
    }

    cartItemsEl.innerHTML = '';
    cart.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item__img" />
        <div class="cart-item__info">
          <div class="cart-item__title">${item.name}</div>
          <div class="cart-item__meta">${item.color} · ${item.size}</div>
          <div class="cart-item__row">
            <div class="qty-ctrl">
              <button data-qty-delta="-1" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button data-qty-delta="1" aria-label="Increase quantity">+</button>
            </div>
            <strong>$${item.price * item.qty}</strong>
            <button class="cart-remove">Remove</button>
          </div>
        </div>
      `;

      row.querySelectorAll('[data-qty-delta]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const delta = Number(btn.dataset.qtyDelta);
          item.qty += delta;
          if (item.qty <= 0) cart.splice(index, 1);
          saveCart();
          renderCart();
        });
      });

      row.querySelector('.cart-remove').addEventListener('click', () => {
        cart.splice(index, 1);
        saveCart();
        renderCart();
      });

      cartItemsEl.appendChild(row);
    });
  }

  function flyToCart(sourceImg) {
    if (prefersReducedMotion || !sourceImg || !openCartBtn) return;
    const srcRect = sourceImg.getBoundingClientRect();
    const dstRect = openCartBtn.getBoundingClientRect();
    if (!srcRect.width || !srcRect.height) return;

    const clone = document.createElement('img');
    clone.src = sourceImg.src;
    clone.className = 'fly-clone';
    clone.style.left = `${srcRect.left}px`;
    clone.style.top = `${srcRect.top}px`;
    clone.style.width = `${srcRect.width}px`;
    clone.style.height = `${srcRect.height}px`;
    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
      const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
      clone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.12)`;
      clone.style.opacity = '0.2';
    });

    setTimeout(() => clone.remove(), 700);
  }

  function pulseCartBadge() {
    if (!cartBadge) return;
    cartBadge.classList.add('is-pulse');
    setTimeout(() => cartBadge.classList.remove('is-pulse'), 320);
  }

  function addToCart(product, size, color, sourceImgEl) {
    const chosenSize = size || product.sizes[0];
    const chosenColor = color || product.colors[0].name;

    const existing = cart.find(
      (i) => i.id === product.id && i.size === chosenSize && i.color === chosenColor
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    flyToCart(sourceImgEl);
    pulseCartBadge();
    showToast(`Added ${product.name} (${chosenSize})`);
  }

  function closeAllOverlays() {
    backdrop?.classList.remove('is-open');
    cartDrawer?.classList.remove('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'true');
    quickViewModal?.classList.remove('is-open');
    quickViewModal?.setAttribute('aria-hidden', 'true');
    searchModal?.classList.remove('is-open');
    searchModal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function openCart() {
    closeAllOverlays();
    backdrop?.classList.add('is-open');
    cartDrawer?.classList.add('is-open');
    cartDrawer?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !qvContent || !quickViewModal) return;

    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;

    qvContent.innerHTML = `
      <div class="qv-media">
        <img src="${product.image}" alt="${product.name}" id="qvImg" data-fallback="${product.initials}" />
      </div>
      <div class="qv-body">
        <span class="eyebrow">${product.category}</span>
        <h3 class="qv-title" id="qvTitle">${product.name}</h3>
        <div class="qv-price">$${product.price}</div>
        <p class="qv-desc">${product.desc}</p>
        <div>
          <div class="lab-group-label"><span>Size</span><span>${selectedSize}</span></div>
          <div class="lab-sizes" id="qvSizes">
            ${product.sizes.map((s, idx) => `<button class="size-chip ${idx === 0 ? 'is-active' : ''}" data-size="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <button class="btn-primary" id="qvAddBtn" style="justify-content: center;">Add to Bag — $${product.price}</button>
      </div>
    `;

    const qvImg = document.getElementById('qvImg');
    attachImageFallback(qvImg, product.initials);

    qvContent.querySelectorAll('#qvSizes .size-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        qvContent.querySelectorAll('#qvSizes .size-chip').forEach((c) => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        selectedSize = chip.dataset.size;
      });
    });

    document.getElementById('qvAddBtn').addEventListener('click', () => {
      addToCart(product, selectedSize, selectedColor, qvImg);
      closeAllOverlays();
    });

    closeAllOverlays();
    backdrop?.classList.add('is-open');
    quickViewModal.classList.add('is-open');
    quickViewModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function renderSearch(query = '') {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );

    searchResults.innerHTML = matches.length
      ? matches.map((p) => `
          <button class="search-row" data-qv="${p.id}">
            <img src="${p.image}" alt="${p.name}" />
            <div style="flex:1">
              <div class="cart-item__title">${p.name}</div>
              <div class="cart-item__meta">${p.category}</div>
            </div>
            <strong>$${p.price}</strong>
          </button>
        `).join('')
      : '<p class="cart-item__meta">No matching gear found.</p>';
  }

  // Global delegated click handlers for Add to Bag & Quick View
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const product = PRODUCTS.find((p) => p.id === addBtn.dataset.add);
      if (product) {
        const card = addBtn.closest('.product-card');
        const img = card?.querySelector('.product-card__img');
        const activeSwatch = card?.querySelector('.swatch-dot.is-active');
        const colorIdx = activeSwatch ? Number(activeSwatch.dataset.colorIdx) : 0;
        const colorName = product.colors[colorIdx]?.name || product.colors[0].name;
        addToCart(product, product.sizes[0], colorName, img);
      }
      return;
    }

    const qvBtn = e.target.closest('[data-qv]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.qv);
    }
  });

  openCartBtn?.addEventListener('click', openCart);
  closeCartBtn?.addEventListener('click', closeAllOverlays);
  closeQvBtn?.addEventListener('click', closeAllOverlays);
  backdrop?.addEventListener('click', closeAllOverlays);

  openSearchBtn?.addEventListener('click', () => {
    closeAllOverlays();
    backdrop?.classList.add('is-open');
    searchModal?.classList.add('is-open');
    searchModal?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    renderSearch('');
    setTimeout(() => searchInput?.focus(), 80);
  });
  closeSearchBtn?.addEventListener('click', closeAllOverlays);
  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));

  checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add gear to your bag first');
      return;
    }
    showToast('Proceeding to VØLT Express Checkout...');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      toggleMobileMenu(true);
    }
  });

  /* ------------------------------------------------------------------------
     14. Scroll Reveal Observer & Unified rAF Loop
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;
    scrollVelocity = currentY - lastScrollY;

    if (mainNav) {
      mainNav.classList.toggle('is-scrolled', currentY > 24);
      if (currentY > 140 && scrollVelocity > 4) {
        mainNav.classList.add('is-hidden');
      } else if (scrollVelocity < -3 || currentY < 80) {
        mainNav.classList.remove('is-hidden');
      }
    }

    lastScrollY = currentY;
    updateHorizontalScroll();
    updateTelemetryDraw();
  }, { passive: true });

  // Unified single requestAnimationFrame loop for cursor, particles, and marquee
  function masterFrame() {
    // 1. Lagging custom cursor
    if (cursorState.active && cursorDot && cursorRing) {
      cursorState.x += (cursorState.tx - cursorState.x) * 0.18;
      cursorState.y += (cursorState.ty - cursorState.y) * 0.18;
      cursorDot.style.transform = `translate3d(${cursorState.tx}px, ${cursorState.ty}px, 0)`;
      cursorRing.style.transform = `translate3d(${cursorState.x}px, ${cursorState.y}px, 0)`;
    }

    // 2. Hero particle speed-lines
    drawHeroParticles();

    // 3. Scroll-accelerated marquee
    scrollVelocity *= 0.92;
    updateMarquee();

    requestAnimationFrame(masterFrame);
  }

  /* ------------------------------------------------------------------------
     Boot Sequence
     ------------------------------------------------------------------------ */
  renderProducts();
  renderCart();
  initHeroCanvas();
  initMarquee();
  runPreloader();
  updateHorizontalScroll();
  updateTelemetryDraw();
  requestAnimationFrame(masterFrame);
})();
