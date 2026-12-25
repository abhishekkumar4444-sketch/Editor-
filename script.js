/* ==========================================================================
   Edvora Portfolio — Pure Vanilla JavaScript
   GitHub Pages Compatible · Zero Dependencies · Zero Build Step

   HOW TO CUSTOMIZE:
   1. Update SOCIAL_LINKS below with your Instagram, YouTube, GitHub & Email.
   2. Edit, add, or remove items inside PROJECTS_DATA with your real projects.
   3. Replace thumbnail files inside ./assets/projects/ with your own artwork.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Editable Contact & Social Links Configuration
     ------------------------------------------------------------------------ */
  const SOCIAL_LINKS = {
    instagram: "https://instagram.com/yourhandle",
    youtube: "https://youtube.com/@yourchannel",
    github: "https://github.com/yourusername",
    email: "hello@edvora.studio",
  };

  /* ------------------------------------------------------------------------
     2. Editable Portfolio Projects Configuration
     Categories: "video-editing" | "web-development" | "app-development" | "content-creation"
     ------------------------------------------------------------------------ */
  const PROJECTS_DATA = [
    {
      id: "midnight-drive-reel",
      category: "video-editing",
      categoryLabel: "Video Editing",
      year: "2026",
      title: "Midnight Drive — Automotive Spec Edit",
      shortDescription:
        "High-contrast night tunnel edit combining speed ramps, layered sound design, and custom teal-violet color grading.",
      fullDescription:
        "A fast-paced automotive spec edit designed for high retention across YouTube and Instagram Reels. Cut on the beat with custom riser SFX, optical flow speed ramps, and a tailored DaVinci Resolve film emulation node tree.",
      thumbnail: "./assets/projects/video-night-drive.jpg",
      thumbnailAlt: "Black sports coupe moving through a rain-lit night tunnel with violet and electric blue reflections",
      role: "Lead Editor & Colorist",
      tools: "DaVinci Resolve · Premiere Pro",
      deliverable: "90s 4K Master & Vertical Cut",
      liveUrl: "https://youtube.com/@yourchannel",
      liveLabel: "Watch Video",
      sourceUrl: "https://instagram.com/yourhandle",
      sourceLabel: "Reel Preview",
    },
    {
      id: "kinetic-brand-film",
      category: "video-editing",
      categoryLabel: "Video Editing",
      year: "2025",
      title: "Kinetic Launch — Brand Promo Film",
      shortDescription:
        "Rhythmic product launch montage blending clean kinetic typography, seamless match cuts, and energetic audio cues.",
      fullDescription:
        "Built as a flagship launch video template for digital brands and tech creators. Combines clean title animations, waveform-synced transitions, and balanced studio dialogue mastering for cross-platform release.",
      thumbnail: "./assets/projects/video-brand-film.svg",
      thumbnailAlt: "Dark cinema timeline viewer displaying purple and blue video clips and audio waveforms",
      role: "Motion Designer & Editor",
      tools: "After Effects · Premiere Pro",
      deliverable: "60s Launch Cut & Teasers",
      liveUrl: "https://youtube.com/@yourchannel",
      liveLabel: "Watch Cut",
      sourceUrl: "https://instagram.com/yourhandle",
      sourceLabel: "Behind the Scenes",
    },
    {
      id: "studio-metrics-dashboard",
      category: "web-development",
      categoryLabel: "Web Development",
      year: "2026",
      title: "Creator Pulse — Analytics Web Platform",
      shortDescription:
        "Responsive dark-mode web interface for tracking audience growth, campaign pacing, and content publishing schedules.",
      fullDescription:
        "Designed and developed as a lightweight, fast-loading analytics frontend with clear typographic hierarchy, crisp data cards, and accessible keyboard navigation across desktop and tablet screens.",
      thumbnail: "./assets/projects/web-analytics-suite.jpg",
      thumbnailAlt: "Sleek ultrawide monitor showing a dark-mode analytics interface with blue and purple charts",
      role: "UI Designer & Frontend Developer",
      tools: "HTML5 · CSS3 · Vanilla JS",
      deliverable: "Responsive Web Application",
      liveUrl: "https://github.com/yourusername",
      liveLabel: "Live Demo",
      sourceUrl: "https://github.com/yourusername",
      sourceLabel: "GitHub Repo",
    },
    {
      id: "monolith-editorial-site",
      category: "web-development",
      categoryLabel: "Web Development",
      year: "2025",
      title: "Studio Grid — Editorial Landing System",
      shortDescription:
        "Minimalist static portfolio architecture engineered for instant loading, clean bento layouts, and zero build overhead.",
      fullDescription:
        "A modular static landing page system tailored for creators and independent studios deploying directly on GitHub Pages. Features fluid CSS grid sections, glassmorphic cards, and smooth scroll-synced navigation.",
      thumbnail: "./assets/projects/web-portfolio-system.svg",
      thumbnailAlt: "Browser window displaying a dark minimalist web layout with violet and blue hero accents",
      role: "Web Developer",
      tools: "Semantic HTML · Modern CSS · JS",
      deliverable: "GitHub Pages Ready Template",
      liveUrl: "https://github.com/yourusername",
      liveLabel: "Live Preview",
      sourceUrl: "https://github.com/yourusername",
      sourceLabel: "View Source",
    },
    {
      id: "rhythm-habit-app",
      category: "app-development",
      categoryLabel: "App Development",
      year: "2026",
      title: "Cadence — Daily Focus & Habit App",
      shortDescription:
        "Clean mobile app concept for tracking daily creative streaks, focus sessions, and weekly output progress.",
      fullDescription:
        "Crafted for creators balancing editing deadlines and coding sprints. Includes circular goal rings, concise weekly trend bars, and tactile bottom-bar navigation tuned for effortless one-handed mobile use.",
      thumbnail: "./assets/projects/app-habit-tracker.svg",
      thumbnailAlt: "Two dark-mode smartphones displaying circular progress rings and weekly habit streak bars",
      role: "Product Designer & App Developer",
      tools: "Cross-Platform Mobile · UI Prototyping",
      deliverable: "iOS & Android Prototype",
      liveUrl: "https://github.com/yourusername",
      liveLabel: "Explore Build",
      sourceUrl: "https://github.com/yourusername",
      sourceLabel: "Repository",
    },
    {
      id: "shotlist-companion-app",
      category: "app-development",
      categoryLabel: "App Development",
      year: "2025",
      title: "FrameFlow — Shot List & Script Companion",
      shortDescription:
        "Offline-friendly workspace app for organizing scripts, visual storyboards, and filming checklists on set.",
      fullDescription:
        "A practical tablet and mobile utility designed to simplify video production days. Keeps scene cards, lighting notes, and approval checkboxes organized inside a distraction-free dark interface.",
      thumbnail: "./assets/projects/app-creator-notes.svg",
      thumbnailAlt: "Dark tablet interface featuring storyboard frame cards and script checklist rows",
      role: "App Developer & UX Designer",
      tools: "Mobile UI · Local Storage Architecture",
      deliverable: "Cross-Platform Utility App",
      liveUrl: "https://github.com/yourusername",
      liveLabel: "View Concept",
      sourceUrl: "https://github.com/yourusername",
      sourceLabel: "Source Code",
    },
    {
      id: "studio-breakdown-series",
      category: "content-creation",
      categoryLabel: "Content Creation",
      year: "2026",
      title: "Behind the Frame — YouTube Studio Series",
      shortDescription:
        "Educational video series unpacking camera framing, studio lighting setups, and creative editing workflows.",
      fullDescription:
        "A recurring long-form content series built around clear storytelling and practical demonstrations. Each episode walks viewers from lighting setup to final graded export and custom web showcase.",
      thumbnail: "./assets/projects/content-studio-series.jpg",
      thumbnailAlt: "Cinema camera on a tripod beside a broadcast microphone under violet and electric blue studio lights",
      role: "Creator, Host & Director",
      tools: "Cinema Camera · Studio Lighting · Grading",
      deliverable: "8-Episode YouTube Series",
      liveUrl: "https://youtube.com/@yourchannel",
      liveLabel: "Watch Series",
      sourceUrl: "https://instagram.com/yourhandle",
      sourceLabel: "Channel Clips",
    },
    {
      id: "short-form-sprint-pack",
      category: "content-creation",
      categoryLabel: "Content Creation",
      year: "2025",
      title: "30-Day Vertical Reels Campaign",
      shortDescription:
        "Cohesive short-form content calendar featuring punchy hooks, visual continuity, and consistent pacing across platforms.",
      fullDescription:
        "Developed a repeatable vertical storytelling format for Instagram Reels and YouTube Shorts. Structured around sharp 3-second opening hooks, clear caption typography, and distinctive purple-blue brand framing.",
      thumbnail: "./assets/projects/content-shorts-campaign.svg",
      thumbnailAlt: "Three angled vertical 9:16 video frames styled in deep purple and electric blue gradients",
      role: "Content Strategist & Creator",
      tools: "Short-Form Strategy · Reels · Shorts",
      deliverable: "30 Vertical Videos & Cover Kit",
      liveUrl: "https://instagram.com/yourhandle",
      liveLabel: "View Reels",
      sourceUrl: "https://youtube.com/@yourchannel",
      sourceLabel: "YouTube Shorts",
    },
  ];

  /* ------------------------------------------------------------------------
     3. DOM References
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const heroFrame = document.getElementById("heroFrame");
  const currentYearEl = document.getElementById("currentYear");

  // Modal elements
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalMetaTop = document.getElementById("modalMetaTop");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalRole = document.getElementById("modalRole");
  const modalTools = document.getElementById("modalTools");
  const modalDeliverable = document.getElementById("modalDeliverable");
  const modalPrimaryLink = document.getElementById("modalPrimaryLink");
  const modalSecondaryLink = document.getElementById("modalSecondaryLink");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");

  // Contact elements
  const emailAddressText = document.getElementById("emailAddressText");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const contactForm = document.getElementById("contactForm");
  const copyBriefBtn = document.getElementById("copyBriefBtn");
  const formFeedback = document.getElementById("formFeedback");
  const toastEl = document.getElementById("toast");

  let activeFilter = "all";
  let visibleProjects = [...PROJECTS_DATA];
  let activeProjectIndex = 0;
  let lastFocusedElement = null;
  let toastTimer = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     4. Helper Functions
     ------------------------------------------------------------------------ */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(temp);
      }
    });
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value);
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     5. Sync Editable Social Links & Current Year
     ------------------------------------------------------------------------ */
  function initConfigBindings() {
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }

    const socialMap = [
      { selector: '[data-social="instagram"]', href: SOCIAL_LINKS.instagram },
      { selector: '[data-social="youtube"]', href: SOCIAL_LINKS.youtube },
      { selector: '[data-social="github"]', href: SOCIAL_LINKS.github },
      { selector: '[data-social="email"]', href: "mailto:" + SOCIAL_LINKS.email },
    ];

    socialMap.forEach(function (entry) {
      const el = document.querySelector(entry.selector);
      if (el && entry.href) {
        el.setAttribute("href", entry.href);
      }
    });

    if (emailAddressText) {
      emailAddressText.textContent = SOCIAL_LINKS.email;
    }
  }

  /* ------------------------------------------------------------------------
     6. Header Scroll State & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndMenu() {
    function handleScroll() {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    if (menuToggle && mobileDrawer) {
      function setMenuOpen(isOpen) {
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
          "aria-label",
          isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        mobileDrawer.hidden = !isOpen;
      }

      menuToggle.addEventListener("click", function () {
        const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!currentlyOpen);
      });

      mobileDrawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenuOpen(false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !mobileDrawer.hidden) {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > 768 && !mobileDrawer.hidden) {
          setMenuOpen(false);
        }
      });
    }

    // Active section highlight in header nav
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
      const navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      sections.forEach(function (section) {
        navObserver.observe(section);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Render & Filter Portfolio Projects
     ------------------------------------------------------------------------ */
  function renderProjects(filterKey) {
    if (!projectsGrid) return;

    activeFilter = filterKey;
    visibleProjects =
      filterKey === "all"
        ? PROJECTS_DATA.slice()
        : PROJECTS_DATA.filter(function (item) {
            return item.category === filterKey;
          });

    projectsGrid.innerHTML = visibleProjects
      .map(function (project, idx) {
        return (
          '<article class="project-card glass-panel" data-index="' +
          idx +
          '">' +
          '<div class="project-thumb img-fallback" data-preview-index="' +
          idx +
          '" role="button" tabindex="0" aria-label="Preview ' +
          escapeHtml(project.title) +
          '">' +
          '<img src="' +
          escapeHtml(project.thumbnail) +
          '" alt="' +
          escapeHtml(project.thumbnailAlt) +
          '" loading="lazy" decoding="async" />' +
          '<div class="project-thumb-overlay" aria-hidden="true"></div>' +
          "</div>" +
          '<div class="project-body">' +
          '<p class="project-meta">' +
          "<span>" +
          escapeHtml(project.categoryLabel) +
          "</span>" +
          '<span class="dot" aria-hidden="true">·</span>' +
          '<span class="year">' +
          escapeHtml(project.year) +
          "</span>" +
          "</p>" +
          '<h3 class="project-title">' +
          escapeHtml(project.title) +
          "</h3>" +
          '<p class="project-desc">' +
          escapeHtml(project.shortDescription) +
          "</p>" +
          '<div class="project-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-preview-index="' +
          idx +
          '">Preview</button>' +
          '<a href="' +
          escapeHtml(project.liveUrl) +
          '" target="_blank" rel="noopener noreferrer" class="project-link-text">' +
          escapeHtml(project.liveLabel) +
          ' <span aria-hidden="true">↗</span>' +
          "</a>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    // Graceful fallback if any thumbnail path fails to load
    projectsGrid.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.style.opacity = "0";
      });
    });

    // Attach preview click & keyboard handlers
    projectsGrid.querySelectorAll("[data-preview-index]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const index = Number(trigger.getAttribute("data-preview-index"));
        openModal(index, trigger);
      });

      if (trigger.getAttribute("role") === "button") {
        trigger.addEventListener("keydown", function (event) {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            const index = Number(trigger.getAttribute("data-preview-index"));
            openModal(index, trigger);
          }
        });
      }
    });
  }

  function initFilters() {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filterKey = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (item) {
          const isSelected = item === btn;
          item.classList.toggle("is-active", isSelected);
          item.setAttribute("aria-selected", String(isSelected));
        });
        renderProjects(filterKey);
      });
    });

    renderProjects(activeFilter);
  }

  /* ------------------------------------------------------------------------
     8. Interactive Project Preview Modal
     ------------------------------------------------------------------------ */
  function populateModal(index) {
    const project = visibleProjects[index];
    if (!project) return;

    activeProjectIndex = index;
    if (modalMetaTop) {
      modalMetaTop.textContent = project.categoryLabel + " · " + project.year;
    }
    if (modalImage) {
      modalImage.style.opacity = "1";
      modalImage.src = project.thumbnail;
      modalImage.alt = project.thumbnailAlt;
      modalImage.onerror = function () {
        modalImage.style.opacity = "0";
      };
    }
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDescription) modalDescription.textContent = project.fullDescription;
    if (modalRole) modalRole.textContent = project.role;
    if (modalTools) modalTools.textContent = project.tools;
    if (modalDeliverable) modalDeliverable.textContent = project.deliverable;

    if (modalPrimaryLink) {
      modalPrimaryLink.href = project.liveUrl;
      modalPrimaryLink.textContent = project.liveLabel + " ↗";
    }
    if (modalSecondaryLink) {
      modalSecondaryLink.href = project.sourceUrl;
      modalSecondaryLink.textContent = project.sourceLabel;
    }
  }

  function openModal(index, triggerEl) {
    if (!modal || !visibleProjects[index]) return;
    lastFocusedElement = triggerEl || document.activeElement;
    populateModal(index);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepModal(delta) {
    if (!visibleProjects.length) return;
    const nextIndex =
      (activeProjectIndex + delta + visibleProjects.length) % visibleProjects.length;
    populateModal(nextIndex);
  }

  function initModal() {
    if (!modal) return;

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalPrev) {
      modalPrev.addEventListener("click", function () {
        stepModal(-1);
      });
    }
    if (modalNext) {
      modalNext.addEventListener("click", function () {
        stepModal(1);
      });
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (modal.hidden) return;
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") stepModal(-1);
      if (event.key === "ArrowRight") stepModal(1);
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form & Clipboard Actions (Pure Client-Side)
     ------------------------------------------------------------------------ */
  function buildMessagePayload() {
    const name = (document.getElementById("senderName") || {}).value || "";
    const email = (document.getElementById("senderEmail") || {}).value || "";
    const type = (document.getElementById("projectType") || {}).value || "Project Inquiry";
    const message = (document.getElementById("projectMessage") || {}).value || "";

    return {
      name: name.trim(),
      email: email.trim(),
      type: type.trim(),
      message: message.trim(),
    };
  }

  function initContact() {
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", function () {
        copyText(SOCIAL_LINKS.email)
          .then(function () {
            showToast("Email copied to clipboard");
          })
          .catch(function () {
            showToast("Email: " + SOCIAL_LINKS.email);
          });
      });
    }

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener("click", function () {
        const data = buildMessagePayload();
        const text =
          "Name: " +
          (data.name || "[Your Name]") +
          "\nEmail: " +
          (data.email || "[Your Email]") +
          "\nProject Focus: " +
          data.type +
          "\n\n" +
          (data.message || "[Project details]");

        copyText(text)
          .then(function () {
            showToast("Inquiry message copied");
            if (formFeedback) {
              formFeedback.textContent = "Message copied. Paste it into your email or DM.";
            }
          })
          .catch(function () {
            showToast("Could not access clipboard");
          });
      });
    }

    if (contactForm) {
      contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = buildMessagePayload();

        if (!data.name || !data.email || !data.message) {
          if (formFeedback) {
            formFeedback.textContent = "Please complete your name, email, and project details.";
          }
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(data.email)) {
          if (formFeedback) {
            formFeedback.textContent = "Please enter a valid email address.";
          }
          return;
        }

        const subject = encodeURIComponent("Edvora Inquiry — " + data.type + " from " + data.name);
        const body = encodeURIComponent(
          "Hi Edvora,\n\n" +
            data.message +
            "\n\nProject Focus: " +
            data.type +
            "\nFrom: " +
            data.name +
            " (" +
            data.email +
            ")"
        );

        const mailtoUrl = "mailto:" + SOCIAL_LINKS.email + "?subject=" + subject + "&body=" + body;
        window.location.href = mailtoUrl;

        if (formFeedback) {
          formFeedback.textContent =
            "Opening your email app with a drafted message for " + SOCIAL_LINKS.email + ".";
        }
        showToast("Email draft ready");
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Subtle Pointer Spotlight & Scroll Reveals
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Cursor-tracked radial spotlight on skill cards (desktop pointer devices)
    if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll("[data-spotlight]").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          const rect = card.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--spot-x", x.toFixed(1) + "%");
          card.style.setProperty("--spot-y", y.toFixed(1) + "%");
        });
      });

      // Gentle 3D tilt on hero media frame
      if (heroFrame) {
        heroFrame.addEventListener("pointermove", function (event) {
          const rect = heroFrame.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          heroFrame.style.transform =
            "perspective(1000px) rotateY(" +
            (px * 4.5).toFixed(2) +
            "deg) rotateX(" +
            (-py * 3.5).toFixed(2) +
            "deg)";
        });

        heroFrame.addEventListener("pointerleave", function () {
          heroFrame.style.transform = "";
        });
      }
    }

    // Gentle scroll reveal with immediate-visibility safety
    const revealItems = Array.from(document.querySelectorAll(".reveal"));
    if (!prefersReducedMotion && "IntersectionObserver" in window && revealItems.length) {
      document.documentElement.classList.add("js-motion");

      revealItems.forEach(function (item) {
        const rect = item.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.96) {
          item.classList.add("is-pending");
        } else {
          item.classList.add("is-visible");
        }
      });

      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.remove("is-pending");
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      revealItems.forEach(function (item) {
        if (item.classList.contains("is-pending")) {
          revealObserver.observe(item);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     11. Initialize Application
     ------------------------------------------------------------------------ */
  function init() {
    initConfigBindings();
    initHeaderAndMenu();
    initFilters();
    initModal();
    initContact();
    initInteractions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
