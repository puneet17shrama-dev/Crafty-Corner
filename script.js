/* ============================================
   CRAFTY CORNER — Main JavaScript
   Physics, Gravity, Particles, Dark Mode,
   Preloader, Scroll Reveal, Cart, Filters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────── Preloader ────────────
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 800);
    });
    // Fallback in case 'load' already fired
    setTimeout(() => preloader.classList.add('hidden'), 2500);
  }

  // ──────────── Particle Background ────────────
  const particlesBg = document.querySelector('.particles-bg');
  if (particlesBg) {
    const colors = ['#c4b5fd', '#fca5a5', '#6ee7b7', '#93c5fd', '#fda4af', '#fde68a', '#d8b4fe'];
    for (let i = 0; i < 35; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 12 + 4;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.top = Math.random() * 100 + 100 + '%';
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = Math.random() * 15 + 10 + 's';
      p.style.animationDelay = Math.random() * 10 + 's';
      particlesBg.appendChild(p);
    }
  }

  // ──────────── Dark / Light Mode Toggle ────────────
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('crafty-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('crafty-theme', next);
      updateThemeIcon();
    });
  }

  function updateThemeIcon() {
    if (!themeToggle) return;
    const theme = document.documentElement.getAttribute('data-theme');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // ──────────── Navbar Scroll Effect ────────────
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ──────────── Mobile Menu Toggle ────────────
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ──────────── Scroll Reveal ────────────
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => revealObserver.observe(el));

  // ──────────── Smooth Page Transitions ────────────
  const transitionOverlay = document.querySelector('.page-transition');
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only handle internal page links
    if (href && (href.endsWith('.html') || href === './') && !href.startsWith('http') && !href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (transitionOverlay) {
          transitionOverlay.classList.add('active');
          setTimeout(() => {
            window.location.href = href;
          }, 400);
        } else {
          window.location.href = href;
        }
      });
    }
  });

  // ──────────── Google-Gravity Physics Effect ────────────
  const gravityBtn = document.getElementById('gravity-btn');
  const floatingItems = document.querySelectorAll('.floating-item');
  let gravityActive = false;

  if (gravityBtn && floatingItems.length > 0) {
    gravityBtn.addEventListener('click', () => {
      if (gravityActive) return;
      gravityActive = true;
      gravityBtn.textContent = '🌀 Gravity On!';
      gravityBtn.disabled = true;

      floatingItems.forEach((item) => {
        item.classList.add('gravity-fall');
        // Simple physics: each item gets independent velocity
        let posX = item.offsetLeft;
        let posY = item.offsetTop;
        let velX = (Math.random() - 0.5) * 6;
        let velY = 0;
        const gravity = 0.45;
        const bounce = 0.6;
        const friction = 0.98;
        const floorY = window.innerHeight - 60;
        const wallLeft = 0;
        const wallRight = window.innerWidth - 50;

        item.style.position = 'absolute';
        item.style.left = posX + 'px';
        item.style.top = posY + 'px';

        function step() {
          velY += gravity;
          velX *= friction;
          posX += velX;
          posY += velY;

          // Floor bounce
          if (posY >= floorY) {
            posY = floorY;
            velY = -velY * bounce;
            if (Math.abs(velY) < 1.5) velY = 0;
          }

          // Wall bounces
          if (posX <= wallLeft) {
            posX = wallLeft;
            velX = Math.abs(velX) * bounce;
          }
          if (posX >= wallRight) {
            posX = wallRight;
            velX = -Math.abs(velX) * bounce;
          }

          item.style.left = posX + 'px';
          item.style.top = posY + 'px';

          // Keep animating until settled
          if (Math.abs(velY) > 0.2 || Math.abs(velX) > 0.2 || posY < floorY) {
            requestAnimationFrame(step);
          } else {
            // Enable dragging once settled
            makeDraggable(item);
          }
        }
        requestAnimationFrame(step);
      });

      // Allow reset after 5 seconds
      setTimeout(() => {
        gravityBtn.textContent = '🔄 Reset';
        gravityBtn.disabled = false;
        gravityBtn.onclick = () => location.reload();
      }, 5000);
    });
  }

  // Make a fallen element draggable
  function makeDraggable(el) {
    el.style.cursor = 'grab';
    el.style.pointerEvents = 'auto';
    let isDragging = false;
    let startX, startY, origX, origY;

    el.addEventListener('mousedown', (e) => {
      isDragging = true;
      el.style.cursor = 'grabbing';
      startX = e.clientX;
      startY = e.clientY;
      origX = parseFloat(el.style.left);
      origY = parseFloat(el.style.top);
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      el.style.left = origX + (e.clientX - startX) + 'px';
      el.style.top = origY + (e.clientY - startY) + 'px';
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        el.style.cursor = 'grab';
      }
    });

    // Touch support
    el.addEventListener('touchstart', (e) => {
      isDragging = true;
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      origX = parseFloat(el.style.left);
      origY = parseFloat(el.style.top);
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      el.style.left = origX + (touch.clientX - startX) + 'px';
      el.style.top = origY + (touch.clientY - startY) + 'px';
    }, { passive: true });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // ──────────── Shop — Filter Buttons ────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');

      productCards.forEach(card => {
        const match = category === 'all' || card.getAttribute('data-category') === category;
        card.style.transition = 'opacity 0.4s, transform 0.4s';
        if (match) {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          card.style.display = '';
          // Stagger reveal
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.85)';
          setTimeout(() => { card.style.display = 'none'; }, 400);
        }
      });
    });
  });

  // ──────────── Add-to-Cart Animation ────────────
  const cartNotification = document.querySelector('.cart-notification');
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      // Button pop animation
      btn.classList.add('added');
      btn.textContent = '✓ Added';
      setTimeout(() => {
        btn.classList.remove('added');
        btn.textContent = 'Add to Cart';
      }, 1500);

      // Show notification
      if (cartNotification) {
        const name = btn.closest('.product-card')?.querySelector('.product-card-title')?.textContent || 'Item';
        cartNotification.textContent = `🛒 "${name}" added to cart!`;
        cartNotification.classList.add('show');
        setTimeout(() => cartNotification.classList.remove('show'), 2500);
      }
    });
  });

  // ──────────── Contact Form Submission ────────────
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = '✨ Sent!';
      btn.style.background = 'linear-gradient(135deg, #6ee7b7, #34d399)';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 2000);
    });
  }

  // ──────────── Tilt Effect on Product Cards (Shop) ────────────
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

});
