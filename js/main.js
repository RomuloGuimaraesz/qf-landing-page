(function () {
  var DESKTOP_NAV_MQ = "(min-width: 64rem)";

  var LOCALE_FLAG_SRC = {
    "pt-BR": "assets/icons/brazil-flag-icon.svg",
    en: "assets/icons/united-states-flag-icon.svg",
    es: "assets/icons/spain-flag-icon.svg",
  };

  function isDesktopNav() {
    return window.matchMedia && window.matchMedia(DESKTOP_NAV_MQ).matches;
  }

  function getLangMenuToggle() {
    return document.getElementById("lang-menu-toggle");
  }

  function getLangMenuDropdown() {
    return document.getElementById("lang-menu-dropdown");
  }

  function closeLangMenu() {
    var btn = getLangMenuToggle();
    var menu = getLangMenuDropdown();
    if (!btn || !menu) {
      return;
    }
    menu.setAttribute("hidden", "");
    btn.setAttribute("aria-expanded", "false");
  }

  function openLangMenu() {
    var btn = getLangMenuToggle();
    var menu = getLangMenuDropdown();
    if (!btn || !menu) {
      return;
    }
    menu.removeAttribute("hidden");
    btn.setAttribute("aria-expanded", "true");
  }

  function updateLangTriggerFlag() {
    var img = document.getElementById("lang-menu-trigger-flag");
    if (!img || !window.i18n) {
      return;
    }
    var loc = window.i18n.getLocale();
    img.setAttribute("src", LOCALE_FLAG_SRC[loc] || LOCALE_FLAG_SRC["pt-BR"]);
  }

  function syncLangMenuAriaCurrent() {
    var menu = getLangMenuDropdown();
    if (!menu || !window.i18n) {
      return;
    }
    var loc = window.i18n.getLocale();
    Array.prototype.forEach.call(
      menu.querySelectorAll(".site-header__lang-option"),
      function (opt) {
        var code = opt.getAttribute("data-set-locale");
        opt.setAttribute("aria-current", code === loc ? "true" : "false");
      }
    );
  }

  function refreshNavToggleAriaLabel(toggle, open) {
    if (!toggle || !window.i18n) {
      return;
    }
    var key = open ? "navMenuCloseAriaLabel" : "navMenuToggleAriaLabel";
    toggle.setAttribute("aria-label", window.i18n.t(key));
  }

  function syncNavForViewport() {
    var toggle = document.getElementById("nav-toggle");
    var panel = document.getElementById("site-nav-panel");
    if (!toggle || !panel) {
      return;
    }
    if (isDesktopNav()) {
      panel.removeAttribute("hidden");
      document.body.classList.remove("site-nav-open");
      toggle.setAttribute("aria-expanded", "false");
    } else {
      closeLangMenu();
      if (toggle.getAttribute("aria-expanded") !== "true") {
        panel.setAttribute("hidden", "");
      }
    }
    refreshNavToggleAriaLabel(
      toggle,
      toggle.getAttribute("aria-expanded") === "true"
    );
  }

  function setNavOpen(open) {
    var toggle = document.getElementById("nav-toggle");
    var panel = document.getElementById("site-nav-panel");
    if (!toggle || !panel) {
      return;
    }

    if (isDesktopNav()) {
      panel.removeAttribute("hidden");
      document.body.classList.remove("site-nav-open");
      toggle.setAttribute("aria-expanded", "false");
      refreshNavToggleAriaLabel(toggle, false);
      return;
    }

    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      panel.removeAttribute("hidden");
      document.body.classList.add("site-nav-open");
    } else {
      panel.setAttribute("hidden", "");
      document.body.classList.remove("site-nav-open");
    }
    refreshNavToggleAriaLabel(toggle, open);
  }

  function initNavDrawer() {
    var toggle = document.getElementById("nav-toggle");
    var panel = document.getElementById("site-nav-panel");
    if (!toggle || !panel) {
      return;
    }

    syncNavForViewport();

    toggle.addEventListener("click", function () {
      if (isDesktopNav()) {
        return;
      }
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        setNavOpen(false);
        toggle.focus();
        return;
      }
      setNavOpen(true);
      var first = panel.querySelector("a[href]");
      if (first) {
        first.focus();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (isDesktopNav()) {
        return;
      }
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        toggle.focus();
      }
    });

    Array.prototype.forEach.call(panel.querySelectorAll("a[href]"), function (link) {
      link.addEventListener("click", function () {
        if (isDesktopNav()) {
          return;
        }
        setNavOpen(false);
      });
    });

    window.addEventListener("resize", syncNavForViewport);
  }

  function applyLocaleFromUser(code) {
    if (!window.i18n || !code || !window.i18n.setLocale(code)) {
      return false;
    }
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState({}, "", url.toString());
    } catch (e) {
      /* ignore */
    }
    window.i18n.applyDocumentStrings();
    updateLangTriggerFlag();
    syncLangMenuAriaCurrent();
    var toggle = document.getElementById("nav-toggle");
    if (toggle) {
      refreshNavToggleAriaLabel(
        toggle,
        toggle.getAttribute("aria-expanded") === "true"
      );
    }
    syncNavForViewport();
    closeLangMenu();
    return true;
  }

  function initLocaleUi() {
    if (!window.i18n) {
      return;
    }

    window.i18n.applyDocumentStrings();
    updateLangTriggerFlag();
    syncLangMenuAriaCurrent();

    var toggle = document.getElementById("nav-toggle");
    if (toggle) {
      refreshNavToggleAriaLabel(
        toggle,
        toggle.getAttribute("aria-expanded") === "true"
      );
    }

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-set-locale]"),
      function (btn) {
        btn.addEventListener("click", function () {
          var code = btn.getAttribute("data-set-locale");
          applyLocaleFromUser(code);
        });
      }
    );
  }

  function initLangMenu() {
    var btn = getLangMenuToggle();
    var menu = getLangMenuDropdown();
    if (!btn || !menu) {
      return;
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open) {
        closeLangMenu();
      } else {
        openLangMenu();
      }
    });

    document.addEventListener("click", function () {
      closeLangMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") {
        return;
      }
      if (btn.getAttribute("aria-expanded") !== "true") {
        return;
      }
      closeLangMenu();
      btn.focus();
    });
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function updateTestimonialDotAriaLabels(dots) {
    if (!window.i18n) {
      return;
    }
    var total = dots.length;
    Array.prototype.forEach.call(dots, function (btn, i) {
      btn.setAttribute(
        "aria-label",
        window.i18n.t("testimonialsDotAria", {
          n: String(i + 1),
          total: String(total),
        })
      );
    });
  }

  function initTestimonialsCarousel() {
    var track = document.getElementById("testimonials-track");
    var dotsWrap = document.querySelector(".testimonials__dots");
    if (!track || !dotsWrap) {
      return;
    }

    var slides = track.querySelectorAll(".testimonials__slide");
    var dots = dotsWrap.querySelectorAll(".testimonials__dot");
    if (!slides.length || !dots.length || slides.length !== dots.length) {
      return;
    }

    function setActive(index) {
      var i = Math.max(0, Math.min(index, slides.length - 1));
      Array.prototype.forEach.call(slides, function (slide, j) {
        slide.setAttribute("aria-hidden", j === i ? "false" : "true");
      });
      Array.prototype.forEach.call(dots, function (btn, j) {
        var on = j === i;
        btn.setAttribute("aria-current", on ? "true" : "false");
        btn.classList.toggle("testimonials__dot--active", on);
      });
    }

    function clearSlideAriaHidden() {
      Array.prototype.forEach.call(slides, function (slide) {
        slide.removeAttribute("aria-hidden");
      });
    }

    function activeIndexFromScroll() {
      var trackRect = track.getBoundingClientRect();
      var mid = trackRect.left + trackRect.width * 0.5;
      var best = 0;
      var bestDist = Infinity;
      Array.prototype.forEach.call(slides, function (slide, j) {
        var r = slide.getBoundingClientRect();
        var c = r.left + r.width * 0.5;
        var dist = Math.abs(c - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = j;
        }
      });
      return best;
    }

    var scrollTicking = false;

    function onScroll() {
      if (isDesktopNav()) {
        return;
      }
      if (scrollTicking) {
        return;
      }
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        scrollTicking = false;
        setActive(activeIndexFromScroll());
      });
    }

    function scrollToIndex(i) {
      var slide = slides[i];
      if (!slide) {
        return;
      }
      slide.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        inline: "nearest",
        block: "nearest",
      });
      setActive(i);
    }

    function syncForViewport() {
      updateTestimonialDotAriaLabels(dots);
      if (isDesktopNav()) {
        clearSlideAriaHidden();
        Array.prototype.forEach.call(dots, function (btn) {
          btn.setAttribute("aria-current", "false");
          btn.classList.remove("testimonials__dot--active");
        });
        return;
      }
      setActive(activeIndexFromScroll());
    }

    Array.prototype.forEach.call(dots, function (btn) {
      btn.addEventListener("click", function () {
        if (isDesktopNav()) {
          return;
        }
        var idx = parseInt(btn.getAttribute("data-testimonials-goto"), 10);
        if (isNaN(idx)) {
          return;
        }
        scrollToIndex(idx);
      });
    });

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncForViewport);
    document.addEventListener("qf:i18n-applied", function () {
      updateTestimonialDotAriaLabels(dots);
    });
    syncForViewport();
  }

  function initHowItWorksChatPin() {
    var hero = document.querySelector(".hero");
    var tab = document.getElementById("how-it-works-chat-tab");
    if (!tab || !hero) {
      return;
    }

    var ticking = false;

    function setPinned(on) {
      if (on) {
        tab.classList.add("how-it-works__chat-tab--pinned");
        tab.removeAttribute("aria-hidden");
      } else {
        tab.classList.remove("how-it-works__chat-tab--pinned");
        tab.setAttribute("aria-hidden", "true");
      }
    }

    /**
     * Mobile: show the fixed tab only after the hero has fully left the
     * viewport (never overlaps the hero CTA). Once past the hero, keep it
     * visible for the rest of the page. Hide again if the user scrolls back
     * up into the hero.
     */
    function evaluate() {
      if (isDesktopNav()) {
        setPinned(false);
        return;
      }
      var hRect = hero.getBoundingClientRect();
      var heroFullyGone = hRect.bottom <= 1;
      setPinned(heroFullyGone);
    }

    function schedule() {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        evaluate();
      });
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("orientationchange", schedule);
    window.addEventListener("load", schedule);
    evaluate();
  }

  function init() {
    initLocaleUi();
    initNavDrawer();
    initLangMenu();
    initHowItWorksChatPin();
    initTestimonialsCarousel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
