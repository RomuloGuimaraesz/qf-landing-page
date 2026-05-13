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
      langMenuAriaLabel: "Abrir menu de idioma",
      langNamePtBr: "Português (Brasil)",
      langNameEn: "English",
      langNameEs: "Español",
      navMenuToggleAriaLabel: "Abrir menu",
      navMenuCloseAriaLabel: "Fechar menu",
      navBrandLine1: "Quântica",
      navBrandLine2: "Funcional",
      localeShortBadge: "PT",
      googleReviewsChipExtended: "5/5 Avaliações no Google",
      googleReviewsLinkText: "Ver avaliações Google ",
      googleReviewsChipLabel: "Google",
      googleReviewsAriaLabel: "Ver avaliações no Google (abre em nova aba)",
      googleReviewsSrOnly: "(abre em nova aba)",
      googleReviewsUrl:
        "https://www.google.com/search?sca_esv=39f50cfd4d7ec138&sxsrf=ANbL-n4qVSh808bCc7TI_oagC3rnaqV2Dw:1778002402681&kgmid=/g/11n415mv82&q=Qu%C3%A2ntica+Funcional&shem=epsd1,ptotplc,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=616e0cbd0243a458&utm_source=epsd1,ptotplc,rimspwouoe,sh/x/loc/uni/m1/1#lrd=0x94ce45862d247949:0xd3a2b6f455b84b3a,1,,,,",
      heroTitle:
        "Descubra o que a sua Saúde revela sobre o seu Comportamento",
      heroH1R1a: "Descubra",
      heroH1R2: "o que a sua ",
      heroH1R3a: "Saúde",
      heroH1R3b: "revela ",
      heroH1R4: "sobre o seu ",
      heroH1R5a: "Comportamento",
      heroLede: "10 anos de experiência impulsionada com IA",
      heroLedeDesktop1:
        "Através de análise Iridológica e práticas integrativas reconhecidas mapeamos seus padrões físicos e emocionais com metodologia de",
      heroLedeDesktop2:
        "10 anos de experiência impulsionada com Inteligência Artificial",
      heroDtR1a: "Descubra",
      heroDtR1b: "o que",
      heroDtR2a: "a sua",
      heroDtR2b: "Saúde",
      heroDtR2c: "Revela",
      heroDtR3a: "sobre o seu",
      heroDtR3b: "Comportamento",
      chatTherapistCta: "Fale com o terapeuta",
      chatTherapistAriaLabel: "Fale com o terapeuta — ir para contato",
      ctaAssessment: "Fazer Avaliação",
      sectionHowItWorks: "Como Funciona",
      howItWorksEyebrowLine1: "Identifique padrões",
      howItWorksEyebrowLine2: "antes do sintoma",
      howItWorksTitleLine1: "Mapeamento",
      howItWorksTitleLine2: "Físico e Emocional",
      howItWorksTitleLine3: "impulsionado por Tecnologia",
      howItWorksStep1Line1: "Responda",
      howItWorksStep1Line2: "5 perguntas",
      howItWorksStep2Line1: "Envie as",
      howItWorksStep2Line2: "fotos das Íris",
      howItWorksStep3Line1: "Receba seu",
      howItWorksStep3Line2: "laudo personalizado",
      howItWorksBackToTop: "Topo",
      howItWorksBackToTopAria: "Voltar ao topo da página",
      sectionTestimonials: "Depoimentos",
      testimonialsEyebrowLine1: "O que os clientes",
      testimonialsEyebrowLine2: "dizem sobre o nosso trabalho",
      testimonialsTitleLine1: "Atendimento",
      testimonialsTitleLine2: "humanizado e",
      testimonialsTitleLine3: "compromisso com",
      testimonialsTitleLine4: "resultados",
      testimonialsViewAll: "Ver todos",
      testimonialsCarouselAriaLabel: "Depoimentos de clientes",
      testimonialsDotsAriaLabel: "Navegação do carrossel de depoimentos",
      testimonialsDotAria: "Depoimento {{n}} de {{total}}",
      testimonialsSlide1Quote: "“Prevenção e bem-estar com acompanhamento profissional”",
      testimonialsSlide1Body:
        "Ele identifica padrões comportamentais, predisposições e hábitos que impactam meu corpo, ajudando a orientar um estilo de vida mais saudável",
      testimonialsSlide1Author: "Julia Rocha",
      testimonialsSlide2Quote: "“Clareza no meu processo de autocuidado”",
      testimonialsSlide2Body:
        "O relatório organizou informações que eu já sentia de forma difusa. Hoje consigo priorizar hábitos com mais consciência.",
      testimonialsSlide2Author: "Marina Alves",
      testimonialsSlide3Quote: "“Acolhimento e método juntos”",
      testimonialsSlide3Body:
        "Desde o primeiro contato senti escuta genuína. A análise trouxe um mapa claro sem promessas irreais.",
      testimonialsSlide3Author: "Ricardo Mendes",
      testimonialsSlide4Quote: "“Uma leitura integrativa que faz sentido”",
      testimonialsSlide4Body:
        "Conecta corpo, emoções e rotina. Uso as orientações no dia a dia com mais leveza.",
      testimonialsSlide4Author: "Patrícia Nogueira",
      testimonialsSlide5Quote: "“Recomendo para quem busca profundidade”",
      testimonialsSlide5Body:
        "Foi além do básico: explicou o porquê de cada indicador e sugeriu próximos passos práticos.",
      testimonialsSlide5Author: "Eduardo Santos",
      sectionFaq: "FAQ",
      faqEyebrowLine1: "Saiba mais sobre",
      faqEyebrowLine2: "o nosso trabalho",
      faqTitle: "Dúvidas frequentes",
      faq1Question: "Esse trabalho substitui consulta médica?",
      faq1Answer:
        "Não. A avaliação iridológica integrativa complementa o autocuidado e não substitui diagnóstico, tratamento ou acompanhamento médico. Em dúvidas de saúde, procure um profissional legalmente habilitado.",
      faq2Question: "O que é avaliação iridológica integrativa?",
      faq2Answer:
        "É uma leitura não invasiva dos sinais observados na íris, cruzada com informações que você compartilha, para ajudar a mapear padrões que podem dialogar com hábitos e bem-estar — sempre com linguagem clara e sem promessas irreais.",
      faq3Question: "Meus dados estão seguros?",
      faq3Answer:
        "Tratamos seus dados com cuidado, apenas no que for necessário para o atendimento e a elaboração do material, seguindo boas práticas de privacidade. Em contato direto podemos detalhar retenção e titularidade.",
      faq4Question: "Quanto custa?",
      faq4Answer:
        "Os valores dependem do tipo de avaliação e do canal de atendimento. Envie uma mensagem na área de contato para receber informações atualizadas, sem compromisso.",
      faq5Question: "Quanto tempo demora para o laudo?",
      faq5Answer:
        "O prazo varia conforme fila de análise e completude do material enviado. Na confirmação do pedido informamos uma estimativa realista para o seu caso.",
      faq6Question: "Como enviar a foto da íris?",
      faq6Answer:
        "Orientamos iluminação e enquadramento para imagens nítidas. Você recebe instruções passo a passo após iniciar o fluxo no site ou por mensagem com a equipe.",
      faq7Question: "Como funciona o atendimento?",
      faq7Answer:
        "Em geral: coleta de informações, envio das imagens, análise e entrega de um relatório personalizado, com canal para esclarecimentos dentro do combinado. O detalhe exato depende do pacote escolhido.",
      sectionLanguage: "Idioma",
      sectionContact: "Contato",
      contactIntro: "Envie uma mensagem para agendar sua avaliação.",
      contactEmail: "Enviar e-mail",
      contactMailtoHref: "mailto:hello@example.com",
      closingCtaLine1: "Sua íris",
      closingCtaLine2: "tem uma história,",
      closingCtaLine3: "descubra o que",
      closingCtaLine4: "ela revela",
      closingFooterNavAria: "Seções da página",
      closingBrandRegionAria: "Marca, contato e redes sociais",
      closingBrandTagline: "Quântica Funcional · Terapias Integrativas",
      closingBrandDisclaimer: "Este serviço não substitui avaliação médica.",
      closingPrivacy: "Política de Privacidade",
      closingTerms: "Termos de Uso",
      closingPrivacyUrl: "#",
      closingTermsUrl: "#",
      closingInstagramUrl: "https://www.instagram.com/",
      closingTiktokUrl: "https://www.tiktok.com/",
      closingInstagramAria: "Instagram (abre em nova aba)",
      closingTiktokAria: "TikTok (abre em nova aba)",
      footerClosingCopyLine1: "© {{year}}",
      footerClosingCopyLine2: "Quântica Funcional",
      footerClosingCopyLine3: "Todos os direitos reservados",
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
      langMenuAriaLabel: "Open language menu",
      langNamePtBr: "Português (Brasil)",
      langNameEn: "English",
      langNameEs: "Español",
      navMenuToggleAriaLabel: "Open menu",
      navMenuCloseAriaLabel: "Close menu",
      navBrandLine1: "Quântica",
      navBrandLine2: "Funcional",
      localeShortBadge: "EN",
      googleReviewsChipExtended: "5/5 Google reviews",
      googleReviewsLinkText: "View Google reviews ",
      googleReviewsChipLabel: "Google",
      googleReviewsAriaLabel: "View reviews on Google (opens in a new tab)",
      googleReviewsSrOnly: "(opens in a new tab)",
      googleReviewsUrl:
        "https://www.google.com/search?sca_esv=39f50cfd4d7ec138&sxsrf=ANbL-n4qVSh808bCc7TI_oagC3rnaqV2Dw:1778002402681&kgmid=/g/11n415mv82&q=Qu%C3%A2ntica+Funcional&shem=epsd1,ptotplc,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=616e0cbd0243a458&utm_source=epsd1,ptotplc,rimspwouoe,sh/x/loc/uni/m1/1#lrd=0x94ce45862d247949:0xd3a2b6f455b84b3a,1,,,,",
      heroTitle: "Discover what your health reveals about your behavior",
      heroH1R1a: "Discover",
      heroH1R2: "what your ",
      heroH1R3a: "health",
      heroH1R3b: "reveals ",
      heroH1R4: "about your ",
      heroH1R5a: "behavior",
      heroLede: "10 years of experience powered by AI",
      heroLedeDesktop1:
        "Through iridology analysis and recognized integrative practices we map your physical and emotional patterns using a methodology of",
      heroLedeDesktop2: "10 years of experience powered by artificial intelligence",
      heroDtR1a: "Discover",
      heroDtR1b: "what",
      heroDtR2a: "your",
      heroDtR2b: "health",
      heroDtR2c: "Reveals",
      heroDtR3a: "about your",
      heroDtR3b: "behavior",
      chatTherapistCta: "Talk to the therapist",
      chatTherapistAriaLabel: "Talk to the therapist — go to contact",
      ctaAssessment: "Book an assessment",
      sectionHowItWorks: "How it works",
      howItWorksEyebrowLine1: "Identify patterns",
      howItWorksEyebrowLine2: "before symptoms",
      howItWorksTitleLine1: "Mapping",
      howItWorksTitleLine2: "physical and emotional",
      howItWorksTitleLine3: "powered by technology",
      howItWorksStep1Line1: "Answer",
      howItWorksStep1Line2: "5 questions",
      howItWorksStep2Line1: "Send",
      howItWorksStep2Line2: "photos of your irises",
      howItWorksStep3Line1: "Receive your",
      howItWorksStep3Line2: "personalized report",
      howItWorksBackToTop: "Top",
      howItWorksBackToTopAria: "Back to top of page",
      sectionTestimonials: "Testimonials",
      testimonialsEyebrowLine1: "What clients",
      testimonialsEyebrowLine2: "say about our work",
      testimonialsTitleLine1: "Human-centered",
      testimonialsTitleLine2: "care and",
      testimonialsTitleLine3: "a real commitment",
      testimonialsTitleLine4: "to outcomes",
      testimonialsViewAll: "See all",
      testimonialsCarouselAriaLabel: "Client testimonials",
      testimonialsDotsAriaLabel: "Testimonial carousel navigation",
      testimonialsDotAria: "Testimonial {{n}} of {{total}}",
      testimonialsSlide1Quote: "“Prevention and well-being with professional guidance”",
      testimonialsSlide1Body:
        "He identifies behavioral patterns, predispositions, and habits that affect my body, helping me steer toward a healthier lifestyle.",
      testimonialsSlide1Author: "Julia Rocha",
      testimonialsSlide2Quote: "“Clarity in my self-care journey”",
      testimonialsSlide2Body:
        "The report organized feelings I already had but could not name. I can prioritize habits with more awareness now.",
      testimonialsSlide2Author: "Marina Alves",
      testimonialsSlide3Quote: "“Warmth and rigor together”",
      testimonialsSlide3Body:
        "From the first contact I felt genuinely heard. The analysis gave a clear map without unrealistic promises.",
      testimonialsSlide3Author: "Ricardo Mendes",
      testimonialsSlide4Quote: "“An integrative read that actually lands”",
      testimonialsSlide4Body:
        "It connects body, emotions, and routine. I use the guidance day to day with less weight on my shoulders.",
      testimonialsSlide4Author: "Patricia Nogueira",
      testimonialsSlide5Quote: "“I recommend it if you want depth”",
      testimonialsSlide5Body:
        "It went beyond the basics: each signal was explained and practical next steps were suggested.",
      testimonialsSlide5Author: "Eduardo Santos",
      sectionFaq: "FAQ",
      faqEyebrowLine1: "Learn more about",
      faqEyebrowLine2: "what we do",
      faqTitle: "Frequently asked questions",
      faq1Question: "Does this replace a medical appointment?",
      faq1Answer:
        "No. Integrative iridology assessment supports self-care and does not replace medical diagnosis, treatment, or follow-up. For health concerns, consult a licensed professional.",
      faq2Question: "What is integrative iridology assessment?",
      faq2Answer:
        "It is a non-invasive review of iris signs, combined with information you share, to help map patterns that may relate to habits and well-being—always in clear language and without unrealistic promises.",
      faq3Question: "Is my data safe?",
      faq3Answer:
        "We handle your data carefully, only as needed to deliver the service and materials, following sound privacy practices. In direct contact we can explain retention and ownership in more detail.",
      faq4Question: "How much does it cost?",
      faq4Answer:
        "Pricing depends on the type of assessment and channel. Message us through the contact section for up-to-date information, with no obligation.",
      faq5Question: "How long until I receive the report?",
      faq5Answer:
        "Timing depends on analysis queue and whether your materials are complete. When your request is confirmed, we share a realistic estimate for your case.",
      faq6Question: "How do I send iris photos?",
      faq6Answer:
        "We guide lighting and framing for sharp images. You receive step-by-step instructions after you start the flow on the site or message the team.",
      faq7Question: "How does the service work?",
      faq7Answer:
        "Typically: information intake, image submission, analysis, and delivery of a personalized report, with a channel for clarifications as agreed. Exact steps depend on the package you choose.",
      sectionLanguage: "Language",
      sectionContact: "Contact",
      contactIntro: "Send a message to schedule your assessment.",
      contactEmail: "Send email",
      contactMailtoHref: "mailto:hello@example.com",
      closingCtaLine1: "Your iris",
      closingCtaLine2: "has a story—",
      closingCtaLine3: "discover what",
      closingCtaLine4: "it reveals",
      closingFooterNavAria: "In-page sections",
      closingBrandRegionAria: "Brand, contact, and social links",
      closingBrandTagline: "Quântica Funcional · Integrative therapies",
      closingBrandDisclaimer: "This service does not replace a medical evaluation.",
      closingPrivacy: "Privacy policy",
      closingTerms: "Terms of use",
      closingPrivacyUrl: "#",
      closingTermsUrl: "#",
      closingInstagramUrl: "https://www.instagram.com/",
      closingTiktokUrl: "https://www.tiktok.com/",
      closingInstagramAria: "Instagram (opens in a new tab)",
      closingTiktokAria: "TikTok (opens in a new tab)",
      footerClosingCopyLine1: "© {{year}}",
      footerClosingCopyLine2: "Quântica Funcional",
      footerClosingCopyLine3: "All rights reserved",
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
      langMenuAriaLabel: "Abrir menú de idioma",
      langNamePtBr: "Português (Brasil)",
      langNameEn: "English",
      langNameEs: "Español",
      navMenuToggleAriaLabel: "Abrir menú",
      navMenuCloseAriaLabel: "Cerrar menú",
      navBrandLine1: "Quântica",
      navBrandLine2: "Funcional",
      localeShortBadge: "ES",
      googleReviewsChipExtended: "5/5 Reseñas en Google",
      googleReviewsLinkText: "Ver reseñas en Google ",
      googleReviewsChipLabel: "Google",
      googleReviewsAriaLabel:
        "Ver reseñas en Google (se abre en una pestaña nueva)",
      googleReviewsSrOnly: "(se abre en una pestaña nueva)",
      googleReviewsUrl:
        "https://www.google.com/search?sca_esv=39f50cfd4d7ec138&sxsrf=ANbL-n4qVSh808bCc7TI_oagC3rnaqV2Dw:1778002402681&kgmid=/g/11n415mv82&q=Qu%C3%A2ntica+Funcional&shem=epsd1,ptotplc,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=616e0cbd0243a458&utm_source=epsd1,ptotplc,rimspwouoe,sh/x/loc/uni/m1/1#lrd=0x94ce45862d247949:0xd3a2b6f455b84b3a,1,,,,",
      heroTitle: "Descubre lo que tu salud revela sobre tu comportamiento",
      heroH1R1a: "Descubre",
      heroH1R2: "lo que tu ",
      heroH1R3a: "salud",
      heroH1R3b: "revela ",
      heroH1R4: "sobre tu ",
      heroH1R5a: "comportamiento",
      heroLede: "10 años de experiencia impulsada con IA",
      heroLedeDesktop1:
        "Mediante análisis iridológico y prácticas integrativas reconocidas mapeamos tus patrones físicos y emocionales con una metodología de",
      heroLedeDesktop2:
        "10 años de experiencia impulsada con inteligencia artificial",
      heroDtR1a: "Descubre",
      heroDtR1b: "lo que",
      heroDtR2a: "tu",
      heroDtR2b: "salud",
      heroDtR2c: "Revela",
      heroDtR3a: "sobre tu",
      heroDtR3b: "comportamiento",
      chatTherapistCta: "Habla con el terapeuta",
      chatTherapistAriaLabel: "Habla con el terapeuta — ir a contacto",
      ctaAssessment: "Solicitar evaluación",
      sectionHowItWorks: "Cómo funciona",
      howItWorksEyebrowLine1: "Identifica patrones",
      howItWorksEyebrowLine2: "antes del síntoma",
      howItWorksTitleLine1: "Mapeo",
      howItWorksTitleLine2: "Físico y Emocional",
      howItWorksTitleLine3: "impulsado por la tecnología",
      howItWorksStep1Line1: "Responde",
      howItWorksStep1Line2: "5 preguntas",
      howItWorksStep2Line1: "Envía las",
      howItWorksStep2Line2: "fotos del iris",
      howItWorksStep3Line1: "Recibe tu",
      howItWorksStep3Line2: "informe personalizado",
      howItWorksBackToTop: "Arriba",
      howItWorksBackToTopAria: "Volver arriba de la página",
      sectionTestimonials: "Testimonios",
      testimonialsEyebrowLine1: "Lo que los clientes",
      testimonialsEyebrowLine2: "dicen sobre nuestro trabajo",
      testimonialsTitleLine1: "Atención",
      testimonialsTitleLine2: "humanizada y",
      testimonialsTitleLine3: "compromiso con",
      testimonialsTitleLine4: "los resultados",
      testimonialsViewAll: "Ver todos",
      testimonialsCarouselAriaLabel: "Testimonios de clientes",
      testimonialsDotsAriaLabel: "Navegación del carrusel de testimonios",
      testimonialsDotAria: "Testimonio {{n}} de {{total}}",
      testimonialsSlide1Quote: "“Prevención y bienestar con acompañamiento profesional”",
      testimonialsSlide1Body:
        "Identifica patrones de conducta, predisposiciones y hábitos que impactan mi cuerpo, ayudándome a orientar un estilo de vida más saludable.",
      testimonialsSlide1Author: "Julia Rocha",
      testimonialsSlide2Quote: "“Claridad en mi proceso de autocuidado”",
      testimonialsSlide2Body:
        "El informe organizó sensaciones que ya tenía de forma difusa. Hoy priorizo hábitos con más conciencia.",
      testimonialsSlide2Author: "Marina Alves",
      testimonialsSlide3Quote: "“Acompañamiento y método a la vez”",
      testimonialsSlide3Body:
        "Desde el primer contacto sentí una escucha genuina. El análisis dio un mapa claro sin promesas irreales.",
      testimonialsSlide3Author: "Ricardo Mendes",
      testimonialsSlide4Quote: "“Una lectura integrativa que tiene sentido”",
      testimonialsSlide4Body:
        "Conecta cuerpo, emociones y rutina. Aplico las orientaciones en el día a día con más ligereza.",
      testimonialsSlide4Author: "Patricia Nogueira",
      testimonialsSlide5Quote: "“Lo recomiendo si buscas profundidad”",
      testimonialsSlide5Body:
        "Fue más allá de lo básico: explicó el porqué de cada indicador y sugirió pasos prácticos.",
      testimonialsSlide5Author: "Eduardo Santos",
      sectionFaq: "FAQ",
      faqEyebrowLine1: "Sepa más sobre",
      faqEyebrowLine2: "nuestro trabajo",
      faqTitle: "Preguntas frecuentes",
      faq1Question: "¿Este trabajo sustituye una consulta médica?",
      faq1Answer:
        "No. La evaluación iridológica integrativa complementa el autocuidado y no sustituye el diagnóstico, tratamiento o seguimiento médico. Ante dudas de salud, consulte a un profesional habilitado.",
      faq2Question: "¿Qué es la evaluación iridológica integrativa?",
      faq2Answer:
        "Es una lectura no invasiva de los signos observados en el iris, cruzada con la información que usted comparte, para ayudar a mapear patrones que pueden dialogar con hábitos y bienestar—siempre con lenguaje claro y sin promesas irreales.",
      faq3Question: "¿Mis datos están seguros?",
      faq3Answer:
        "Tratamos sus datos con cuidado, solo en lo necesario para la atención y la elaboración del material, siguiendo buenas prácticas de privacidad. En contacto directo podemos detallar retención y titularidad.",
      faq4Question: "¿Cuánto cuesta?",
      faq4Answer:
        "Los valores dependen del tipo de evaluación y del canal de atención. Envíe un mensaje en la sección de contacto para recibir información actualizada, sin compromiso.",
      faq5Question: "¿Cuánto tarda el informe?",
      faq5Answer:
        "El plazo varía según la cola de análisis y la completitud del material enviado. Al confirmar el pedido informamos una estimación realista para su caso.",
      faq6Question: "¿Cómo enviar la foto del iris?",
      faq6Answer:
        "Orientamos iluminación y encuadre para imágenes nítidas. Recibirá las instrucciones paso a paso al iniciar el flujo en el sitio o por mensaje con el equipo.",
      faq7Question: "¿Cómo funciona la atención?",
      faq7Answer:
        "En general: recopilación de información, envío de imágenes, análisis y entrega de un informe personalizado, con canal para aclaraciones según lo acordado. El detalle exacto depende del paquete elegido.",
      sectionLanguage: "Idioma",
      sectionContact: "Contacto",
      contactIntro: "Envía un mensaje para agendar tu evaluación.",
      contactEmail: "Enviar correo",
      contactMailtoHref: "mailto:hello@example.com",
      closingCtaLine1: "Tu iris",
      closingCtaLine2: "tiene una historia,",
      closingCtaLine3: "descubre lo que",
      closingCtaLine4: "revela",
      closingFooterNavAria: "Secciones de la página",
      closingBrandRegionAria: "Marca, contacto y redes sociales",
      closingBrandTagline: "Quântica Funcional · Terapias integrativas",
      closingBrandDisclaimer: "Este servicio no sustituye una evaluación médica.",
      closingPrivacy: "Política de privacidad",
      closingTerms: "Términos de uso",
      closingPrivacyUrl: "#",
      closingTermsUrl: "#",
      closingInstagramUrl: "https://www.instagram.com/",
      closingTiktokUrl: "https://www.tiktok.com/",
      closingInstagramAria: "Instagram (se abre en una pestaña nueva)",
      closingTiktokAria: "TikTok (se abre en una pestaña nueva)",
      footerClosingCopyLine1: "© {{year}}",
      footerClosingCopyLine2: "Quântica Funcional",
      footerClosingCopyLine3: "Todos los derechos reservados",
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

  function absolutePageUrlForLocale(localeCode) {
    try {
      var u = new URL(window.location.href);
      u.hash = "";
      if (!isSupported(localeCode)) {
        localeCode = DEFAULT_LOCALE;
      }
      if (localeCode === DEFAULT_LOCALE) {
        u.searchParams.delete("lang");
      } else {
        u.searchParams.set("lang", localeCode);
      }
      return u.href;
    } catch (e) {
      return window.location.href.split("#")[0];
    }
  }

  function currentCanonicalHref() {
    return absolutePageUrlForLocale(getLocale());
  }

  function ogLocaleFor(localeCode) {
    if (localeCode === "pt-BR") {
      return "pt_BR";
    }
    if (localeCode === "en") {
      return "en_US";
    }
    if (localeCode === "es") {
      return "es_ES";
    }
    return "pt_BR";
  }

  function ensureMetaProperty(property, content) {
    var el = document.head.querySelector(
      'meta[property="' + property + '"]'
    );
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("property", property);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function ensureMetaName(name, content) {
    var el = document.head.querySelector('meta[name="' + name + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", name);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function applySeoHead() {
    var loc = getLocale();
    var canon = currentCanonicalHref();

    var linkCanon = document.getElementById("seo-canonical");
    if (linkCanon) {
      linkCanon.setAttribute("href", canon);
    }

    Array.prototype.forEach.call(
      document.querySelectorAll("link[data-seo-hreflang]"),
      function (lnk) {
        lnk.parentNode.removeChild(lnk);
      }
    );

    function addHreflang(hreflangCode, href) {
      var link = document.createElement("link");
      link.setAttribute("rel", "alternate");
      link.setAttribute("hreflang", hreflangCode);
      link.setAttribute("href", href);
      link.setAttribute("data-seo-hreflang", "");
      document.head.appendChild(link);
    }

    addHreflang("pt-BR", absolutePageUrlForLocale("pt-BR"));
    addHreflang("en", absolutePageUrlForLocale("en"));
    addHreflang("es", absolutePageUrlForLocale("es"));
    addHreflang("x-default", absolutePageUrlForLocale(DEFAULT_LOCALE));

    ensureMetaProperty("og:title", t("metaTitle"));
    ensureMetaProperty("og:description", t("metaDescription"));
    ensureMetaProperty("og:url", canon);
    ensureMetaProperty("og:type", "website");
    ensureMetaProperty("og:locale", ogLocaleFor(loc));

    Array.prototype.forEach.call(
      document.head.querySelectorAll('meta[property="og:locale:alternate"]'),
      function (m) {
        m.parentNode.removeChild(m);
      }
    );
    SUPPORTED_LOCALES.forEach(function (code) {
      if (code === loc) {
        return;
      }
      var altEl = document.createElement("meta");
      altEl.setAttribute("property", "og:locale:alternate");
      altEl.setAttribute("content", ogLocaleFor(code));
      document.head.appendChild(altEl);
    });

    ensureMetaName("twitter:card", "summary");
    ensureMetaName("twitter:title", t("metaTitle"));
    ensureMetaName("twitter:description", t("metaDescription"));

    var ld = document.getElementById("seo-jsonld");
    if (ld) {
      var siteUrl = absolutePageUrlForLocale(DEFAULT_LOCALE);
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            name: "Quântica Funcional",
            url: siteUrl,
          },
          {
            "@type": "WebSite",
            name: "Quântica Funcional",
            url: siteUrl,
          },
        ],
      });
    }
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

    applySeoHead();

    var year = String(new Date().getFullYear());

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-i18n]"),
      function (el) {
        var key = el.getAttribute("data-i18n");
        if (!key) {
          return;
        }
        if (key === "footerCopyright" || key === "footerClosingCopyLine1") {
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
      document.querySelectorAll("[data-i18n-href]"),
      function (el) {
        var hrefKey = el.getAttribute("data-i18n-href");
        if (hrefKey) {
          el.setAttribute("href", t(hrefKey));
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

    document.dispatchEvent(new CustomEvent("qf:i18n-applied"));
  }

  window.i18n = {
    LOCALES: LOCALES,
    DEFAULT_LOCALE: DEFAULT_LOCALE,
    SUPPORTED_LOCALES: SUPPORTED_LOCALES,
    getLocale: getLocale,
    setLocale: setLocale,
    t: t,
    applyDocumentStrings: applyDocumentStrings,
    absolutePageUrlForLocale: absolutePageUrlForLocale,
    currentCanonicalHref: currentCanonicalHref,
  };
})();
