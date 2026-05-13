(function () {
  var I18N_EVENT = "qf:i18n-applied";

  class QfCtaButton extends HTMLElement {
    static get observedAttributes() {
      return ["label", "i18n-key", "scroll-target", "type"];
    }

    constructor() {
      super();
      this._rendered = false;
      this._onI18nApplied = this._onI18nApplied.bind(this);
      this._onInnerClick = this._onInnerClick.bind(this);
    }

    connectedCallback() {
      document.addEventListener(I18N_EVENT, this._onI18nApplied);
      this._ensureDom();
    }

    disconnectedCallback() {
      document.removeEventListener(I18N_EVENT, this._onI18nApplied);
      var btn = this._button();
      if (btn) {
        btn.removeEventListener("click", this._onInnerClick);
      }
    }

    attributeChangedCallback(name) {
      if (!this._rendered) {
        return;
      }
      if (name === "type") {
        var b = this._button();
        if (b) {
          b.type = this.getAttribute("type") || "button";
        }
        return;
      }
      if (name === "label" || name === "i18n-key") {
        this._syncLabel();
      }
    }

    get label() {
      return this.getAttribute("label") || "";
    }

    set label(value) {
      if (value == null || value === "") {
        this.removeAttribute("label");
      } else {
        this.setAttribute("label", String(value));
      }
    }

    get i18nKey() {
      return this.getAttribute("i18n-key");
    }

    set i18nKey(value) {
      if (value == null || value === "") {
        this.removeAttribute("i18n-key");
      } else {
        this.setAttribute("i18n-key", String(value));
      }
    }

    _button() {
      return this.querySelector("button.button--hero-cta");
    }

    _labelEl() {
      var btn = this._button();
      return btn ? btn.querySelector(".button--hero-cta__label") : null;
    }

    _ensureDom() {
      if (this._rendered) {
        this._syncLabel();
        return;
      }
      this._rendered = true;

      var btn = document.createElement("button");
      btn.type = this.getAttribute("type") || "button";
      btn.className = "button button--hero-cta";

      var labelSpan = document.createElement("span");
      labelSpan.className = "button--hero-cta__label";

      var iconWrap = document.createElement("span");
      iconWrap.className = "button--hero-cta__icon";
      iconWrap.setAttribute("aria-hidden", "true");

      var img = document.createElement("img");
      img.src = "assets/icons/right-chevron-icon.svg";
      img.width = 24;
      img.height = 24;
      img.alt = "";
      img.decoding = "async";

      iconWrap.appendChild(img);
      btn.appendChild(labelSpan);
      btn.appendChild(iconWrap);

      this.appendChild(btn);
      btn.addEventListener("click", this._onInnerClick);

      this._syncLabel();
    }

    _syncLabel() {
      var span = this._labelEl();
      if (!span) {
        return;
      }
      var key = this.getAttribute("i18n-key");
      if (key && window.i18n && typeof window.i18n.t === "function") {
        span.textContent = window.i18n.t(key);
        return;
      }
      var fallback = this.getAttribute("label");
      span.textContent = fallback != null ? fallback : "";
    }

    _onI18nApplied() {
      if (this.getAttribute("i18n-key")) {
        this._syncLabel();
      }
    }

    _onInnerClick(e) {
      var id = this.getAttribute("scroll-target");
      if (!id) {
        return;
      }
      e.preventDefault();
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
      } catch (err) {
        /* ignore */
      }
    }
  }

  customElements.define("qf-cta-button", QfCtaButton);
})();
