(function () {
  "use strict";

  const PHONE_INTERNATIONAL = "96555361270";

  // All 19 workspace videos sorted with lightest clips first for fast page performance
  const PROJECT_VIDEOS = [
    {
      file: "WhatsApp Video 2026-12-08 at 11.32.29 PM.mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "قص خرسانة ليزر بدقة هندسية",
      desc: "تنفيذ قص جدار خرساني بالمنشار الماسي الموجه بالليزر بدون أي اهتزاز."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.30 PM (1).mp4",
      category: "restoration",
      categoryLabel: "مقاول ترميم",
      title: "ترميم وتعديل إنشائي للخرسانة",
      desc: "أعمال تعديل وترميم هيكل خرساني وتجهيز الفتحات وفق المخطط."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.32.32 PM.mp4",
      category: "core",
      categoryLabel: "تخريم بالكور",
      title: "تخريم خرسانة بالكور بالتبريد المائي",
      desc: "ثقب دائري نظيف في الخرسانة المسلحة لتمرير التمديدات بدون غبار."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.40.42 PM (2).mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "فتح باب بالخرسانة المسلحة بالليزر",
      desc: "حواف مستقيمة تماماً وجاهزة لتركيب الإطار دون تكسير عشوائي."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.28 PM.mp4",
      category: "concrete",
      categoryLabel: "قص جدران وأسقف",
      title: "قص وتجهيز فتحات الأسقف الخرسانية",
      desc: "تنفيذ فتحات هندسية دقيقة في السقف مع الحفاظ على الأمان الإنشائي."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.26 PM (2).mp4",
      category: "core",
      categoryLabel: "تخريم بالكور",
      title: "تخريم فتحات دكتات التكييف والسباكة",
      desc: "تخريم خرساني بأقطار متعددة في الفلل والمباني بالكويت."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.27 PM (1).mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "قص خرسانة بدون تصدع للجدران",
      desc: "استخدام المنشار الماسي لحماية الجدران المجاورة من التشققات."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.40.42 PM (1).mp4",
      category: "concrete",
      categoryLabel: "قص جدران وأسقف",
      title: "مقاول قص خرسانة وتعديل فتحات",
      desc: "قص وتعديل واجهات وجدران خرسانية في المواقع السكنية."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.40.42 PM (3).mp4",
      category: "restoration",
      categoryLabel: "مقاول ترميم",
      title: "ترميم وتأهيل مقاطع خرسانية",
      desc: "تنفيذ أعمال مقاول ترميم ومعالجة العناصر الخرسانية بدقة."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.40.41 PM.mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "تقطيع خرسانة ليزر للفتحات الكبيرة",
      desc: "مراحل قص خرسانة مسلحة بسماكات عالية باستخدام منشار الجدار."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.40.42 PM.mp4",
      category: "concrete",
      categoryLabel: "قص جدران وأسقف",
      title: "قص بلاطات خرسانية وفتحات درج",
      desc: "قص السقف الخرساني لعمل مناور المصاعد والدرج الداخلي."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.29 PM.mp4",
      category: "core",
      categoryLabel: "تخريم بالكور",
      title: "تخريم بالكور في الجسور الخرسانية",
      desc: "اختراق الخرسانة المسلحة والحديد بدقة دون إضعاف الجسر."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.27 PM.mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "قص ليزر لتوسعة النوافذ والأبواب",
      desc: "تنفيذ توسعة فتحات معمارية في الفلل والمجمعات بالكويت."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.30 PM.mp4",
      category: "restoration",
      categoryLabel: "مقاول ترميم",
      title: "مقاول ترميم وتدعيم مباني الكويت",
      desc: "تهيئة الموقع وتدعيم الفتحات الخرسانية بعد القص."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.26 PM (1).mp4",
      category: "concrete",
      categoryLabel: "قص جدران وأسقف",
      title: "إزالة أجزاء خرسانية بأمان كامل",
      desc: "فصل الكتل الخرسانية الكبيرة لسهولة رفعها دون أضرار."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.29 PM (2).mp4",
      category: "laser",
      categoryLabel: "قص خرسانة ليزر",
      title: "أعمال قص خرسانة ليزر متكاملة",
      desc: "خطوات القياس والتثبيت والقص الليزري في الموقع."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.29 PM (1).mp4",
      category: "concrete",
      categoryLabel: "قص جدران وأسقف",
      title: "قص خرسانة السراديب والممرات",
      desc: "تعديل مداخل وممرات السرداب وفق المواصفات الهندسية."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.26 PM.mp4",
      category: "restoration",
      categoryLabel: "مقاول ترميم",
      title: "مشروع قص وتعديل وترميم متكامل",
      desc: "توثيق كامل لأعمال مقاول خرسانة ومقاول ترميم في الكويت."
    },
    {
      file: "WhatsApp Video 2026-12-08 at 11.43.28 PM (1).mp4",
      category: "core",
      categoryLabel: "تخريم بالكور",
      title: "مشروع تخريم بالكور وقص خرسانة",
      desc: "تنفيذ فتحات التمديدات والقص الماسي في مشروع متكامل."
    }
  ];

  const SERVICE_RECOMMENDATIONS = {
    "قص خرسانة ليزر": {
      equipment: "منشار جداري ماسي بتوجيه ليزر + تبريد مائي",
      summary:
        "نعتمد على المنشار الماسي الموجه بالليزر لفصل الكتل الخرسانية بدقة مليمترية بدون اهتزاز، مما يحمي الجدران والأسقف المجاورة."
    },
    "فتح أبواب ونوافذ ومصاعد": {
      equipment: "منشار قص حوائط وأسقف + دعامات أمان هندسية",
      summary:
        "يتم تخطيط الفتحة بدقة وتثبيت السكة الحديدية للمنشار الماسي لقص الأبواب أو النوافذ أو مناور المصاعد بحواف مستقيمة جاهزة للتركيب."
    },
    "تخريم خرسانة بالكور": {
      equipment: "ماكينة كور دريل مائية بأسطوانات ماسية متعددة الأقطار",
      summary:
        "تنفيذ فتحات دائرية نظيفة في الخرسانة المسلحة لتمديدات التكييف والسباكة والكهرباء دون تكسير عشوائي أو غبار."
    },
    "مقاول خرسانة وتعديلات": {
      equipment: "منظومة قص وفصل خرساني + معدات إزالة آمنة",
      summary:
        "تعديل التقسيمات الداخلية وإزالة الجدران أو الأجزاء الخرسانية غير الحاملة مع الحفاظ الكامل على سلامة الهيكل الإنشائي."
    },
    "مقاول ترميم وتدعيم إنشائي": {
      equipment: "مواد حقن إيبوكسي + أنظمة تدعيم ومعالجة خرسانية",
      summary:
        "فحص شامل لمناطق التلف والشروخ ومعالجة حديد التسليح والخرسانة بمواد هندسية معتمدة لإطالة عمر المبنى."
    },
    "قص أرضيات وبلاطات خرسانية": {
      equipment: "منشار أرضيات هيدروليكي ماسي (Floor Saw)",
      summary:
        "قص البلاطات الأرضية والسراديب والممرات لأعمال تمديد الصرف الصحي أو عمل فواصل التمدد باستقامة كاملة."
    }
  };

  const KUWAIT_GOVERNORATES = {
    capital: {
      title: "محافظة العاصمة — تغطية شاملة لجميع المناطق",
      summary:
        "ننفذ أعمال قص الخرسانة بالليزر وتخريم الكور والترميم للفلل والمجمعات الإدارية والتجارية في جميع ضواحي العاصمة.",
      areas: ["مدينة الكويت", "الشويخ", "السرة", "قرطبة", "اليرموك", "كيفان", "الروضة", "العديلية", "الفيحاء", "النزهة", "الشامية", "ضاحية عبدالله السالم", "الدسمة", "بنيد القار", "شرق", "المرقاب", "غرناطة", "الصليبيخات"]
    },
    hawalli: {
      title: "محافظة حولي — خدمات قص خرسانة وترميم متكاملة",
      summary:
        "فرق متخصصة في قص خرسانة ليزر وتعديل الشقق والفلل والمجمعات التجارية بدون إزعاج أو غبار في محافظة حولي.",
      areas: ["حولي", "السالمية", "الجابرية", "سلوى", "الرميثية", "بيان", "مشرف", "مبارك العبدالله", "الشعب", "الزهراء", "حطين", "الصديق", "الشهداء", "السلام"]
    },
    farwaniya: {
      title: "محافظة الفروانية — قص خرسانة وتخريم بالكور",
      summary:
        "تجهيزات كاملة لأعمال فتح الأبواب والنوافذ وتخريم التكييف والسباكة والترميم في جميع مناطق الفروانية.",
      areas: ["الفروانية", "خيطان", "العارضية", "الفردوس", "إشبيلية", "الرابية", "الرحاب", "الأندلس", "الرقعي", "صباح الناصر", "عبدالله المبارك", "جليب الشيوخ", "العمرية"]
    },
    ahmadi: {
      title: "محافظة الأحمدي — تغطية سكنية وصناعية كاملة",
      summary:
        "تنفيذ مشاريع قص الخرسانة بالليزر والأرضيات الخرسانية وأعمال مقاول الترميم في الأحمدي والمناطق الساحلية والجنوبية.",
      areas: ["الأحمدي", "الفحيحيل", "المنقف", "العقيلة", "الفنطاس", "أبو حليفة", "المهبولة", "الرقة", "هدية", "الصباحية", "جابر العلي", "فهد الأحمد", "صباح الأحمد", "الخيران", "الوفرة"]
    },
    jahra: {
      title: "محافظة الجهراء — مقاول قص خرسانة وترميم",
      summary:
        "تغطية كاملة لمشاريع القسائم الجديدة والفلل القائمة في الجهراء ومدينة المطلاع وسعد العبدالله.",
      areas: ["الجهراء", "سعد العبدالله", "المطلاع", "القصر", "العيون", "النعيم", "النسيم", "تيماء", "الواحة", "الصليبية", "كبد"]
    },
    mubarak: {
      title: "محافظة مبارك الكبير — دقة الليزر والأمان الإنشائي",
      summary:
        "أحدث معدات القص الماسي وتخريم الكور وترميم الفلل في جميع مناطق محافظة مبارك الكبير.",
      areas: ["صباح السالم", "القرين", "العدان", "القصور", "مبارك الكبير", "المسايل", "أبو فطيرة", "الفنيطيس", "صبحان"]
    }
  };

  /**
   * Enforce absolute silence on all video elements ("بدون صوت")
   */
  function enforceVideoSilence(videoEl) {
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.volume = 0;

    if (!videoEl.dataset.silenceBound) {
      videoEl.dataset.silenceBound = "true";
      const lockMute = function () {
        if (!videoEl.muted || videoEl.volume !== 0) {
          videoEl.muted = true;
          videoEl.volume = 0;
        }
      };
      videoEl.addEventListener("volumechange", lockMute);
      videoEl.addEventListener("play", lockMute);
      videoEl.addEventListener("loadedmetadata", lockMute);
    }
  }

  /**
   * Scroll progress laser indicator & mobile navigation drawer
   */
  function initNavigationAndScroll() {
    const progressBar = document.getElementById("scrollProgress");
    const menuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.getElementById("mainNav");

    window.addEventListener(
      "scroll",
      function () {
        if (!progressBar) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = pct + "%";
      },
      { passive: true }
    );

    if (menuBtn && mainNav) {
      menuBtn.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          mainNav.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /**
   * Hero Reel Switcher
   */
  function initHeroReel() {
    const heroVideo = document.getElementById("heroReelVideo");
    const heroCaption = document.getElementById("heroReelCaption");
    const tabs = document.querySelectorAll(".reel-tab");
    if (!heroVideo || !tabs.length) return;

    enforceVideoSilence(heroVideo);

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        const src = tab.getAttribute("data-src");
        const caption = tab.getAttribute("data-caption");
        if (src && heroVideo.getAttribute("src") !== src) {
          heroVideo.src = src;
          enforceVideoSilence(heroVideo);
          heroVideo.play().catch(function () {});
        }
        if (heroCaption && caption) {
          heroCaption.textContent = caption;
        }
        if (window.KuwaitConcreteTracker) {
          window.KuwaitConcreteTracker.trackInteraction("hero_reel_switch", { tab: tab.textContent.trim() });
        }
      });
    });
  }

  /**
   * Interactive Before/After Laser Comparison Slider
   */
  function initComparisonSlider() {
    const range = document.getElementById("compareRange");
    const overlay = document.getElementById("compareOverlay");
    const divider = document.getElementById("compareDivider");
    if (!range || !overlay || !divider) return;

    function updatePosition(val) {
      const pct = Math.min(95, Math.max(5, Number(val)));
      overlay.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
      divider.style.left = pct + "%";
    }

    range.addEventListener("input", function () {
      updatePosition(range.value);
    });

    range.addEventListener("change", function () {
      if (window.KuwaitConcreteTracker) {
        window.KuwaitConcreteTracker.trackInteraction("comparison_interact", { position: range.value });
      }
    });

    updatePosition(range.value);
  }

  /**
   * Video Portfolio Gallery + Lazy Observer + Reel Modal
   */
  function initVideoGallery() {
    const grid = document.getElementById("videoGrid");
    const loadMoreWrap = document.getElementById("loadMoreWrap");
    const loadMoreBtn = document.getElementById("loadMoreVideosBtn");
    const remainingCountEl = document.getElementById("remainingVideosCount");
    const filterButtons = document.querySelectorAll(".filter-btn");

    // Counts
    const counts = { all: PROJECT_VIDEOS.length, laser: 0, core: 0, concrete: 0, restoration: 0 };
    PROJECT_VIDEOS.forEach(function (v) {
      if (counts[v.category] !== undefined) counts[v.category] += 1;
    });
    const mapCountId = {
      all: "countAll",
      laser: "countLaser",
      core: "countCore",
      concrete: "countConcrete",
      restoration: "countRestoration"
    };
    Object.keys(mapCountId).forEach(function (key) {
      const el = document.getElementById(mapCountId[key]);
      if (el) el.textContent = counts[key];
    });

    let currentFilter = "all";
    let showAll = false;
    const INITIAL_LIMIT = 8;

    // IntersectionObserver to lazily attach video metadata only when scrolled near
    const lazyObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  const vid = entry.target;
                  if (vid.dataset.src && !vid.getAttribute("src")) {
                    vid.setAttribute("src", vid.dataset.src);
                    vid.preload = "metadata";
                    enforceVideoSilence(vid);
                  }
                  lazyObserver.unobserve(vid);
                }
              });
            },
            { rootMargin: "250px 0px" }
          )
        : null;

    function getFilteredVideos() {
      if (currentFilter === "all") return PROJECT_VIDEOS;
      return PROJECT_VIDEOS.filter(function (v) {
        return v.category === currentFilter;
      });
    }

    function renderGrid() {
      if (!grid) return;
      const filtered = getFilteredVideos();
      const visibleList =
        currentFilter === "all" && !showAll ? filtered.slice(0, INITIAL_LIMIT) : filtered;

      grid.innerHTML = "";

      visibleList.forEach(function (item) {
        const globalIndex = PROJECT_VIDEOS.indexOf(item);
        const encodedSrc = encodeURI(item.file) + "#t=0.5";

        const card = document.createElement("article");
        card.className = "video-card";

        card.innerHTML =
          '<div class="video-thumb-wrap" data-index="' + globalIndex + '">' +
          '  <video class="js-muted-video" data-src="' + encodedSrc + '" muted loop playsinline disableRemotePlayback preload="none" aria-label="' + item.title + '"></video>' +
          '  <div class="video-overlay-top">' +
          '    <span class="video-cat-pill">' + item.categoryLabel + "</span>" +
          '    <span class="video-silent-pill">بدون صوت 🔇</span>' +
          "  </div>" +
          '  <button type="button" class="video-play-btn" aria-label="تشغيل ' + item.title + '">▶</button>' +
          "</div>" +
          '<div class="video-card-body">' +
          "  <h3>" + item.title + "</h3>" +
          "  <p>" + item.desc + "</p>" +
          '  <div class="video-card-footer">' +
          '    <button type="button" class="video-expand-btn" data-index="' + globalIndex + '">تكبير الفيديو ⤢</button>' +
          '    <a href="tel:+96555361270" class="inline-link js-track-phone" data-location="video-card" dir="ltr">55361270</a>' +
          "  </div>" +
          "</div>";

        const videoEl = card.querySelector("video");
        const thumbWrap = card.querySelector(".video-thumb-wrap");
        const expandBtn = card.querySelector(".video-expand-btn");

        enforceVideoSilence(videoEl);
        if (lazyObserver) {
          lazyObserver.observe(videoEl);
        } else {
          videoEl.setAttribute("src", encodedSrc);
        }

        // Hover preview play (muted) on desktop
        thumbWrap.addEventListener("mouseenter", function () {
          if (!videoEl.getAttribute("src") && videoEl.dataset.src) {
            videoEl.setAttribute("src", videoEl.dataset.src);
          }
          enforceVideoSilence(videoEl);
          videoEl.play().then(function () {
            card.classList.add("is-playing");
          }).catch(function () {});
        });

        thumbWrap.addEventListener("mouseleave", function () {
          videoEl.pause();
          card.classList.remove("is-playing");
        });

        thumbWrap.addEventListener("click", function () {
          openModal(globalIndex);
        });

        expandBtn.addEventListener("click", function () {
          openModal(globalIndex);
        });

        grid.appendChild(card);
      });

      if (loadMoreWrap && remainingCountEl) {
        if (currentFilter === "all" && !showAll && filtered.length > INITIAL_LIMIT) {
          loadMoreWrap.hidden = false;
          remainingCountEl.textContent = String(filtered.length - INITIAL_LIMIT);
        } else {
          loadMoreWrap.hidden = true;
        }
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        currentFilter = btn.getAttribute("data-filter") || "all";
        renderGrid();
        if (window.KuwaitConcreteTracker) {
          window.KuwaitConcreteTracker.trackInteraction("video_filter", { filter: currentFilter });
        }
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        showAll = true;
        renderGrid();
        if (window.KuwaitConcreteTracker) {
          window.KuwaitConcreteTracker.trackInteraction("video_show_all", { total: PROJECT_VIDEOS.length });
        }
      });
    }

    // Modal Lightbox Logic
    const modal = document.getElementById("reelModal");
    const backdrop = document.getElementById("reelModalBackdrop");
    const closeBtn = document.getElementById("modalCloseBtn");
    const modalVideo = document.getElementById("modalVideo");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalVideoTitle");
    const modalDesc = document.getElementById("modalVideoDesc");
    const modalPrevBtn = document.getElementById("modalPrevBtn");
    const modalNextBtn = document.getElementById("modalNextBtn");
    const modalWaBtn = document.getElementById("modalWhatsappBtn");

    let activeModalIndex = 0;

    function loadModalVideo(index) {
      activeModalIndex = (index + PROJECT_VIDEOS.length) % PROJECT_VIDEOS.length;
      const item = PROJECT_VIDEOS[activeModalIndex];
      if (!item || !modalVideo) return;

      modalCategory.textContent = item.categoryLabel;
      modalTitle.textContent = item.title;
      modalDesc.textContent = item.desc;

      modalVideo.src = encodeURI(item.file);
      enforceVideoSilence(modalVideo);
      modalVideo.play().catch(function () {});

      if (modalWaBtn) {
        const msg = "السلام عليكم، شاهدت فيديو (" + item.title + ") وأرغب في طلب تنفيذ خدمة مشابهة في الكويت.";
        modalWaBtn.href = "https://wa.me/" + PHONE_INTERNATIONAL + "?text=" + encodeURIComponent(msg);
      }

      if (window.KuwaitConcreteTracker) {
        window.KuwaitConcreteTracker.trackInteraction("video_reel_open", { video_title: item.title });
      }
    }

    function openModal(index) {
      if (!modal) return;
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      loadModalVideo(index);
    }

    function closeModal() {
      if (!modal || !modalVideo) return;
      modalVideo.pause();
      modalVideo.removeAttribute("src");
      modalVideo.load();
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);
    if (modalPrevBtn) {
      modalPrevBtn.addEventListener("click", function () {
        loadModalVideo(activeModalIndex - 1);
      });
    }
    if (modalNextBtn) {
      modalNextBtn.addEventListener("click", function () {
        loadModalVideo(activeModalIndex + 1);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") loadModalVideo(activeModalIndex + 1);
      if (e.key === "ArrowRight") loadModalVideo(activeModalIndex - 1);
    });

    renderGrid();
  }

  /**
   * Interactive Project Scope Planner (Strictly NO prices / NO schedules)
   */
  function initScopePlanner() {
    const serviceGroup = document.getElementById("plannerServiceGroup");
    const propertyGroup = document.getElementById("plannerPropertyGroup");
    const govSelect = document.getElementById("plannerGovernorate");
    const notesEl = document.getElementById("plannerNotes");

    const headlineEl = document.getElementById("resultHeadline");
    const descEl = document.getElementById("resultDescription");
    const equipEl = document.getElementById("resultEquipment");
    const areaEl = document.getElementById("resultArea");
    const waBtn = document.getElementById("plannerWhatsappBtn");

    if (!serviceGroup || !propertyGroup || !govSelect) return;

    const state = {
      service: "قص خرسانة ليزر",
      property: "فيلا سكنية",
      governorate: govSelect.value,
      notes: ""
    };

    function updateRecommendation() {
      const rec = SERVICE_RECOMMENDATIONS[state.service] || SERVICE_RECOMMENDATIONS["قص خرسانة ليزر"];

      if (headlineEl) {
        headlineEl.textContent = "خطة عمل: " + state.service + " لـ " + state.property;
      }
      if (descEl) {
        descEl.textContent = rec.summary;
      }
      if (equipEl) {
        equipEl.textContent = rec.equipment;
      }
      if (areaEl) {
        areaEl.textContent = state.governorate + " - دولة الكويت";
      }

      if (waBtn) {
        let message =
          "السلام عليكم، أرغب في طلب معاينة واستشارة فنية من مقاول قص الخرسانة والترميم:\n" +
          "• نوع العمل: " + state.service + "\n" +
          "• نوع العقار: " + state.property + "\n" +
          "• المحافظة: " + state.governorate;
        if (state.notes.trim()) {
          message += "\n• تفاصيل إضافية: " + state.notes.trim();
        }
        waBtn.href = "https://wa.me/" + PHONE_INTERNATIONAL + "?text=" + encodeURIComponent(message);
      }
    }

    function bindChips(groupEl, key) {
      const chips = groupEl.querySelectorAll(".choice-chip");
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          chips.forEach(function (c) {
            c.classList.remove("active");
          });
          chip.classList.add("active");
          state[key] = chip.getAttribute("data-value");
          updateRecommendation();
        });
      });
    }

    bindChips(serviceGroup, "service");
    bindChips(propertyGroup, "property");

    govSelect.addEventListener("change", function () {
      state.governorate = govSelect.value;
      updateRecommendation();
    });

    if (notesEl) {
      notesEl.addEventListener("input", function () {
        state.notes = notesEl.value;
        updateRecommendation();
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", function () {
        if (window.KuwaitConcreteTracker) {
          window.KuwaitConcreteTracker.trackPlannerLead(
            state.service,
            state.property,
            state.governorate
          );
        }
      });
    }

    // Service cards pre-selection buttons
    document.querySelectorAll(".js-pick-service").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-service");
        const matchingChip = serviceGroup.querySelector('[data-value="' + chosen + '"]');
        if (matchingChip) {
          matchingChip.click();
        }
        const plannerSection = document.getElementById("planner");
        if (plannerSection) {
          plannerSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    updateRecommendation();
  }

  /**
   * Kuwait Governorates Interactive Coverage Panel
   */
  function initGovernorateTabs() {
    const tabs = document.querySelectorAll(".gov-tab");
    const panel = document.getElementById("govPanel");
    if (!tabs.length || !panel) return;

    function renderGovernorate(key) {
      const data = KUWAIT_GOVERNORATES[key] || KUWAIT_GOVERNORATES.capital;
      const areasHtml = data.areas
        .map(function (area) {
          return '<span class="area-pill">' + area + "</span>";
        })
        .join("");

      panel.innerHTML =
        '<div class="gov-panel-header">' +
        "  <h3>" + data.title + "</h3>" +
        '  <a href="tel:+96555361270" class="btn btn-primary btn-sm js-track-phone" data-location="gov-' + key + '">' +
        '    اتصل الآن: <span dir="ltr">55361270</span>' +
        "  </a>" +
        "</div>" +
        '<p style="margin:0;color:#475569;">' + data.summary + "</p>" +
        '<div class="gov-areas-list">' + areasHtml + "</div>";
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        const key = tab.getAttribute("data-gov") || "capital";
        renderGovernorate(key);

        if (window.KuwaitConcreteTracker) {
          window.KuwaitConcreteTracker.trackInteraction("governorate_select", { governorate: key });
        }
      });
    });

    renderGovernorate("capital");
  }

  /**
   * FAQ Accordion
   */
  function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach(function (item) {
      const btn = item.querySelector(".faq-question");
      if (!btn) return;
      btn.addEventListener("click", function () {
        const isActive = item.classList.contains("active");
        items.forEach(function (other) {
          other.classList.remove("active");
          const otherBtn = other.querySelector(".faq-question");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (!isActive) {
          item.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    document.querySelectorAll(".js-muted-video").forEach(enforceVideoSilence);

    initNavigationAndScroll();
    initHeroReel();
    initComparisonSlider();
    initVideoGallery();
    initScopePlanner();
    initGovernorateTabs();
    initFaqAccordion();
  });
})();
