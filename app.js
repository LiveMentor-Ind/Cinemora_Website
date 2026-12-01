/**
 * CINEMORA - Interactive Application Logic (Sapphire & Cyan Edition)
 * Zero Yellow Palette - Pure Luxury Aesthetics
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar Scroll Blur Effect
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 2. Mobile Menu Toggle
  const hamburger = document.getElementById("navHamburger");
  const navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      const isOpen = navLinks.classList.contains("open");
      hamburger.innerHTML = isOpen ? "&#x2715;" : "&#x2630;";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.innerHTML = "&#x2630;";
      });
    });
  }

  // 3. Modal System (Community Guidelines)
  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  const legalContent = {
    guidelines: {
      title: "Cinemora Community & Creator Standards",
      html: `
        <h4>1. Pure Storytelling & Creator Immersion</h4>
        <p>Cinemora was engineered for cinema lovers and independent creators. Our ecosystem is built on respect for the viewer's immersion: pure cinematic presentation, seamless streaming, and high-fidelity sound.</p>

        <h4>2. Creator Authenticity & Mandatory Intro Standards</h4>
        <p>All creators participating in the Cinemora Showcase must include the official high-definition 1080p Cinemora Opening Sting at 00:00 of their master video file before exporting to Google Drive. This establishes a recognized stamp of indie film craftsmanship across our worldwide viewers.</p>

        <h4>3. AI-Assisted & AI-Generated Productions</h4>
        <p>Cinemora proudly welcomes AI-generated cinema and hybrid productions. Creators must truthfully declare their production category and AI generation toggles during submission to ensure accurate catalog classification for audiences.</p>

        <h4>4. Hardware Integrity & Anti-Piracy</h4>
        <p>Cinemora enforces Android <code>FLAG_SECURE</code> hardware-level protections. Attempting to tamper with client-side protections, extract raw stream chunks for commercial piracy, or alter DRM flags is strictly prohibited.</p>
      `
    }
  };

  window.openModal = function(type) {
    if (!modalOverlay || !legalContent[type]) return;
    modalTitle.textContent = legalContent[type].title;
    modalContent.innerHTML = legalContent[type].html;
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  window.closeModal = function() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalOkBtn) modalOkBtn.addEventListener("click", closeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  // 4. Smooth Scrolling for In-Page Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#") {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });

  // 5. Competition Live Countdown Timer (Target: Dec 5, 2026 23:59:59 IST)
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");

  if (cdDays && cdHours && cdMins && cdSecs) {
    // Dec 5, 2026 23:59:59 IST is UTC 2026-12-05T18:29:59Z
    const targetDate = new Date("2026-12-05T18:29:59Z").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        cdDays.textContent = "00";
        cdHours.textContent = "00";
        cdMins.textContent = "00";
        cdSecs.textContent = "00";
        const title = document.querySelector(".countdown-title");
        if (title) title.innerHTML = '<span class="countdown-live-dot" style="background:#ff3b30"></span> REGISTRATION WINDOW CLOSED';
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      cdDays.textContent = days < 10 ? "0" + days : days;
      cdHours.textContent = hours < 10 ? "0" + hours : hours;
      cdMins.textContent = minutes < 10 ? "0" + minutes : minutes;
      cdSecs.textContent = seconds < 10 ? "0" + seconds : seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // 6. Interactive FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const questionBtn = item.querySelector(".faq-question");
      if (questionBtn) {
        questionBtn.addEventListener("click", () => {
          const isActive = item.classList.contains("active");

          // Close other open FAQ items for clean accordion experience
          faqItems.forEach(otherItem => {
            if (otherItem !== item) {
              otherItem.classList.remove("active");
              const otherBtn = otherItem.querySelector(".faq-question");
              if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            }
          });

          // Toggle current
          if (isActive) {
            item.classList.remove("active");
            questionBtn.setAttribute("aria-expanded", "false");
          } else {
            item.classList.add("active");
            questionBtn.setAttribute("aria-expanded", "true");
          }
        });
      }
    });
  }

  // 7. Interactive Screen Tour Switcher (5 Real Mobile App Screens)
  const screensData = [
    {
      id: "home",
      indexBadge: "01 / Home Screen",
      statusBadge: "Live on Android",
      title: "Home Cinema & Festival Spotlight",
      img: "assets/screenshots/home_screen.jpg",
      lead: "The front gate of CineMora. High-impact marquee spotlight showcasing festival selections with instant play, transparent metadata, and a cinematic sanctuary.",
      features: [
        {
          title: "✨ Festival Spotlight Marquee",
          desc: "Full-bleed hero banner featuring verified releases like 'Nationalism In India Part 1' with one-tap Watch & Details actions."
        },
        {
          title: "⚡ 100% Free For All",
          desc: "Decentralized cloud streaming for independent filmmakers with direct playback from Google Drive masters."
        },
        {
          title: "🎞️ Trending Now Carousel",
          desc: "Fluid horizontal browsing of trending community releases with instant view-counts and runtime badges."
        },
        {
          title: "📱 Cinema-First Navigation",
          desc: "Ergonomic bottom navigation for seamless one-thumb switching between Home, Discover, Studio, and Profile."
        }
      ],
      tags: ["Festival Spotlight", "100% Free", "120 FPS Fluidity", "Google Drive Engine"]
    },
    {
      id: "discover",
      indexBadge: "02 / Discover Screen",
      statusBadge: "5 Films Indexed",
      title: "Discover Cinema & 24 Genre Filters",
      img: "assets/screenshots/discover_screen.jpg",
      lead: "Sub-millisecond search and smart catalog discovery. Audiences can instantly filter across 24 film genres and sort by trending, newest, top rated, most watched, or most liked.",
      features: [
        {
          title: "🔍 Instant Live Search",
          desc: "Fast query matching across film titles, director names, plot synopses, and genre tags with live count telemetry."
        },
        {
          title: "🎭 24 Multi-Genre Selectors",
          desc: "One-tap category chips spanning Drama, Sci-Fi, Thriller, AI Cinema, Animation, Romance, Documentary, and more."
        },
        {
          title: "⚡ 5 Dynamic Sort Algorithms",
          desc: "Explore through Trending, Newest, Top Rated, Most Watched, and Most Liked with live result count telemetry."
        },
        {
          title: "🎬 Rich Film Metadata Cards",
          desc: "Displays HD poster artwork, precise duration (e.g. 1m 27s), release year (2026), genre tags, and view counters."
        }
      ],
      tags: ["24 Genres", "5 Sort Tabs", "Live Telemetry", "AI Cinema Tags"]
    },
    {
      id: "studio",
      indexBadge: "03 / Creator Studio",
      statusBadge: "Active Creator Portal",
      title: "Creator Studio & Director Tiers",
      img: "assets/screenshots/creator_studio_updated.jpg",
      lead: "The filmmaker command center. Manage submissions, request marquee spotlights, download the mandatory intro video, and track audience telemetry across your entire filmography.",
      features: [
        {
          title: "➕ One-Touch Film Submission",
          desc: "Primary blue CTA button launching direct film indexing with Drive link resolution and metadata controls."
        },
        {
          title: "✨ Spotlight Your Film Program",
          desc: "Built-in request portal allowing indie filmmakers to apply for premium CineMora home banner curation."
        },
        {
          title: "📹 Mandatory Intro Video Hub",
          desc: "Direct access to the official 1080p CineMora motion intro (must be placed at 00:00 of the Google Drive master)."
        },
        {
          title: "📊 4-Metric Studio Performance",
          desc: "Real-time telemetry tracking Total Views (49), Followers (2), Total Likes (5), and Published Films (4) with Director Tier progress."
        }
      ],
      tags: ["+ Submit Film", "Spotlight Requests", "Mandatory Intro", "Director Tiers"]
    },
    {
      id: "submit",
      indexBadge: "04 / Submit Film",
      statusBadge: "Standardized Publishing",
      title: "Film Submission & 5-Tier Age Rating",
      img: "assets/screenshots/submit_film_updated.jpg",
      lead: "A seamless, transparent publishing pipeline. Includes character-capped metadata, production category chips, AI-Assisted toggles, and verified 5-tier age classification.",
      features: [
        {
          title: "📝 Precise Metadata Limits",
          desc: "Enforced limits on Film Title (60 chars) and Story Synopsis (500 chars) ensuring clean UI rendering."
        },
        {
          title: "🏷️ Production Categories",
          desc: "Distinct categorization for Indie Film, Feature Film, Short Film, and dedicated AI Cinema productions."
        },
        {
          title: "🤖 Transparent AI-Assisted Toggle",
          desc: "Filmmakers truthfully disclose AI-generated or AI-assisted visuals to ensure proper catalog indexing."
        },
        {
          title: "🛡️ Official 5-Tier Age Classification",
          desc: "Complete CBFC-aligned ratings: U (Universal), U/A 7+, U/A 13+, U/A 16+, and A (Adults 18+) for content safety."
        }
      ],
      tags: ["5-Tier Age Rating", "AI Cinema Toggle", "Zero Ingestion Fees", "Drive Stream Link"]
    },
    {
      id: "profile",
      indexBadge: "05 / Profile & Pass",
      statusBadge: "Verified Creator Profile",
      title: "Filmmaker Profile & Verified Pass",
      img: "assets/screenshots/profile_screen.jpg",
      lead: "Personalized creator identity and film portfolio. Features verified director badges, audience engagement statistics, instant Filmmaker Pass sharing, and curated film shelves.",
      features: [
        {
          title: "🎟️ One-Tap Filmmaker Pass Sharing",
          desc: "Generates branded digital collectible passes with verified director credentials for Instagram and WhatsApp."
        },
        {
          title: "👤 Verified Creator Identity",
          desc: "Verified badge, director handle (@tusharavind_sonti), creator category (Indie Filmmaker), and age indicator (Age: 15)."
        },
        {
          title: "📈 Public Audience Telemetry",
          desc: "Displays transparent community engagement metrics: 49 Total Views, 5 Likes, and 2 Followers."
        },
        {
          title: "📚 Curated Film Library Tabs",
          desc: "Seamless switching between Liked films, Watch History, and My Films (director's indexed releases)."
        }
      ],
      tags: ["Filmmaker Pass", "Verified Badge", "Age: 15 Founder", "Portfolio Shelves"]
    }
  ];

  const stagePhoneImg = document.getElementById("stagePhoneImg");
  const stageIndexBadge = document.getElementById("stageIndexBadge");
  const stageStatusBadge = document.getElementById("stageStatusBadge");
  const stageTitle = document.getElementById("stageTitle");
  const stageLead = document.getElementById("stageLead");
  const stageFeatureGrid = document.getElementById("stageFeatureGrid");
  const stageTelemetryStrip = document.getElementById("stageTelemetryStrip");
  const screenTabBtns = document.querySelectorAll(".screen-tab-btn");
  const panoCards = document.querySelectorAll(".pano-card");

  function switchScreen(index) {
    if (index < 0 || index >= screensData.length) return;
    const data = screensData[index];

    // Update active tab buttons
    screenTabBtns.forEach((btn, i) => {
      if (i === index) {
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
      } else {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      }
    });

    // Update active pano card highlights
    panoCards.forEach((card, i) => {
      if (i === index) {
        card.style.borderColor = "var(--blue-electric)";
        card.style.boxShadow = "0 0 25px rgba(0, 210, 255, 0.35)";
      } else {
        card.style.borderColor = "";
        card.style.boxShadow = "";
      }
    });

    // Smooth image transition
    if (stagePhoneImg) {
      stagePhoneImg.style.opacity = "0.2";
      setTimeout(() => {
        stagePhoneImg.src = data.img;
        stagePhoneImg.alt = "Cinemora App Screen - " + data.title;
        stagePhoneImg.style.opacity = "1";
      }, 150);
    }

    if (stageIndexBadge) stageIndexBadge.textContent = data.indexBadge;
    if (stageStatusBadge) stageStatusBadge.textContent = data.statusBadge;
    if (stageTitle) stageTitle.textContent = data.title;
    if (stageLead) stageLead.textContent = data.lead;

    // Rebuild feature grid
    if (stageFeatureGrid) {
      stageFeatureGrid.innerHTML = data.features.map(f => `
        <div class="stage-feature-item">
          <h5>${f.title}</h5>
          <p>${f.desc}</p>
        </div>
      `).join("");
    }

    // Rebuild telemetry strip
    if (stageTelemetryStrip) {
      stageTelemetryStrip.innerHTML = data.tags.map(t => `
        <span class="stage-telemetry-tag">
          <span style="color: var(--blue-electric); font-weight: bold;">&bull;</span> ${t}
        </span>
      `).join("");
    }
  }

  // Bind click handlers to screen tab buttons
  screenTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-screen-index"), 10);
      switchScreen(idx);
    });
  });

  // Bind click handlers to pano cards
  panoCards.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = parseInt(card.getAttribute("data-screen-index"), 10);
      switchScreen(idx);
      const stageCard = document.getElementById("interactiveStageCard");
      if (stageCard) {
        stageCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  // 8. Global Real-Time Download Counter (Base: 35, synced via /api/downloads across all users)
  const baseDownloadCount = 35;
  const storedCount = parseInt(localStorage.getItem("cinemora_download_count"), 10);
  let currentDownloads = (!isNaN(storedCount) && storedCount >= baseDownloadCount) ? storedCount : baseDownloadCount;

  function updateDownloadDisplays(count) {
    const safeVal = Math.max(baseDownloadCount, Number(count) || baseDownloadCount);
    document.querySelectorAll(".live-download-count").forEach(el => {
      el.textContent = safeVal;
    });
  }

  updateDownloadDisplays(currentDownloads);

  // Sync live worldwide count on load
  fetch("/api/downloads", { method: "GET", cache: "no-store" })
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      if (d && Number.isFinite(Number(d.downloads))) {
        currentDownloads = Math.max(baseDownloadCount, Number(d.downloads));
        localStorage.setItem("cinemora_download_count", currentDownloads);
        updateDownloadDisplays(currentDownloads);
      }
    })
    .catch(() => {});

  // Increment global worldwide count whenever any visitor clicks Download APK
  document.querySelectorAll('a[href*="Cinemora.apk"], .btn-download-apk').forEach(link => {
    link.addEventListener("click", () => {
      currentDownloads += 1;
      localStorage.setItem("cinemora_download_count", currentDownloads);
      updateDownloadDisplays(currentDownloads);
      fetch("/api/downloads", { method: "POST", keepalive: true })
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (d && Number.isFinite(Number(d.downloads))) {
            currentDownloads = Math.max(currentDownloads, Number(d.downloads));
            localStorage.setItem("cinemora_download_count", currentDownloads);
            updateDownloadDisplays(currentDownloads);
          }
        })
        .catch(() => {});
    });
  });

  // 9. Multi-Device Adaptive Detection & Dynamic Layout Profile
  function applyDeviceAdaptiveProfile() {
    const w = window.innerWidth;
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    const deviceType = w <= 640 ? "phone" : w <= 1024 ? "tablet" : "desktop";
    const osType = isIOS ? "ios" : isAndroid ? "android" : "desktop";

    document.documentElement.dataset.device = deviceType;
    document.documentElement.dataset.os = osType;

    const pill = document.getElementById("deviceAdaptivePill");
    if (pill) {
      if (deviceType === "phone" && osType === "android") {
        pill.innerHTML = "<span>&#128241;</span> Android Phone Mode &bull; Direct APK + Mobile Streaming Ready";
      } else if (osType === "ios") {
        pill.innerHTML = "<span>&#128241;</span> iPhone / iPad Mode &bull; Instant Web Cinema (No Install Needed)";
      } else if (deviceType === "tablet") {
        pill.innerHTML = "<span>&#128187;</span> Tablet Adaptive Layout &bull; Multi-Column Cinema View";
      } else if (deviceType === "phone") {
        pill.innerHTML = "<span>&#128241;</span> Mobile Adaptive Layout &bull; Fast One-Thumb View";
      } else {
        pill.innerHTML = "<span>&#128421;</span> Desktop Widescreen Mode &bull; Web Streamer + QR Sync";
      }
    }

    // On iOS devices, prioritize Web Cinema Streaming as primary action since APKs are Android-only
    const heroApk = document.getElementById("heroApkBtn");
    const heroWatch = document.getElementById("heroWatchBtn");
    if (heroApk && heroWatch) {
      if (isIOS) {
        heroWatch.className = "btn btn-primary btn-lg";
        heroApk.className = "btn btn-secondary btn-lg btn-download-apk";
      } else {
        heroApk.className = "btn btn-primary btn-lg btn-download-apk";
        heroWatch.className = "btn btn-secondary btn-lg";
      }
    }
  }

  applyDeviceAdaptiveProfile();
  window.addEventListener("resize", applyDeviceAdaptiveProfile);

  // 10. Dynamic Cloud Firestore Sync (Live Streaming Films & Update Version)
  const STREAM_HOST = "https://cinemora-hdstream.netlify.app";
  const FIRESTORE_BASE = "https://firestore.googleapis.com/v1/projects/cineai-cinema/databases/(default)/documents";

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCompact(n) {
    const v = Number(n || 0);
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
    if (v >= 1_000) return (v / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
    return String(v);
  }

  function formatDur(sec) {
    const s = Math.max(0, Number(sec || 0));
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return m + "m " + String(r).padStart(2, "0") + "s";
  }

  async function syncDynamicPortalData() {
    const grid = document.getElementById("liveFilmsGrid");
    const countEl = document.getElementById("liveFilmsCountVal");
    const viewsEl = document.getElementById("liveTotalViewsVal");
    const verEl = document.getElementById("portalVersionText");

    try {
      const updRes = await fetch(`${FIRESTORE_BASE}/app_config/update_broadcast`);
      if (updRes.ok) {
        const updDoc = await updRes.json();
        const f = updDoc.fields || {};
        const vName = f.versionName?.stringValue;
        if (vName && verEl) verEl.textContent = vName;
      }
    } catch (_) {}

    if (!grid) return;

    try {
      const res = await fetch(`${FIRESTORE_BASE}/films?pageSize=100`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const docs = Array.isArray(json.documents) ? json.documents : [];

      const approved = [];
      let totalViews = 0;

      for (const d of docs) {
        const f = d.fields || {};
        const status = f.status?.stringValue || "PENDING";
        const restricted = f.isRestricted?.booleanValue === true;
        if (status !== "APPROVED" || restricted) continue;

        const docId = (d.name || "").split("/").pop();
        const views = Number(f.viewsCount?.integerValue ?? f.viewsCount?.doubleValue ?? 0);
        const dur = Number(f.durationSeconds?.integerValue ?? f.durationSeconds?.doubleValue ?? 0);
        const createdAt = Number(f.createdAt?.integerValue ?? f.createdAt?.doubleValue ?? 0);
        totalViews += views;

        approved.push({
          id: docId,
          title: f.title?.stringValue || "Untitled",
          creatorName: f.creatorName?.stringValue || "Cinemora Creator",
          genre: f.genre?.stringValue || "Cinema",
          rating: f.contentRating?.stringValue || "U/A 13+",
          views,
          dur,
          createdAt,
        });
      }

      approved.sort((a, b) => (b.views - a.views) || (b.createdAt - a.createdAt));

      if (countEl) countEl.textContent = String(approved.length);
      if (viewsEl) viewsEl.textContent = formatCompact(totalViews);

      const topList = approved.slice(0, 10);
      if (topList.length === 0) {
        grid.innerHTML = `<div class="live-film-card" style="padding:18px; grid-column:span 2;"><strong style="color:#fff;">Catalog Syncing</strong><span style="font-size:0.82rem; color:var(--text-silver); margin-top:4px;">Visit ${STREAM_HOST} to stream live indie films.</span></div>`;
        return;
      }

      grid.innerHTML = topList
        .map((film) => {
          const posterSrc = `${STREAM_HOST}/stream?f=${encodeURIComponent(film.id)}&kind=img&w=420`;
          const watchHref = `${STREAM_HOST}/?film=${encodeURIComponent(film.id)}`;
          return `
            <a href="${watchHref}" target="_blank" rel="noopener noreferrer" class="live-film-card">
              <div class="live-film-poster-wrap">
                <img src="${posterSrc}" alt="${escHtml(film.title)}" loading="lazy" referrerpolicy="no-referrer">
                <div class="live-film-badge-top">
                  <span class="live-film-pill accent">${escHtml(film.rating)}</span>
                  <span class="live-film-pill">${formatDur(film.dur)}</span>
                </div>
              </div>
              <div class="live-film-meta">
                <div class="live-film-title">${escHtml(film.title)}</div>
                <div class="live-film-sub">${escHtml(film.creatorName)} &bull; ${formatCompact(film.views)} views</div>
              </div>
            </a>
          `;
        })
        .join("");
    } catch (_) {
      grid.innerHTML = `<a href="${STREAM_HOST}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-blue">Open Live Web Streamer &rarr;</a>`;
    }
  }

  syncDynamicPortalData();
});

