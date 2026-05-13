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

  function initHowItWorksChatPin() {
    var section = document.getElementById("how-it-works");
    var hero = document.querySelector(".hero");
    var tab = section && section.querySelector(".how-it-works__chat-tab");
    if (!section || !tab || !hero) {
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
     * Show the fixed tab only after the hero has fully left the viewport
     * (so it never overlaps the hero CTA) and while #how-it-works still
     * intersects the viewport. IntersectionObserver alone is wrong on tall
     * windows where the next section peeks in while the hero is still visible.
     */
    function evaluate() {
      if (isDesktopNav()) {
        setPinned(false);
        return;
      }
      var hRect = hero.getBoundingClientRect();
      var sRect = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var heroFullyGone = hRect.bottom <= 1;
      var sectionInView = sRect.top < vh && sRect.bottom > 0;
      setPinned(heroFullyGone && sectionInView);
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
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
