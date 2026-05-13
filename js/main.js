(function () {
  function refreshNavToggleAriaLabel(toggle, open) {
    if (!toggle || !window.i18n) {
      return;
    }
    var key = open ? "navMenuCloseAriaLabel" : "navMenuToggleAriaLabel";
    toggle.setAttribute("aria-label", window.i18n.t(key));
  }

  function setNavOpen(open) {
    var toggle = document.getElementById("nav-toggle");
    var panel = document.getElementById("site-nav-panel");
    if (!toggle || !panel) {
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

    refreshNavToggleAriaLabel(toggle, false);

    toggle.addEventListener("click", function () {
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
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        toggle.focus();
      }
    });

    Array.prototype.forEach.call(panel.querySelectorAll("a[href]"), function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  function initLocaleUi() {
    if (!window.i18n) {
      return;
    }

    window.i18n.applyDocumentStrings();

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
          if (!code || !window.i18n.setLocale(code)) {
            return;
          }
          try {
            var url = new URL(window.location.href);
            url.searchParams.set("lang", code);
            window.history.replaceState({}, "", url.toString());
          } catch (e) {
            /* ignore */
          }
          window.i18n.applyDocumentStrings();
          if (toggle) {
            refreshNavToggleAriaLabel(
              toggle,
              toggle.getAttribute("aria-expanded") === "true"
            );
          }
        });
      }
    );
  }

  function initHeroCtaScroll() {
    var btn = document.getElementById("hero-cta-contact");
    if (!btn) {
      return;
    }
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-scroll-target");
      if (!id) {
        return;
      }
      var el = document.getElementById(id);
      if (!el) {
        return;
      }
      var reduceMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      try {
        window.history.replaceState(null, "", "#" + id);
      } catch (e) {
        /* ignore */
      }
    });
  }

  function init() {
    initLocaleUi();
    initNavDrawer();
    initHeroCtaScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
