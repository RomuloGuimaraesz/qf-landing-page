(function () {
  function initLocaleUi() {
    if (!window.i18n) {
      return;
    }

    window.i18n.applyDocumentStrings();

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
        });
      }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLocaleUi);
  } else {
    initLocaleUi();
  }
})();
