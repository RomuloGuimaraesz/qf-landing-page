(function () {
  var STORAGE_KEY = "qf-locale";

  var DEFAULT_LOCALE = "pt-BR";

  var SUPPORTED_LOCALES = ["pt-BR", "en", "es"];

  var LOCALES = {
    "pt-BR": {
      metaTitle:
        "Quântica Funcional | Mapeamento Físico e Emocional impulsionado com IA",
      metaDescription:
        "Quântica Funcional — mapeamento físico e emocional impulsionado com IA.",
      skipLink: "Pular para o conteúdo",
      brandName: "Quântica Funcional",
      navAriaLabel: "Navegação principal",
      navHowItWorks: "Como Funciona",
      navTestimonials: "Depoimentos",
      navFaq: "FAQ",
      navLanguage: "Idioma",
      googleReviewsLinkText: "Ver avaliações Google ",
      googleReviewsAriaLabel: "Ver avaliações no Google (abre em nova aba)",
      googleReviewsSrOnly: "(abre em nova aba)",
      heroTitle:
        "Descubra o que a sua Saúde revela sobre o seu Comportamento",
      heroLede: "10 anos de experiência impulsionada com IA",
      ctaAssessment: "Fazer Avaliação",
      sectionHowItWorks: "Como Funciona",
      sectionTestimonials: "Depoimentos",
      sectionFaq: "FAQ",
      sectionLanguage: "Idioma",
      sectionContact: "Contato",
      contactIntro: "Envie uma mensagem para agendar sua avaliação.",
      contactEmail: "Enviar e-mail",
      footerCopyright:
        "© {{year}} Quântica Funcional. Todos os direitos reservados.",
    },
    en: {
      metaTitle:
        "Quântica Funcional | Physical and emotional mapping powered by AI",
      metaDescription:
        "Quântica Funcional — physical and emotional mapping powered by AI.",
      skipLink: "Skip to content",
      brandName: "Quântica Funcional",
      navAriaLabel: "Primary navigation",
      navHowItWorks: "How it works",
      navTestimonials: "Testimonials",
      navFaq: "FAQ",
      navLanguage: "Language",
      googleReviewsLinkText: "View Google reviews ",
      googleReviewsAriaLabel: "View reviews on Google (opens in a new tab)",
      googleReviewsSrOnly: "(opens in a new tab)",
      heroTitle: "Discover what your health reveals about your behavior",
      heroLede: "10 years of experience powered by AI",
      ctaAssessment: "Book an assessment",
      sectionHowItWorks: "How it works",
      sectionTestimonials: "Testimonials",
      sectionFaq: "FAQ",
      sectionLanguage: "Language",
      sectionContact: "Contact",
      contactIntro: "Send a message to schedule your assessment.",
      contactEmail: "Send email",
      footerCopyright: "© {{year}} Quântica Funcional. All rights reserved.",
    },
    es: {
      metaTitle:
        "Quântica Funcional | Mapeo físico y emocional impulsado por IA",
      metaDescription:
        "Quântica Funcional — mapeo físico y emocional impulsado por IA.",
      skipLink: "Saltar al contenido",
      brandName: "Quântica Funcional",
      navAriaLabel: "Navegación principal",
      navHowItWorks: "Cómo funciona",
      navTestimonials: "Testimonios",
      navFaq: "FAQ",
      navLanguage: "Idioma",
      googleReviewsLinkText: "Ver reseñas en Google ",
      googleReviewsAriaLabel:
        "Ver reseñas en Google (se abre en una pestaña nueva)",
      googleReviewsSrOnly: "(se abre en una pestaña nueva)",
      heroTitle: "Descubre lo que tu salud revela sobre tu comportamiento",
      heroLede: "10 años de experiencia impulsada con IA",
      ctaAssessment: "Solicitar evaluación",
      sectionHowItWorks: "Cómo funciona",
      sectionTestimonials: "Testimonios",
      sectionFaq: "FAQ",
      sectionLanguage: "Idioma",
      sectionContact: "Contacto",
      contactIntro: "Envía un mensaje para agendar tu evaluación.",
      contactEmail: "Enviar correo",
      footerCopyright:
        "© {{year}} Quântica Funcional. Todos los derechos reservados.",
    },
  };

  function isSupported(code) {
    return SUPPORTED_LOCALES.indexOf(code) !== -1;
  }

  function localeFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var lang = params.get("lang");
      if (lang && isSupported(lang)) {
        return lang;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function localeFromStorage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && isSupported(stored)) {
        return stored;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function getLocale() {
    return (
      localeFromQuery() || localeFromStorage() || DEFAULT_LOCALE
    );
  }

  function setLocale(code) {
    if (!isSupported(code)) {
      return false;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      /* ignore */
    }
    return true;
  }

  function interpolate(str, vars) {
    if (!vars) {
      return str;
    }
    var out = str;
    Object.keys(vars).forEach(function (key) {
      out = out.split("{{" + key + "}}").join(String(vars[key]));
    });
    return out;
  }

  function t(key, vars) {
    var locale = getLocale();
    var table = LOCALES[locale] || LOCALES[DEFAULT_LOCALE];
    var str =
      table && Object.prototype.hasOwnProperty.call(table, key)
        ? table[key]
        : LOCALES[DEFAULT_LOCALE][key];
    if (typeof str !== "string") {
      return key;
    }
    return interpolate(str, vars);
  }

  function applyDocumentStrings() {
    var queryLang = localeFromQuery();
    if (queryLang) {
      setLocale(queryLang);
    }

    var loc = getLocale();
    document.documentElement.setAttribute("lang", loc);

    document.title = t("metaTitle");

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", t("metaDescription"));
    }

    var year = String(new Date().getFullYear());

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n]"),
      function (el) {
        var key = el.getAttribute("data-i18n");
        if (!key) {
          return;
        }
        if (key === "footerCopyright") {
          el.textContent = t(key, { year: year });
        } else {
          el.textContent = t(key);
        }
      }
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n-aria-label]"),
      function (el) {
        var key = el.getAttribute("data-i18n-aria-label");
        if (key) {
          el.setAttribute("aria-label", t(key));
        }
      }
    );

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-set-locale]"),
      function (btn) {
        var code = btn.getAttribute("data-set-locale");
        btn.setAttribute("aria-pressed", code === loc ? "true" : "false");
      }
    );
  }

  window.i18n = {
    LOCALES: LOCALES,
    DEFAULT_LOCALE: DEFAULT_LOCALE,
    SUPPORTED_LOCALES: SUPPORTED_LOCALES,
    getLocale: getLocale,
    setLocale: setLocale,
    t: t,
    applyDocumentStrings: applyDocumentStrings,
  };
})();
