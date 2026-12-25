/* ==========================================================================
   Global Loader
   ========================================================================== */
  (function() {
    const loader = document.getElementById('global-loader');
    let isLoaded = false;
    function hideLoader() {
      if (isLoaded) return;
      isLoaded = true;
      loader.classList.add('hidden');
    }
    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise(resolve => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', resolve);
      })
    ]).then(hideLoader).catch(hideLoader);
    setTimeout(hideLoader, 2000);
  })();

/* ==========================================================================
   Main Invitation App
   ========================================================================== */
  /* ==========================================================================
     SINGLE SOURCE OF TRUTH: CONFIG
     Any value set to "TBD" is safely hidden or softened in the UI.
     ========================================================================== */
  const JAAN_DESTINATION_ADDRESS =
    "A-2/201, Sai Villa Tower, Khatamba, Urban Residency, Savita Hospital Road, Waghodia Road, Vadodara";

  const CONFIG = {
    invocations: {
      left: "॥ શ્રી ગણેશાય નમઃ ॥",
      right: "॥ શ્રી ક્ષેમકલ્યાણી માતાજી ॥"
    },
    greeting: "જય માતાજી",
    signOff: "॥ સમસ્ત મહિડા પરિવાર ॥",
    shloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    couple: {
      groomGu: "ચિ. પાર્થસિંહ",
      groomEn: "Chi. Parthsinh",
      groomShort: "Parth",
      groomParents: "Son of\nLate Shri Yogendrasinhji Mahida\n& G.Sw. Smt. Sangeetaba Yogendrasinhji Mahida",
      brideGu: "ચિ. ધ્વનિકુંવરબા",
      brideEn: "Chi. Dhwanikunwarba",
      brideShort: "Dhwani",
      brideParents: "Daughter of\nShri Vipulkumar Mahendrakumar Pandya\n& A.Sau. Bhavikaben Vipulkumar Pandya"
    },
    hosts: "Mahida Kishorsinhji Udesinhji\nand\nMahida Sumanba Kishorsinhji\nBhadarva",
    weddingDateDisplay: "Tuesday, 26 January 2027",
    muhuratDisplay: "Hast Melap 1:30 PM",
    countdownTargetISO: "2027-01-26T13:30:00+05:30",
    introVideoUrl: "https://res.cloudinary.com/dticzwbrv/video/upload/v1786011456/Ganeshji_vi94t3.mp4",
    rsvp: {
      // TODO: Confirm this WhatsApp number (kept from existing template, country code + number, no '+' or spaces)
      whatsappNumber: "919773119413",
      // Set to a date string when finalized; UI hides the line while "TBD"
      replyBy: "TBD"
    },
    days: [
      {
        dateEn: "Sunday, 24 January 2027",
        dateGu: "સંવત ૨૦૮૩, પોષ વદ બીજ",
        events: [
          {
            id: "ganesh-sthapana",
            nameGu: "ગણેશ સ્થાપના / મંડપ મુહૂર્ત",
            nameEn: "Ganesh Sthapana & Mandap Muhurat",
            time: "8:00 AM",
            desc: "Seeking Lord Ganesha's blessings as the wedding mandap is raised at dawn.",
            image: "images/ganesh-sthapana.webp",
            venue: "From Our Family Residence, Bhadarwa",
            mapUrl: "TBD",
            defaultRsvp: true
          },
          {
            id: "raas-garba",
            nameGu: "રાસ ગરબા",
            nameEn: "Raas Garba",
            time: "9:00 PM",
            desc: "An evening of music, rhythm, and joyful swirling garba beneath festive lights.",
            image: "images/raas-garba.webp",
            venue: "Bethak Mandir Bhadarva, Savli, Vadodara, Gujarat 391780, India",
            mapUrl: "https://maps.app.goo.gl/KKXyrmSFhVKGunoQA",
            defaultRsvp: true
          }
        ]
      },
      {
        dateEn: "Monday, 25 January 2027",
        dateGu: "પોષ વદ ત્રીજ",
        events: [
          {
            id: "grah-shanti",
            nameGu: "ગ્રહશાંતિ",
            nameEn: "Grah Shanti",
            time: "2:00 PM",
            desc: "Sacred prayers and havan invoking peace, harmony, and prosperity.",
            image: "images/grah-shanti.webp",
            venue: "Bethak Mandir Bhadarva, Savli, Vadodara, Gujarat 391780, India",
            mapUrl: "https://maps.app.goo.gl/KKXyrmSFhVKGunoQA",
            defaultRsvp: false
          },
          {
            id: "varghodo",
            nameGu: "વરઘોડો",
            nameEn: "Varghodo",
            time: "5:00 PM",
            desc: "The groom's celebratory procession filled with dhol beats and family cheer.",
            image: "images/varghodo.webp",
            venue: "From Our Family Residence, Bhadarwa",
            mapUrl: "TBD",
            defaultRsvp: false
          },
          {
            id: "bhojan",
            nameGu: "ભોજન સમારંભ",
            nameEn: "Bhojan Samarambh",
            time: "7:00 PM",
            desc: "A warm, festive Gujarati feast shared together with family and friends.",
            image: "images/bhojan.webp",
            venue: "Bethak Mandir Bhadarva, Savli, Vadodara, Gujarat 391780, India",
            mapUrl: "https://maps.app.goo.gl/KKXyrmSFhVKGunoQA",
            defaultRsvp: true
          }
        ]
      },
      {
        dateEn: "Tuesday, 26 January 2027",
        dateGu: "પોષ વદ ચોથ",
        events: [
          {
            id: "jaan-prasthan",
            nameGu: "જાન પ્રસ્થાન",
            nameEn: "Jaan Prasthan",
            time: "9:00 AM",
            desc: "The wedding procession departs from the groom family's residence for Vadodara.",
            image: "images/jaan-prasthan.webp",
            venueFrom: "Our Family Residence, Bhadarwa",
            venueTo: JAAN_DESTINATION_ADDRESS,
            mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(JAAN_DESTINATION_ADDRESS),
            mapLabel: "Directions to destination",
            defaultRsvp: true
          },
          {
            id: "hast-melap",
            nameGu: "હસ્ત મેળાપ",
            nameEn: "Hast Melap",
            time: "1:30 PM",
            desc: "The sacred union of two hands and two hearts amidst Vedic chants.",
            image: "images/hast-melap.webp",
            venue: JAAN_DESTINATION_ADDRESS,
            mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(JAAN_DESTINATION_ADDRESS),
            defaultRsvp: true
          }
        ]
      }
    ],
    gallery: [
      { src: "images/Gallery_Images1.webp", caption: "Sweet Smiles", tilt: -3.5 },
      { src: "images/Gallery_Images2.jpeg", caption: "Starry Evening", tilt: 3 },
      { src: "images/Gallery_Images3.jpeg", caption: "Navratri Night", tilt: 2.5 },
      { src: "images/GalleryImg4.webp", caption: "Forever Promise", tilt: -3.5 },
      { src: "images/GalleryImg5.webp", caption: "Our Safe Place", tilt: -2.5 },
      { src: "images/GalleryImg6.webp", caption: "Timeless Love", tilt: 4 }
    ]
  };

  /* Helper: returns true only if a value is populated and not TBD */
  function isKnown(val) {
    return typeof val === "string" && val.trim() !== "" && val.trim().toUpperCase() !== "TBD";
  }

  /* Reusable inline SVG toran divider between days */
  function toranSVG() {
    return `
      <div class="toran-divider reveal" aria-hidden="true">
        <svg viewBox="0 0 420 40" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 6 Q52 24 105 6 Q158 24 210 6 Q262 24 315 6 Q368 24 420 6" fill="none" stroke="#b68d40" stroke-width="1.8"/>
          <g fill="#3f6a34">
            <path d="M22 10 Q18 28 24 36 Q30 28 26 10 Z"/>
            <path d="M52 15 Q48 31 54 38 Q60 31 56 15 Z"/>
            <path d="M84 10 Q80 28 86 36 Q92 28 88 10 Z"/>
            <path d="M128 10 Q124 28 130 36 Q136 28 132 10 Z"/>
            <path d="M158 15 Q154 31 160 38 Q166 31 162 15 Z"/>
            <path d="M188 10 Q184 28 190 36 Q196 28 192 10 Z"/>
            <path d="M232 10 Q228 28 234 36 Q240 28 236 10 Z"/>
            <path d="M262 15 Q258 31 264 38 Q270 31 266 15 Z"/>
            <path d="M292 10 Q288 28 294 36 Q300 28 296 10 Z"/>
            <path d="M336 10 Q332 28 338 36 Q344 28 340 10 Z"/>
            <path d="M366 15 Q362 31 368 38 Q374 31 370 15 Z"/>
            <path d="M396 10 Q392 28 398 36 Q404 28 400 10 Z"/>
          </g>
          <g fill="#d97b1e" stroke="#f3c669" stroke-width="0.8">
            <circle cx="0" cy="6" r="5"/>
            <circle cx="105" cy="6" r="5.5"/>
            <circle cx="210" cy="6" r="6"/>
            <circle cx="315" cy="6" r="5.5"/>
            <circle cx="420" cy="6" r="5"/>
          </g>
          <g fill="#e59a30">
            <circle cx="38" cy="14" r="3.6"/>
            <circle cx="70" cy="14" r="3.6"/>
            <circle cx="144" cy="14" r="3.6"/>
            <circle cx="176" cy="14" r="3.6"/>
            <circle cx="248" cy="14" r="3.6"/>
            <circle cx="280" cy="14" r="3.6"/>
            <circle cx="352" cy="14" r="3.6"/>
            <circle cx="384" cy="14" r="3.6"/>
          </g>
        </svg>
      </div>
    `;
  }

  /* ==========================================================================
     Render UI from CONFIG
     ========================================================================== */
  function renderFromConfig() {
    // Hero & Invite fields
    document.getElementById("inv-left").textContent = CONFIG.invocations.left;
    document.getElementById("inv-right").textContent = CONFIG.invocations.right;
    document.getElementById("hero-groom-gu").textContent = CONFIG.couple.groomGu;
    document.getElementById("hero-groom-en").textContent = CONFIG.couple.groomEn;
    document.getElementById("hero-groom-parents").innerHTML = CONFIG.couple.groomParents.replace(/\n/g, "<br>");
    document.getElementById("hero-bride-gu").textContent = CONFIG.couple.brideGu;
    document.getElementById("hero-bride-en").textContent = CONFIG.couple.brideEn;
    document.getElementById("hero-bride-parents").innerHTML = CONFIG.couple.brideParents.replace(/\n/g, "<br>");
    document.getElementById("hero-date").innerHTML = CONFIG.weddingDateDisplay.replace(", ", ",<br>");
    document.getElementById("hero-time").textContent = CONFIG.muhuratDisplay;

    document.getElementById("invite-greeting").textContent = CONFIG.greeting;
    document.getElementById("invite-shloka").innerHTML = CONFIG.shloka.replace(/\n/g, "<br>");
    document.getElementById("invite-hosts").innerHTML = CONFIG.hosts.replace(/\n/g, "<br>");

    const sideBrideEl = document.getElementById("side-bride-name");
    if (sideBrideEl) sideBrideEl.textContent = CONFIG.couple.brideShort;
    const sideGroomEl = document.getElementById("side-groom-name");
    if (sideGroomEl) sideGroomEl.textContent = CONFIG.couple.groomShort;
    const cheerEl = document.getElementById("cheer-message");
    if (cheerEl) cheerEl.innerHTML =
      `You're cheering for <span>Team Bride - ${CONFIG.couple.brideShort}!</span> 🌺`;

    document.getElementById("countdown-label").textContent =
      `${CONFIG.weddingDateDisplay} • ${CONFIG.muhuratDisplay} IST`;

    document.getElementById("footer-couple").textContent =
      `${CONFIG.couple.groomShort} & ${CONFIG.couple.brideShort}`;
    document.getElementById("footer-signoff").textContent = CONFIG.signOff;

    // RSVP reply-by line (guarded since #rsvp section was removed)
    const replyByEl = document.getElementById("rsvp-reply-by-line");
    if (replyByEl) {
      if (isKnown(CONFIG.rsvp.replyBy)) {
        replyByEl.innerHTML = `Kindly reply by ${CONFIG.rsvp.replyBy}.<br>`;
      } else {
        replyByEl.innerHTML = "";
      }
    }

    // Events timeline (distinct Fancybox group: "events")
    const eventsContainer = document.getElementById("events-container");
    let eventsHtml = "";
    CONFIG.days.forEach((day, dayIdx) => {
      if (dayIdx > 0) eventsHtml += toranSVG();
      eventsHtml += `<div class="day-block reveal">`;
      eventsHtml += `
        <div class="day-ribbon">
          <div class="day-ribbon-en">${day.dateEn}</div>
          <div class="day-ribbon-gu" lang="gu">${day.dateGu}</div>
        </div>
        <div class="timeline-day">
      `;
      day.events.forEach(ev => {
        const hasDestination = isKnown(ev.venueTo);
        const hasSimpleVenue = isKnown(ev.venue);
        const hasMap = isKnown(ev.mapUrl);
        const caption = `${ev.nameGu} — ${ev.nameEn} (${ev.time} IST)`;

        let venueHtml = "";
        if (hasDestination) {
          venueHtml = `
            <div class="event-venue-box">
              <div><strong>From:</strong> ${ev.venueFrom}</div>
              <div style="margin-top:3px;"><strong>To:</strong> ${ev.venueTo}</div>
              ${hasMap ? `
                <a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-directions">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg> ${ev.mapLabel || "Directions"}
                </a>` : ""}
            </div>
          `;
        } else if (hasSimpleVenue || hasMap) {
          venueHtml = `
            <div class="event-venue-box">
              ${hasSimpleVenue ? `<div><strong>Venue:</strong> ${ev.venue}</div>` : ""}
              ${hasMap ? `
                <a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-directions">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg> Directions
                </a>` : ""}
            </div>
          `;
        }

        const mediaHtml = `
          <a class="event-media-link" href="${ev.image}" data-fancybox="events" data-caption="${caption}">
            <img loading="eager" decoding="async" fetchpriority="low" width="800" height="600" src="${ev.image}" alt="${ev.nameEn}" class="event-thumbnail">
            <span class="event-media-hint">Tap to View</span>
          </a>
        `;

        const infoHtml = `
          <div class="event-info">
            <div class="event-title-gu" lang="gu">${ev.nameGu}</div>
            <div class="event-title-en">${ev.nameEn}</div>
            <div class="event-time-badge">${ev.time} IST</div>
            <p class="event-desc">${ev.desc}</p>
            ${venueHtml}
          </div>
        `;

        eventsHtml += `
          <article class="event-card reveal">
            ${mediaHtml}${infoHtml}
          </article>
        `;
      });
      eventsHtml += `</div></div>`;
    });
    eventsContainer.innerHTML = eventsHtml;

    // Scrapbook gallery (distinct Fancybox group: "memories")
    const galleryContainer = document.getElementById("gallery-container");
    galleryContainer.innerHTML = CONFIG.gallery.map((item, idx) => `
      <a class="polaroid" style="--tilt: ${item.tilt}deg; transition-delay: ${(idx % 2) * 0.08}s;"
         href="${item.src}" data-fancybox="memories" data-caption="${item.caption}">
        <img loading="eager" decoding="async" fetchpriority="low" width="400" height="500" src="${item.src}" alt="${item.caption}">
        <div class="polaroid-caption">${item.caption}</div>
      </a>
    `).join("");

    // RSVP event chips (guarded since #rsvp section was removed)
    const rsvpContainer = document.getElementById("rsvp-events-container");
    if (rsvpContainer) {
      const chips = [];
      CONFIG.days.forEach(day => {
        day.events.forEach(ev => {
          chips.push(`
            <button type="button" class="event-chk${ev.defaultRsvp ? " active" : ""}" data-event="${ev.nameEn}" onclick="this.classList.toggle('active')">
              <span lang="gu">${ev.nameGu}</span> (${ev.nameEn})
            </button>
          `);
        });
      });
      rsvpContainer.innerHTML = chips.join("");
    }
  }

  renderFromConfig();

  // Fancybox 5 init: separate bindings for memories (swipe + counter + close) and events
  Fancybox.bind('[data-fancybox="memories"]', {
    Hash: false,
    Thumbs: false,
    Carousel: { infinite: true },
    Toolbar: { display: { left: ["infobar"], middle: [], right: ["close"] } }
  });
  Fancybox.bind('[data-fancybox="events"]', {
    Hash: false,
    Thumbs: false,
    Toolbar: { display: { left: ["infobar"], middle: [], right: ["close"] } }
  });

  /* ==========================================================================
     Scroll Restoration & Device Resize / Orientation Logic
     ========================================================================== */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
  });

  function handleResizeOrRotate() {
    if (!document.body.classList.contains('unlocked')) {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener('resize', handleResizeOrRotate);
  window.addEventListener('orientationchange', handleResizeOrRotate);

  /* ==========================================================================
     State & Variables
     ========================================================================== */
  const video = document.getElementById('intro-video');
  const btnBegin = document.getElementById('btn-begin');
  const staticWelcome = document.getElementById('static-welcome');
  const btnOpenDoor = document.getElementById('btn-open-door');
  const introOverlay = document.getElementById('intro-overlay');
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const heroSection = document.getElementById('hero');

  let hasPaused = false;
  let selectedSide = "Bride";
  let attendance = "yes";

  /* ==========================================================================
     Instant Video Preload & Safari Engine Warmup
     ========================================================================== */
  let videoBlobReady = false;
  if (video) {
    video.load();
    fetch(CONFIG.introVideoUrl, { mode: 'cors' })
      .then(res => {
        if (!res.ok) throw new Error('Fetch failed');
        return res.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        if (video && video.paused && !videoBlobReady && (video.currentTime || 0) === 0) {
          videoBlobReady = true;
          video.src = blobUrl;
          video.load();
        }
      })
      .catch(err => {
        console.log("Background video blob pre-fetch fallback to direct stream:", err);
      });
  }

  function safePlayVideo() {
    if (!video) return;
    video.muted = false;
    video.volume = 1.0;

    const bgm = document.getElementById('bg-music');
    if (bgm) {
      bgm.pause();
      bgm.currentTime = 0;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(e => {
        console.warn("Unmuted video play error (fallback retry):", e);
        video.play().catch(err => console.log("Final video play failure:", err));
      });
    }
  }

  /* ==========================================================================
     Opening Sequence Logic
     ========================================================================== */
  btnBegin.addEventListener('click', () => {
    video.classList.add('playing');
    safePlayVideo();

    staticWelcome.style.opacity = '0';
    setTimeout(() => {
      staticWelcome.style.display = 'none';
    }, 1000);
  });

  video.addEventListener('timeupdate', () => {
    if (!hasPaused && video.currentTime >= 3.15) {
      video.pause();
      hasPaused = true;
      btnOpenDoor.classList.add('visible');
    }
  });

  btnOpenDoor.addEventListener('click', () => {
    btnOpenDoor.classList.remove('visible');
    safePlayVideo();

    const bgm = document.getElementById('bg-music');
    if (bgm) {
      bgm.muted = true;
      bgm.play().then(() => bgm.pause()).catch(() => {});
      bgm.muted = false;
      bgm.currentTime = 0;
    }
  });

  video.addEventListener('ended', () => {
    startBgMusicAfterVideo();
    introOverlay.style.opacity = '0';

    setTimeout(() => {
      introOverlay.classList.add('hidden');
      welcomeOverlay.classList.add('active');

      setTimeout(() => {
        setTimeout(() => {
          welcomeOverlay.style.opacity = '0';
          setTimeout(() => {
            welcomeOverlay.style.display = 'none';
            document.body.classList.add('unlocked');
            heroSection.classList.add('visible');
            const scrollIndicator = document.getElementById('scroll-down-indicator');
            if (scrollIndicator) scrollIndicator.classList.add('visible');
            initScrollReveal();
            startPetalsOnce();
          }, 2000);
        }, 3000);
      }, 3000);
    }, 1500);
  });

  window.addEventListener('scroll', () => {
    const indicator = document.getElementById('scroll-down-indicator');
    if (indicator) {
      if (window.scrollY > 50) indicator.classList.add('user-scrolled');
      else indicator.classList.remove('user-scrolled');
    }
  });

  /* ==========================================================================
     Scroll Animations (Intersection Observer) for .reveal and .polaroid
     ========================================================================== */
  let revealInitialized = false;
  function initScrollReveal() {
    if (revealInitialized) return;
    revealInitialized = true;

    const reveals = document.querySelectorAll('.reveal');
    const polaroids = document.querySelectorAll('.polaroid');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('active'));
      polaroids.forEach(el => el.classList.add('settled'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('polaroid')) {
            entry.target.classList.add('settled');
          } else {
            entry.target.classList.add('active');
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));
    polaroids.forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     Interactive UI (Pick Side & RSVP)
     ========================================================================== */
  window.selectSide = function(side) {
    document.querySelectorAll('.side-btn').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.querySelector(`.side-btn[data-side="${side}"]`);
    if (activeBtn) activeBtn.classList.add('active');
    selectedSide = side;

    const msgEl = document.getElementById('cheer-message');
    if (msgEl) {
      msgEl.classList.remove('visible');
      setTimeout(() => {
        if (side === 'Bride') {
          msgEl.className = 'cheer-message bride-cheer';
          msgEl.innerHTML = `You're cheering for <span>Team Bride - ${CONFIG.couple.brideShort}!</span> 🌺`;
        } else {
          msgEl.className = 'cheer-message groom-cheer';
          msgEl.innerHTML = `You're cheering for <span>Team Groom - ${CONFIG.couple.groomShort}!</span> ✨`;
        }
        msgEl.classList.add('visible');
      }, 150);
    }
  };

  window.toggleAttendance = function(val) {
    attendance = val;
    const yesBtn = document.querySelector('.att-btn.yes');
    const noBtn = document.querySelector('.att-btn.no');
    const eventsGrp = document.getElementById('events-group');
    const guestsGrp = document.getElementById('guests-group');

    if (val === 'yes') {
      yesBtn.classList.add('active');
      noBtn.classList.remove('active');
      eventsGrp.style.display = 'block';
      guestsGrp.style.display = 'block';
    } else {
      noBtn.classList.add('active');
      yesBtn.classList.remove('active');
      eventsGrp.style.display = 'none';
      guestsGrp.style.display = 'none';
    }
  };

  window.showRSVPAlert = function(msg) {
    const alertBox = document.getElementById('rsvp-alert');
    const alertText = document.getElementById('rsvp-alert-text');
    if (alertBox && alertText) {
      alertText.textContent = msg;
      alertBox.style.display = 'flex';
      alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  window.closeRSVPAlert = function() {
    const alertBox = document.getElementById('rsvp-alert');
    if (alertBox) alertBox.style.display = 'none';
  };

  /* Strict UTF-8 percent-encoder so emojis render reliably in WhatsApp */
  function encodeWhatsAppUTF8(str) {
    const bytes = new TextEncoder().encode(str);
    let out = '';
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      if (
        (b >= 0x41 && b <= 0x5A) || // A-Z
        (b >= 0x61 && b <= 0x7A) || // a-z
        (b >= 0x30 && b <= 0x39) || // 0-9
        b === 0x2D || b === 0x5F || b === 0x2E || b === 0x7E // - _ . ~
      ) {
        out += String.fromCharCode(b);
      } else {
        out += '%' + b.toString(16).toUpperCase().padStart(2, '0');
      }
    }
    return out;
  }

  window.buildRSVPMessage = function() {
    const nameInput = document.getElementById('rsvp-name');
    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) return null;

    const E = {
      pray: '\u{1F64F}',
      sparkles: '\u{2728}',
      party: '\u{1F389}',
      ring: '\u{1F48D}',
      heart: '\u{2764}\u{FE0F}',
      flower: '\u{1F33A}',
      people: '\u{1F465}',
      calendar: '\u{1F4C5}',
      check: '\u{2705}',
      crown: '\u{1F451}',
      confetti: '\u{1F38A}',
      bouquet: '\u{1F490}'
    };

    const divider = '\u2501'.repeat(18);
    const couple = `${CONFIG.couple.groomShort} & ${CONFIG.couple.brideShort}`;

    const lines = [
      `${E.pray} *Jay Mataji!* ${E.sparkles}`,
      `*Wedding RSVP \u2022 ${couple}*`,
      divider,
      `${E.flower} *Guest Name:* ${name}`,
    ];

    if (attendance === 'yes') {
      const teamName = selectedSide === 'Bride'
        ? `Team Bride (${CONFIG.couple.brideShort}) ${E.flower}`
        : `Team Groom (${CONFIG.couple.groomShort}) ${E.crown}`;
      const guests = (document.getElementById('rsvp-guests').value || '1').trim();
      const events = Array.from(document.querySelectorAll('.event-chk.active'))
        .map(el => el.getAttribute('data-event'));

      lines.push(
        `${E.party} *Status:* Joyfully Attending!`,
        `${E.people} *Guests:* ${guests}`,
        `${E.ring} *Cheering For:* ${teamName}`,
        '',
        `${E.calendar} *Events Attending:*`
      );

      if (events.length > 0) {
        events.forEach(ev => lines.push(`${E.check} ${ev}`));
      } else {
        lines.push('\u2022 None selected');
      }

      lines.push(
        '',
        divider,
        `Looking forward to celebrating ${couple}'s special days with the Mahida Family! ${E.confetti}`
      );
    } else {
      lines.push(
        `${E.heart} *Status:* Regretfully Unable to Attend`,
        '',
        divider,
        `Sending heartfelt wishes and blessings to *${couple}* for a wonderful married life ahead! ${E.bouquet}${E.pray}`
      );
    }

    return lines.join('\n');
  };

  window.sendRSVP = function() {
    const nameInput = document.getElementById('rsvp-name');
    const message = buildRSVPMessage();
    if (!message) {
      showRSVPAlert("Please enter your name before sending RSVP on WhatsApp.");
      if (nameInput) nameInput.focus();
      return;
    }
    closeRSVPAlert();

    const encodedMessage = encodeWhatsAppUTF8(message);
    // api.whatsapp.com preserves UTF-8 emoji sequences more reliably across Desktop/Web/Mobile
    window.open(`https://api.whatsapp.com/send?phone=${CONFIG.rsvp.whatsappNumber}&text=${encodedMessage}`, '_blank');

    if (nameInput) nameInput.value = '';
    const guestsInput = document.getElementById('rsvp-guests');
    if (guestsInput) guestsInput.value = '1';
  };

  /* ==========================================================================
     Countdown Timer (IST target from CONFIG)
     ========================================================================== */
  const targetDate = new Date(CONFIG.countdownTargetISO).getTime();

  function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (cdIntervalId) clearInterval(cdIntervalId);
      const timerWrap = document.querySelector('#countdown .timer-container');
      const cdLabel = document.getElementById('countdown-label');
      const couple = `${CONFIG.couple.groomShort} & ${CONFIG.couple.brideShort}`;

      if (timerWrap) {
        timerWrap.innerHTML = `
          <div class="celebration-card">
            <div class="celebration-gu" lang="gu">॥ શુભ વિવાહ ॥</div>
            <h3 class="celebration-title">The Celebrations Have Begun!</h3>
            <p class="celebration-desc">With the blessings of our elders and loved ones, ${couple}'s wedding celebrations are underway. Come celebrate with us!</p>
          </div>
        `;
      }
      if (cdLabel) cdLabel.textContent = `${couple} • January 2027`;
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("cd-days").textContent = String(days).padStart(2, '0');
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("cd-mins").textContent = String(minutes).padStart(2, '0');
    document.getElementById("cd-secs").textContent = String(seconds).padStart(2, '0');
  }

  var cdIntervalId = setInterval(updateCountdown, 1000);
  updateCountdown();

  /* ==========================================================================
     Falling Petals Animation (HTML5 Canvas)
     ========================================================================== */
  function initPetals() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.getElementById("petals-canvas");
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth > 480 ? 480 : window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const petals = [];
    const petalCount = 15;

    function drawPetal(x, y, rotation, scale, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-15, -10, -15, -30, 0, -35);
      ctx.bezierCurveTo(15, -30, 15, -10, 0, 0);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    class Petal {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height - height;
        this.vy = 0.3 + Math.random() * 0.5;
        this.vx = -0.3 + Math.random() * 0.6;
        this.rotation = Math.random() * Math.PI * 2;
        this.rs = (Math.random() - 0.5) * 0.015;
        this.scale = 0.15 + Math.random() * 0.15;
        const colors = [
          'rgba(217, 123, 30, 0.72)',  /* Marigold */
          'rgba(182, 141, 64, 0.65)',  /* Soft Gold */
          'rgba(163, 42, 56, 0.72)',   /* Rose Maroon */
          'rgba(235, 165, 85, 0.7)',   /* Warm Saffron */
          'rgba(215, 110, 120, 0.68)'  /* Soft Petal */
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.y += this.vy;
        this.x += this.vx + Math.sin(this.y * 0.01) * 0.2;
        this.rotation += this.rs;
        if (this.y > height + 50) {
          this.y = -50;
          this.x = Math.random() * width;
        }
      }
      draw() {
        drawPetal(this.x, this.y, this.rotation, this.scale, this.color);
      }
    }

    for (let i = 0; i < petalCount; i++) petals.push(new Petal());

    function animate() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth > 480 ? 480 : window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    animate();
  }

  let petalsStarted = false;
  function startPetalsOnce() {
    if (!petalsStarted) {
      petalsStarted = true;
      initPetals();
    }
  }

  /* ==========================================================================
     Background Music Toggle
     ========================================================================== */
  let musicPlaying = false;

  function setMusicIcons(playing) {
    const mfab = document.getElementById('mfab');
    const unmuted = document.getElementById('icon-unmuted');
    const muted = document.getElementById('icon-muted');
    if (mfab) mfab.classList.toggle('on', playing);
    if (unmuted) unmuted.style.display = playing ? 'block' : 'none';
    if (muted) muted.style.display = playing ? 'none' : 'block';
  }

  function startBgMusicAfterVideo() {
    const bgMusic = document.getElementById('bg-music');
    if (!bgMusic) return;
    bgMusic.volume = 0.5;
    bgMusic.play().then(() => {
      musicPlaying = true;
      setMusicIcons(true);
    }).catch(e => {
      console.log("BGM start error after video:", e);
      musicPlaying = false;
      setMusicIcons(false);
    });
  }

  window.toggleMusic = function() {
    const bgMusic = document.getElementById('bg-music');
    if (!bgMusic) return;
    if (musicPlaying) {
      bgMusic.pause();
      musicPlaying = false;
      setMusicIcons(false);
    } else {
      bgMusic.play().then(() => {
        musicPlaying = true;
        setMusicIcons(true);
      }).catch(() => {
        musicPlaying = false;
        setMusicIcons(false);
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const bgMusic = document.getElementById('bg-music');
    if (bgMusic) {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    }
  });
