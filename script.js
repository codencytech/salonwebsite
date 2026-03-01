(function () {
    // Detect mouse to show custom cursor
    document.body.classList.add('using-mouse');
    window.addEventListener('mousedown', () => document.body.classList.add('using-mouse'));
    window.addEventListener('touchstart', () => document.body.classList.remove('using-mouse'));

    // ----- POPULATE DYNAMIC CONTENT (keep HTML clean) -----
    const marqueeTrack = document.querySelector('.marquee-track');
    const marqueeItems = ['Behind the Chair', 'Hair Extensions', 'Balayage & Color', 'Editorial Styling', 'Commercial Work', 'Beauty Portraits', 'Precision Cuts', 'Bridal Styling'];
    let marqueeHTML = '';
    for (let i = 0; i < 2; i++) {
        marqueeItems.forEach(item => { marqueeHTML += `<span class="marquee-item">${item}<span class="marquee-sep"></span></span>`; });
    }
    marqueeTrack.innerHTML = marqueeHTML;

    // nav dots
    const sections = ['hero', 'about', 'services', 'gallery', 'process', 'testimonials', 'booking'];
    const dotsContainer = document.getElementById('nav-dots');
    dotsContainer.innerHTML = sections.map(s => `<button class="nav-dot" data-section="${s}" title="${s}"></button>`).join('');

    // services cards
    const services = [
        { num: '01', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>', name: 'Behind the Chair', desc: 'Precision cuts sculpted for your face shape, lifestyle, and personal aesthetic.', from: '$65' },
        { num: '02', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><path d="M12 14a4 4 0 0 0 0-8"/></svg>', name: 'Hair Extensions', desc: 'Seamlessly integrated tape-in, hand-tied weft, and clip-in extensions using premium ethically-sourced hair.', from: '$350' },
        { num: '03', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 3v9l6 3"/></svg>', name: 'Color & Highlights', desc: 'Sun-kissed balayage to vivid fashion shades. Expert color formulation ensures vibrancy that lasts.', from: '$120' },
        { num: '04', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>', name: 'Editorial Styling', desc: 'Avant-garde and concept-driven hair for editorial shoots, lookbooks, and creative projects.', from: '$200' },
        { num: '05', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>', name: 'Commercial & Advertising', desc: 'Professional on-set styling for commercials, print advertising, and brand campaigns.', from: 'Inquire' },
        { num: '06', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>', name: 'Beauty Styling', desc: 'Camera-ready beauty looks for portraits, headshots, and special occasions.', from: '$85' }
    ];
    document.getElementById('servicesGrid').innerHTML = services.map(s => `
        <div class="svc-card reveal" data-service="${s.name}">
          <div class="svc-num">${s.num}</div><div class="svc-icon-wrap">${s.icon}</div>
          <div class="svc-name">${s.name}</div><p class="svc-desc">${s.desc}</p>
          <div class="svc-footer"><div class="svc-price-group"><div class="svc-from">From</div><div class="svc-price">${s.from}</div></div><div class="svc-arrow">→</div></div>
        </div>`).join('');

    // gallery filters
    const filters = ['all', 'chair', 'extensions', 'editorial', 'beauty'];
    document.getElementById('galleryFilters').innerHTML = filters.map(f => `<button class="gfilter ${f === 'all' ? 'active' : ''}" data-filter="${f}">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`).join('');

    // gallery items with image links
    const galleryItems = [
        { cat: 'chair', label: 'Balayage / Color Melt', img: 'images/chair1.jpg' },
        { cat: 'extensions', label: 'Extensions — Long Voluminous', img: 'images/extension1.jpg' },
        { cat: 'editorial', label: 'Editorial — Fashion Hair', img: 'images/edit1.jpg' },
        { cat: 'chair', label: 'Precision Bob / Lob Cut', img: 'images/chair2.jpg' },
        { cat: 'beauty', label: 'Beauty Portrait — Polished Waves', img: 'images/beauty1.jpg' },
        { cat: 'editorial', label: 'Commercial / Advertising Look', img: 'images/edit2.jpg' },
        { cat: 'chair', label: 'Rich Color — Brunette / Auburn', img: 'images/chair3.jpg' },
        { cat: 'extensions', label: 'Extension Installation Close-Up', img: 'images/extension2.jpg' },
        { cat: 'beauty', label: 'Elegant Updo — Bridal / Event', img: 'images/beauty2.jpg' }
    ];
    
    document.getElementById('galleryGrid').innerHTML = galleryItems.map((item, i) => `
        <div class="g-item" data-cat="${item.cat}">
          <div class="g-item-inner">
            <div class="g-img-wrap">
              <div class="g-ph" style="aspect-ratio:${i % 3 === 0 ? '3/4' : i % 3 === 1 ? '2/3' : '1/1'};">
                <img src="${item.img}" alt="${item.label}" style="width:100%;height:100%;object-fit:cover;">
              </div>
            </div>
            <div class="g-overlay">
              <div class="g-overlay-inner">
                <div class="g-tag">${item.cat}</div>
                <div class="g-caption">${item.label}</div>
              </div>
            </div>
            <div class="g-zoom-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
              </svg>
            </div>
          </div>
        </div>`).join('');

    // stats band
    const stats = [
        { target: 8, label: 'Years of Experience', plus: true },
        { target: 500, label: 'Clients Transformed', plus: true },
        { target: 100, label: '5-Star Reviews', plus: true },
        { target: 6, label: 'Signature Services', plus: false }
    ];
    document.getElementById('statsBand').innerHTML = stats.map((s, i) => `
        <div class="stat-box"><div class="stat-number"><span class="count-num" data-target="${s.target}">0</span>${s.plus ? '<span class="stat-plus">+</span>' : ''}</div><div class="stat-title">${s.label}</div></div>
        ${i < stats.length - 1 ? '<div class="stat-divider"></div>' : ''}`).join('');

    // process steps
    const steps = [
        { num: '01', title: 'Book Online', desc: 'Choose your service and preferred slot. Instant confirmation sent to your email — no waiting, no uncertainty.' },
        { num: '02', title: 'Consultation', desc: 'Every session opens with a personalized consultation to align on vision, hair health, and achievable goals.' },
        { num: '03', title: 'The Magic', desc: 'Sit back while expert hands and premium products work toward your dream look — unhurried and precise.' },
        { num: '04', title: 'Love It', desc: 'Leave with stunning results and a personalized aftercare guide to keep your hair looking flawless.' }
    ];
    document.getElementById('processSteps').innerHTML = steps.map((s, i) => `
        <div class="p-step reveal ${i > 0 ? `stagger-${i}` : ''}"><div class="p-step-num">${s.num}</div><div class="p-step-title">${s.title}</div><p class="p-step-desc">${s.desc}</p></div>`).join('');

    // testimonials
    const testimonials = [
        { initial: 'S', name: 'Sarah M.', role: 'Hair Extensions Client', text: '"Megan transformed my hair with the most natural-looking extensions I\'ve ever experienced. She took real time to understand what I wanted and delivered beyond every expectation."' },
        { initial: 'J', name: 'Jessica R.', role: 'Color & Balayage Client', text: '"I\'ve been going to Megan for years and she\'s the only person I trust with my balayage. Her technique is absolutely unmatched — always so seamless and beautifully blended."' },
        { initial: 'A', name: 'Alex T.', role: 'Commercial Photographer', text: '"As a commercial photographer, I\'ve worked with many stylists. Megan stands apart — professional on set, creatively brilliant, and able to realize any editorial vision flawlessly."' }
    ];
    document.getElementById('testiGrid').innerHTML = testimonials.map((t, i) => `
        <div class="t-card reveal ${i > 0 ? `stagger-${i}` : ''}"><div class="t-stars">★★★★★</div><p class="t-text">${t.text}</p><div class="t-author"><div class="t-avatar">${t.initial}</div><div><div class="t-name">${t.name}</div><div class="t-role">${t.role}</div></div></div></div>`).join('');

    // info pills
    const pills = [
        { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>', label: 'Location', val: 'Orlando, Florida · Central Florida Area<br>Address shared upon booking confirmation' },
        { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>', label: 'Hours', val: 'Tuesday – Saturday: 9:00 AM – 6:00 PM<br>Sunday & Monday: By Appointment Only' },
        { icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>', label: 'Instant Confirmation', val: 'Email confirmations sent to both client and salon. No payment required to reserve your spot.' }
    ];
    document.getElementById('infoPills').innerHTML = pills.map(p => `
        <div class="info-pill"><div class="pill-icon">${p.icon}</div><div><div class="pill-label">${p.label}</div><div class="pill-val">${p.val}</div></div></div>`).join('');

    // insta grid
    const instaItems = 5;
    document.getElementById('instaGrid').innerHTML = Array.from({ length: instaItems }, (_, i) => `
        <div class="insta-tile"><div class="i-ph" style="background:linear-gradient(135deg,${['#2A1000,#6B3A10', '#1A0800,#5C2A10', '#200C00,#6B3A00', '#160800,#4A2000', '#240E00,#7A3C10'][i]});"><div class="i-ph-label">IG ${i + 1}</div></div><div class="i-overlay"><div class="insta-icon">♡</div></div></div>`).join('');

    // footer
    document.getElementById('footerMain').innerHTML = `
        <div><div class="f-brand-name">Hair by Megan Essig</div><div class="f-brand-loc">Luxury Hair Atelier · Orlando, Florida</div><p class="f-desc">Precision, artistry, and genuine passion woven into every strand. Serving Orlando and Central Florida with luxury services, editorial styling, and professional commercial hair work.</p><div class="f-socials"><a href="#" class="f-social" aria-label="Instagram"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/></svg></a><a href="#" class="f-social" aria-label="Facebook"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a><a href="#" class="f-social" aria-label="Portfolio"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></a></div></div>
        <div><div class="f-col-title">Navigate</div><ul class="f-links">${['About Megan', 'All Services', 'Portfolio', 'The Process', 'Client Reviews', 'Book Now'].map((t, i) => `<li><a href="#${['about', 'services', 'gallery', 'process', 'testimonials', 'booking'][i]}">${t}</a></li>`).join('')}</ul></div>
        <div><div class="f-col-title">Services</div><ul class="f-links">${['Cut & Style', 'Hair Extensions', 'Color & Balayage', 'Editorial Hair', 'Commercial Styling', 'Beauty Portraits'].map(t => `<li><a href="#booking">${t}</a></li>`).join('')}</ul></div>
        <div><div class="f-col-title">Contact</div><div class="f-contact-item"><span class="f-ci">📍</span><div class="f-ct">Orlando, Florida<br>Greater Central Florida</div></div><div class="f-contact-item"><span class="f-ci">📸</span><div class="f-ct">@hairbymeganessig<br>Instagram & Facebook</div></div><div class="f-contact-item"><span class="f-ci">🕐</span><div class="f-ct">Tue–Sat: 9am – 6pm<br>Sun & Mon: By Appointment</div></div><div class="f-contact-item"><span class="f-ci">🌐</span><div class="f-ct">megan-mgil.format.com</div></div></div>`;

    // mobile drawer links
    document.getElementById('mobileDrawer').innerHTML = ['About', 'Services', 'Gallery', 'Transformations', 'Book Now'].map((t, i) => `<a href="#${['about', 'services', 'gallery', 'showcase', 'booking'][i]}">${t}</a>`).join('');

    // ----- CURSOR -----
    const dot = document.getElementById('cursor-dot'), ring = document.getElementById('cursor-ring');
    let mx = 0, my = 0, rx = 0, ry = 0;
    if (dot && ring) {
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
        (function animRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animRing); })();
        document.querySelectorAll('a,button,.svc-card,.g-item,.insta-tile').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }

    // ----- NAV SCROLL -----
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => { nav.classList.toggle('solid', window.scrollY > 60); updateActiveDot(); });

    // ----- SECTION DOTS -----
    const navDots = document.querySelectorAll('.nav-dot');
    function updateActiveDot() {
        let current = '';
        document.querySelectorAll('[data-section-id]').forEach(s => {
            const top = s.getBoundingClientRect().top;
            if (top <= window.innerHeight * 0.5) current = s.dataset.sectionId;
        });
        navDots.forEach(d => d.classList.toggle('active', d.dataset.section === current));
    }
    navDots.forEach(d => d.addEventListener('click', () => document.getElementById(d.dataset.section)?.scrollIntoView({ behavior: 'smooth' })));

    // ----- HAMBURGER -----
    const hamburger = document.getElementById('hamburgerBtn');
    const drawer = document.getElementById('mobileDrawer');
    let drawerOpen = false;
    hamburger.addEventListener('click', () => {
        drawerOpen = !drawerOpen;
        drawer.classList.toggle('open', drawerOpen);
        hamburger.classList.toggle('open', drawerOpen);
        document.body.style.overflow = drawerOpen ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        drawerOpen = false; drawer.classList.remove('open'); hamburger.classList.remove('open'); document.body.style.overflow = '';
    }));

    // ----- SCROLL REVEAL -----
    const revObs = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in-view')), { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el => revObs.observe(el));

    // ----- COUNTING -----
    function animateCount(el, target, duration = 1600) {
        let start = null;
        const step = ts => {
            if (!start) start = ts;
            const prog = Math.min((ts - start) / duration, 1);
            el.textContent = Math.round((1 - Math.pow(1 - prog, 3)) * target);
            if (prog < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }
    const countObs = new IntersectionObserver(entries => entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll('.count-num, [data-count]').forEach(num => animateCount(num, parseInt(num.dataset.target || num.dataset.count)));
        countObs.unobserve(e.target);
    }), { threshold: 0.3 });
    document.querySelectorAll('#stats-band,.hero-stats-row').forEach(el => countObs.observe(el));

    // ----- GALLERY FILTER -----
    const filterButtons = document.querySelectorAll('.gfilter');
    const galleryItemsAll = document.querySelectorAll('.g-item');
    filterButtons.forEach(btn => btn.addEventListener('click', function () {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const cat = this.dataset.filter;
        galleryItemsAll.forEach(item => {
            const match = cat === 'all' || item.dataset.cat === cat;
            item.style.opacity = match ? '1' : '0.15';
            item.style.transform = match ? 'scale(1)' : 'scale(0.96)';
            item.style.pointerEvents = match ? 'all' : 'none';
        });
    }));

    // ----- SERVICE CARD CLICK (pre-fill booking) -----
    document.querySelectorAll('.svc-card').forEach(card => card.addEventListener('click', function () {
        const serviceName = this.querySelector('.svc-name')?.textContent || '';
        document.getElementById('fService').value = serviceName;
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    }));

    // ----- LIGHTBOX -----
    const lightbox = document.getElementById('lightbox');
    const lbImgContainer = document.getElementById('lbImgContainer');
    const lbCaption = document.getElementById('lbCaption');
    document.querySelectorAll('.g-item').forEach(item => item.addEventListener('click', function () {
        const caption = this.querySelector('.g-caption')?.textContent || 'Hair by Megan';
        const imgSrc = this.querySelector('img')?.src || '';
        lbImgContainer.style.backgroundImage = `url(${imgSrc})`;
        lbImgContainer.style.backgroundSize = 'contain';
        lbImgContainer.style.backgroundPosition = 'center';
        lbImgContainer.style.backgroundRepeat = 'no-repeat';
        lbCaption.textContent = caption;
        lightbox.classList.add('open');
    }));
    document.getElementById('lbCloseBtn').addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

    // ----- BEFORE/AFTER SLIDER -----
    const ba = document.getElementById('beforeAfter');
    if (ba) {
        const front = document.getElementById('baFront'), div = document.getElementById('baDivider'), handle = document.getElementById('baHandle');
        let dragging = false;
        function setPos(pct) { pct = Math.max(5, Math.min(95, pct)); front.style.width = pct + '%'; div.style.left = pct + '%'; handle.style.left = pct + '%'; }
        ba.addEventListener('mousedown', () => dragging = true);
        window.addEventListener('mouseup', () => dragging = false);
        ba.addEventListener('mousemove', e => { if (!dragging) return; const rect = ba.getBoundingClientRect(); setPos(((e.clientX - rect.left) / rect.width) * 100); });
        ba.addEventListener('touchmove', e => { const rect = ba.getBoundingClientRect(); setPos(((e.touches[0].clientX - rect.left) / rect.width) * 100); }, { passive: true });
        // subtle idle animation
        let autoPos = 50, autoDir = -1;
        function autoAnim() { if (!dragging) { autoPos += autoDir * 0.15; if (autoPos <= 30 || autoPos >= 70) autoDir *= -1; setPos(autoPos); } requestAnimationFrame(autoAnim); }
        autoAnim();
    }

    // ----- FORM SUBMIT -----
    document.getElementById('submitBooking').addEventListener('click', function (e) {
        e.preventDefault();
        const first = document.getElementById('fFirst').value.trim();
        const email = document.getElementById('fEmail').value.trim();
        const service = document.getElementById('fService').value;
        const date = document.getElementById('fDate').value;
        if (!first || !email || !service || !date) {
            document.querySelector('.booking-form-box').style.animation = 'shake 0.4s ease';
            alert('Please fill in all required fields (Name, Email, Service, Preferred Date).');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('Please enter a valid email address.'); return; }
        document.getElementById('formFields').style.display = 'none';
        document.getElementById('formSuccess').classList.add('show');
    });
    document.getElementById('fDate').min = new Date().toISOString().split('T')[0];

    // ----- SMOOTH SCROLL OFFSET (handled by scroll-padding-top) -----
})();