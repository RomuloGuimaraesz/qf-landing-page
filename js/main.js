(function () {
  var DESKTOP_NAV_MQ = "(min-width: 64rem)";

  function isDesktopNav() {
    return window.matchMedia && window.matchMedia(DESKTOP_NAV_MQ).matches;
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
    } else if (toggle.getAttribute("aria-expanded") !== "true") {
      panel.setAttribute("hidden", "");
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
          syncNavForViewport();
        });
      }
    );
  }

  function init() {
    initLocaleUi();
    initNavDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
