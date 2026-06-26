/* ================================================================
   INDIAWEBSOFT — PREMIUM REDESIGN JAVASCRIPT ENGINE
   Particle Network, Custom Cursor Physics, Magnetic Buttons,
   3D Tilt, Animated Counters, Typewriter, Scroll Reveals & more
   ================================================================ */

(function () {
    'use strict';

    /* ─── 0. LOADING SCREEN ─── */
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('done');
                // Start hero reveals after loader hides
                setTimeout(triggerHeroReveals, 250);
            }, 2200);
        }
    });

    /* ─── 1. SCROLL PROGRESS BAR ─── */
    const scrollProg = document.getElementById('scroll-progress');
    function updateScrollProgress() {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        if (scrollProg) scrollProg.style.width = pct + '%';
    }

    /* ─── 2. CUSTOM CURSOR ─── */
    const cDot = document.getElementById('cursor-dot');
    const cRing = document.getElementById('cursor-ring');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cDot) {
            cDot.style.transform = `translate(${mouseX}px,${mouseY}px) translate(-50%,-50%)`;
        }
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        if (cRing) {
            cRing.style.transform = `translate(${ringX}px,${ringY}px) translate(-50%,-50%)`;
        }
        requestAnimationFrame(animateRing);
    }
    animateRing();

    // Cursor hover state
    const hoverEls = 'a, button, .nav-link, .type-btn, .tab-btn, .feat-opt, .faq-q, .service-card, .tech-card, .testi-card, .magnetic-btn, .magnetic-micro, .cta-btn, input, select, textarea, .control-btn, .tc-btn, .sc-link';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(hoverEls)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(hoverEls)) document.body.classList.remove('cursor-hover');
    });

    /* ─── 3. PARTICLE NETWORK ─── */
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particles = [];
    const PARTICLE_COUNT = 70;
    const CONNECT_DIST = 140;
    const MOUSE_DIST = 180;
    let canvasW, canvasH;

    function resizeCanvas() {
        if (!canvas) return;
        canvasW = window.innerWidth;
        canvasH = window.innerHeight;
        canvas.width = canvasW;
        canvas.height = canvasH;
    }

    function createParticle() {
        return {
            x: Math.random() * canvasW,
            y: Math.random() * canvasH,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: Math.random() * 1.5 + 0.5,
            alpha: Math.random() * 0.3 + 0.15
        };
    }

    function initParticles() {
        resizeCanvas();
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(createParticle());
    }

    function drawParticles() {
        if (!ctx) return;
        ctx.clearRect(0, 0, canvasW, canvasH);

        const isLight = document.documentElement.classList.contains('light');
        const dotColor = isLight ? '15,23,42' : '148,163,184';
        const lineColor = isLight ? '15,23,42' : '59,130,246';

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            // Move
            p.x += p.vx;
            p.y += p.vy;
            // Bounce
            if (p.x < 0 || p.x > canvasW) p.vx *= -1;
            if (p.y < 0 || p.y > canvasH) p.vy *= -1;

            // Draw dot
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${dotColor},${p.alpha})`;
            ctx.fill();

            // Connect to nearby particles
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x, dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < CONNECT_DIST) {
                    const alpha = (1 - dist / CONNECT_DIST) * 0.12;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(${lineColor},${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }

            // Connect to cursor (spider trap effect)
            const dx2 = p.x - mouseX, dy2 = p.y - (mouseY + window.scrollY);
            // We need viewport-relative mouse position for fixed canvas
            const dxv = p.x - mouseX, dyv = p.y - mouseY;
            const distV = Math.sqrt(dxv * dxv + dyv * dyv);
            if (distV < MOUSE_DIST) {
                const alpha = (1 - distV / MOUSE_DIST) * 0.3;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouseX, mouseY);
                ctx.strokeStyle = `rgba(${lineColor},${alpha})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();

                // Gentle gravity pull toward cursor
                p.vx += (mouseX - p.x) * 0.00008;
                p.vy += (mouseY - p.y) * 0.00008;
            }
        }
        requestAnimationFrame(drawParticles);
    }

    if (canvas) {
        initParticles();
        drawParticles();
        window.addEventListener('resize', () => {
            resizeCanvas();
        });
    }

    /* ─── 4. MAGNETIC BUTTON EFFECT ─── */
    function initMagnetic() {
        document.querySelectorAll('.magnetic-btn').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const r = el.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const cy = r.top + r.height / 2;
                const dx = (e.clientX - cx) * 0.25;
                const dy = (e.clientY - cy) * 0.25;
                el.style.transform = `translate(${dx}px,${dy}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
        document.querySelectorAll('.magnetic-micro').forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const r = el.getBoundingClientRect();
                const cx = r.left + r.width / 2;
                const cy = r.top + r.height / 2;
                const dx = (e.clientX - cx) * 0.15;
                const dy = (e.clientY - cy) * 0.15;
                el.style.transform = `translate(${dx}px,${dy}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }
    initMagnetic();

    /* ─── 5. 3D TILT EFFECT ─── */
    function initTilt() {
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width;
                const y = (e.clientY - r.top) / r.height;
                const rotY = (x - 0.5) * 12;
                const rotX = (0.5 - y) * 12;
                card.style.transform = `perspective(800px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }
    initTilt();

    /* ─── 5b. SERVICE CARD GLOW FOLLOW ─── */
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    /* ─── 5c. ANIMATED GRADIENT BORDER ANGLE ─── */
    let borderAngle = 0;
    function rotateBorders() {
        borderAngle = (borderAngle + 0.5) % 360;
        document.querySelectorAll('.sc-border-anim').forEach(el => {
            el.style.setProperty('--angle', borderAngle + 'deg');
        });
        requestAnimationFrame(rotateBorders);
    }
    rotateBorders();

    /* ─── 6. TYPEWRITER ─── */
    const typeEl = document.getElementById('hero-typewriter');
    const typeWords = ['Web Apps', 'Mobile Solutions', 'E-commerce', 'Custom CRMs', 'Enterprise ERPs', 'SaaS Platforms'];
    let typeIdx = 0, charIdx = 0, isDeleting = false;

    function typewriterLoop() {
        if (!typeEl) return;
        const word = typeWords[typeIdx];
        if (!isDeleting) {
            typeEl.textContent = word.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === word.length) {
                isDeleting = true;
                setTimeout(typewriterLoop, 2000);
                return;
            }
            setTimeout(typewriterLoop, 80);
        } else {
            typeEl.textContent = word.slice(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                isDeleting = false;
                typeIdx = (typeIdx + 1) % typeWords.length;
                setTimeout(typewriterLoop, 400);
                return;
            }
            setTimeout(typewriterLoop, 40);
        }
    }
    setTimeout(typewriterLoop, 2800);

    /* ─── 7. HERO REVEALS ─── */
    function triggerHeroReveals() {
        document.querySelectorAll('.reveal-item').forEach(el => el.classList.add('revealed'));
    }

    /* ─── 8. SCROLL REVEAL ─── */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObserver.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

    /* ─── 9. ANIMATED COUNTERS ─── */
    function animateCounter(el) {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                animateCounter(e.target);
                counterObserver.unobserve(e.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

    /* ─── 10. SKILL BAR ANIMATION ─── */
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('animated');
                skillObserver.unobserve(e.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));

    /* ─── 11. NAVBAR SCROLL ─── */
    const nav = document.getElementById('main-nav');
    function handleNavScroll() {
        if (nav) {
            if (window.scrollY > 30) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        }
    }

    /* Active nav-link highlight on scroll */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    function highlightNav() {
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 160;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    }

    /* Scroll event consolidation */
    window.addEventListener('scroll', () => {
        updateScrollProgress();
        handleNavScroll();
        highlightNav();
    }, { passive: true });

    /* ─── 12. MOBILE NAV ─── */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navPanel = document.getElementById('nav-panel');
    if (mobileToggle && navPanel) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navPanel.classList.toggle('open');
        });
        navPanel.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('open');
                navPanel.classList.remove('open');
            });
        });
    }

    /* ─── 13. THEME TOGGLE ─── */
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        // Load saved theme
        const saved = localStorage.getItem('iws-theme');
        if (saved === 'light') document.documentElement.classList.add('light');

        themeBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('light');
            const isLight = document.documentElement.classList.contains('light');
            localStorage.setItem('iws-theme', isLight ? 'light' : 'dark');
        });
    }

    /* ─── 14. TECH TABS ─── */
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tech-panel').forEach(p => p.classList.remove('active'));
            const panel = document.getElementById('panel-' + btn.dataset.tab);
            if (panel) {
                panel.classList.add('active');
                // Trigger skill-fill animation in the new panel
                panel.querySelectorAll('.skill-fill').forEach(el => {
                    el.classList.remove('animated');
                    void el.offsetWidth; // reflow
                    el.classList.add('animated');
                });
                // Re-init tilt for new cards
                panel.querySelectorAll('.tilt-card').forEach(card => {
                    card.addEventListener('mousemove', (e) => {
                        const r = card.getBoundingClientRect();
                        const x = (e.clientX - r.left) / r.width;
                        const y = (e.clientY - r.top) / r.height;
                        const rotY = (x - 0.5) * 12;
                        const rotX = (0.5 - y) * 12;
                        card.style.transform = `perspective(800px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.02)`;
                    });
                    card.addEventListener('mouseleave', () => {
                        card.style.transform = '';
                    });
                });
            }
        });
    });

    /* ─── 15. ESTIMATOR ─── */
    const typeBtns = document.querySelectorAll('.type-btn');
    const pageSlider = document.getElementById('page-slider');
    const pageVal = document.getElementById('page-val');
    const featCheckboxes = document.querySelectorAll('.feat-opt input');
    const sumType = document.getElementById('sum-type');
    const sumPages = document.getElementById('sum-pages');
    const calcPrice = document.getElementById('calc-price');
    const calcTimeline = document.getElementById('calc-timeline');

    let selectedBase = 150000, selectedPerPage = 10000;

    function recalcEstimate() {
        const pages = parseInt(pageSlider ? pageSlider.value : 10);
        if (pageVal) pageVal.textContent = pages;
        if (sumPages) sumPages.textContent = pages + ' Screens';

        let featureCost = 0;
        featCheckboxes.forEach(cb => { if (cb.checked) featureCost += parseInt(cb.value); });

        const total = selectedBase + (pages * selectedPerPage) + featureCost;

        if (calcPrice) calcPrice.textContent = '₹' + total.toLocaleString('en-IN');

        // Timeline calculation
        let weeks;
        if (total < 100000) weeks = '2 – 3 Weeks';
        else if (total < 200000) weeks = '3 – 5 Weeks';
        else if (total < 400000) weeks = '5 – 8 Weeks';
        else weeks = '8 – 12 Weeks';
        if (calcTimeline) calcTimeline.textContent = weeks;
    }

    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedBase = parseInt(btn.dataset.base);
            selectedPerPage = parseInt(btn.dataset.pc);
            if (sumType) sumType.textContent = btn.querySelector('span').textContent;
            recalcEstimate();
        });
    });

    if (pageSlider) {
        pageSlider.addEventListener('input', recalcEstimate);
    }
    featCheckboxes.forEach(cb => cb.addEventListener('change', recalcEstimate));
    recalcEstimate();

    /* ─── 16. TESTIMONIAL SLIDER ─── */
    const testiTrack = document.getElementById('testi-track');
    const testiDots = document.getElementById('testi-dots');
    let testiIdx = 0;
    let testiCount = 0;

    if (testiTrack && testiDots) {
        testiCount = testiTrack.children.length;
        // Build dots
        for (let i = 0; i < testiCount; i++) {
            const dot = document.createElement('span');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => goToTesti(i));
            testiDots.appendChild(dot);
        }
    }

    function goToTesti(idx) {
        testiIdx = idx;
        if (testiTrack) testiTrack.style.transform = `translateX(-${idx * 100}%)`;
        if (testiDots) {
            testiDots.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
        }
    }

    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    if (prevBtn) prevBtn.addEventListener('click', () => goToTesti(testiIdx > 0 ? testiIdx - 1 : testiCount - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToTesti(testiIdx < testiCount - 1 ? testiIdx + 1 : 0));

    // Auto slide
    setInterval(() => {
        if (testiCount > 1) goToTesti(testiIdx < testiCount - 1 ? testiIdx + 1 : 0);
    }, 6000);

    /* ─── 17. FAQs ─── */
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const answer = item.querySelector('.faq-a');
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.faq-item').forEach(fi => {
                fi.classList.remove('open');
                fi.querySelector('.faq-a').style.maxHeight = '0';
            });

            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ─── 18. ENQUIRY DRAWER ─── */
    const drawer = document.getElementById('enquiry-drawer');

    document.querySelectorAll('.trigger-drawer').forEach(btn => {
        btn.addEventListener('click', () => {
            if (drawer) {
                drawer.classList.add('open');
                // If estimator button, pass config
                if (btn.id === 'est-cta') {
                    const wrap = document.getElementById('dr-config-wrap');
                    const config = document.getElementById('dr-config');
                    if (wrap && config && sumType && sumPages && calcPrice && calcTimeline) {
                        wrap.style.display = 'flex';
                        config.value = `Type: ${sumType.textContent} | Scale: ${sumPages.textContent} | Est: ${calcPrice.textContent} | Timeline: ${calcTimeline.textContent}`;
                    }
                }
            }
        });
    });

    if (drawer) {
        drawer.querySelector('.drawer-close').addEventListener('click', () => drawer.classList.remove('open'));
        drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
    }

    /* ─── 19. FORM SUBMISSION ─── */
    const drawerForm = document.getElementById('drawer-form');
    if (drawerForm) {
        drawerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submit-btn');
            const btnText = submitBtn.querySelector('.sb-text');
            const btnLoader = submitBtn.querySelector('.sb-loader');
            btnText.style.display = 'none';
            btnLoader.style.display = 'inline-flex';
            submitBtn.disabled = true;

            // Simulate submission
            setTimeout(() => {
                drawerForm.style.display = 'none';
                document.getElementById('form-success').style.display = 'flex';
            }, 1600);
        });
    }

    /* ─── 20. SMOOTH SCROLL ─── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ─── INIT ─── */
    updateScrollProgress();
    handleNavScroll();
    highlightNav();

})();
