(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "barbershop-theme",
    lang: "barbershop-lang"
  };

  const REVIEWS_PROXY_ENDPOINT = window.REVIEWS_PROXY_ENDPOINT || "/api/reviews";
  const GOOGLE_PLACES_API_KEY = window.GOOGLE_PLACES_API_KEY || "";
  const GOOGLE_PLACE_ID = window.GOOGLE_PLACE_ID || "";

  const dictionary = {
    en: {
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.barbers": "Barbers",
      "nav.portfolio": "Portfolio",
      "nav.reviews": "Reviews",
      "nav.booking": "Booking",
      "nav.contact": "Contact",
      "hero.eyebrow": "Since 2013",
      "hero.title": "Sharp style. Calm confidence.",
      "hero.subtitle": "Premium barbering with detail-driven fades, beard sculpting, and classic razor rituals.",
      "hero.book": "Book now",
      "hero.explore": "Explore services",
      "services.title": "Services",
      "services.lead": "Tailored grooming sessions built around your look, schedule, and routine.",
      "services.cut.title": "Precision Cut",
      "services.cut.text": "Personalized haircut with wash and final styling.",
      "services.shave.title": "Straight Razor Shave",
      "services.shave.text": "Hot towel prep, classic shave, and soothing finish.",
      "services.beard.title": "Beard Sculpt",
      "services.beard.text": "Line-up, shape correction, and conditioning treatment.",
      "services.skin.title": "Face Refresh",
      "services.skin.text": "Deep cleanse with steam, massage, and hydration.",
      "services.fade.title": "Skin Fade",
      "services.fade.text": "Clean gradient fade designed for your head shape.",
      "services.kids.title": "Kids Cut",
      "services.kids.text": "Patient, friendly service for younger gentlemen.",
      "barbers.title": "Meet the barbers",
      "barbers.alex": "Fade specialist, 11 years experience.",
      "barbers.alex.exp": "Experience: 11 years",
      "barbers.alex.history": "Started in a classic neighborhood shop and became known for ultra-clean taper finishes.",
      "barbers.marta": "Beard architecture and classic shaves.",
      "barbers.marta.exp": "Experience: 8 years",
      "barbers.marta.history": "Trained in old-school straight-razor rituals and modern facial grooming techniques.",
      "barbers.denis": "Texture cuts and modern styling.",
      "barbers.denis.exp": "Experience: 6 years",
      "barbers.denis.history": "Built his craft in editorial styling, now blending trend cuts with practical everyday wear.",
      "portfolio.title": "Portfolio",
      "portfolio.lead": "Real work from real appointments.",
      "reviews.title": "Client reviews",
      "reviews.lead": "Loved by regulars and first-time guests alike.",
      "reviews.loading": "Loading reviews...",
      "reviews.fallback": "Showing verified in-house reviews.",
      "reviews.api": "Showing latest Google reviews.",
      "booking.title": "Book your session",
      "booking.lead": "Reserve in under a minute. We confirm quickly.",
      "booking.name": "Name *",
      "booking.phone": "Phone *",
      "booking.phoneHint": "Example: +36 (30) 123-45-67",
      "booking.service": "Service *",
      "booking.servicePlaceholder": "Choose a service",
      "booking.quick": "Quick booking (name + phone only)",
      "booking.barber": "Preferred barber",
      "booking.anyBarber": "Any available",
      "booking.datetime": "Preferred date and time",
      "booking.notes": "Notes",
      "booking.consent": "I agree to data processing for booking communication. *",
      "booking.submit": "Send booking",
      "contact.title": "Contact",
      "contact.address": "Hlavna 59, Kosice",
      "contact.hours": "Mon-Sat: 09:00-20:00",
      "contact.cardTitle": "Walk-ins welcome, bookings preferred",
      "contact.cardText": "Evening slots fill quickly. Reserve online for priority timing.",
      "contact.cardCta": "Reserve now",
      "footer.top": "Back to top",
      "cta.book": "Book now",
      validation: {
        nameRequired: "Please enter your name.",
        nameShort: "Name should be at least 2 characters.",
        phoneRequired: "Please enter your phone number.",
        phoneInvalid: "Please enter a valid phone number.",
        serviceRequired: "Please choose a service.",
        consentRequired: "You must accept data processing consent.",
        success: "Booking request sent. We will contact you shortly.",
        submitError: "Failed to send booking request. Please try again.",
        loading: "Sending..."
      }
    },
    ru: {
      "nav.home": "Главная",
      "nav.services": "Услуги",
      "nav.barbers": "Барберы",
      "nav.portfolio": "Портфолио",
      "nav.reviews": "Отзывы",
      "nav.booking": "Запись",
      "nav.contact": "Контакты",
      "hero.eyebrow": "С 2013 года",
      "hero.title": "Четкий стиль. Спокойная уверенность.",
      "hero.subtitle": "Премиальный барберинг: точные фейды, моделирование бороды и классическое бритье.",
      "hero.book": "Записаться",
      "hero.explore": "Смотреть услуги",
      "services.title": "Услуги",
      "services.lead": "Подбираем уход под ваш стиль, ритм и пожелания.",
      "services.cut.title": "Точная стрижка",
      "services.cut.text": "Индивидуальная стрижка с мойкой и укладкой.",
      "services.shave.title": "Опасное бритье",
      "services.shave.text": "Горячее полотенце, классическое бритье и уход.",
      "services.beard.title": "Оформление бороды",
      "services.beard.text": "Контур, форма и питание для аккуратного вида.",
      "services.skin.title": "Уход за лицом",
      "services.skin.text": "Глубокое очищение, массаж и увлажнение.",
      "services.fade.title": "Skin Fade",
      "services.fade.text": "Чистый градиент с учетом формы головы.",
      "services.kids.title": "Детская стрижка",
      "services.kids.text": "Спокойный и дружелюбный подход к детям.",
      "barbers.title": "Наши барберы",
      "barbers.alex": "Специалист по фейдам, 11 лет опыта.",
      "barbers.alex.exp": "Стаж: 11 лет",
      "barbers.alex.history": "Начинал в классической районной парикмахерской и прославился максимально чистыми тейперами.",
      "barbers.marta": "Архитектура бороды и классическое бритье.",
      "barbers.marta.exp": "Стаж: 8 лет",
      "barbers.marta.history": "Обучалась олдскульным ритуалам бритья опасной бритвой и современному уходу за лицом.",
      "barbers.denis": "Текстурные стрижки и современный стайлинг.",
      "barbers.denis.exp": "Стаж: 6 лет",
      "barbers.denis.history": "Формировал стиль в эдиториал-среде и теперь сочетает тренды с практичностью на каждый день.",
      "portfolio.title": "Портфолио",
      "portfolio.lead": "Реальные работы после приемов.",
      "reviews.title": "Отзывы клиентов",
      "reviews.lead": "Нас рекомендуют постоянные и новые гости.",
      "reviews.loading": "Загружаем отзывы...",
      "reviews.fallback": "Показаны проверенные отзывы салона.",
      "reviews.api": "Показаны актуальные отзывы Google.",
      "booking.title": "Запись на сеанс",
      "booking.lead": "Бронирование за минуту. Быстро подтверждаем.",
      "booking.name": "Имя *",
      "booking.phone": "Телефон *",
      "booking.phoneHint": "Пример: +7 (999) 123-45-67",
      "booking.service": "Услуга *",
      "booking.servicePlaceholder": "Выберите услугу",
      "booking.quick": "Быстрая запись (только имя + телефон)",
      "booking.barber": "Предпочитаемый барбер",
      "booking.anyBarber": "Любой свободный",
      "booking.datetime": "Желаемые дата и время",
      "booking.notes": "Комментарий",
      "booking.consent": "Я согласен на обработку данных для связи по записи. *",
      "booking.submit": "Отправить заявку",
      "contact.title": "Контакты",
      "contact.address": "Кошице, Главна 59",
      "contact.hours": "Пн-Сб: 09:00-20:00",
      "contact.cardTitle": "Можно без записи, но лучше бронировать",
      "contact.cardText": "Вечерние слоты быстро заканчиваются. Онлайн-запись дает приоритет.",
      "contact.cardCta": "Забронировать",
      "footer.top": "Наверх",
      "cta.book": "Записаться",
      validation: {
        nameRequired: "Введите имя.",
        nameShort: "Имя должно содержать минимум 2 символа.",
        phoneRequired: "Введите номер телефона.",
        phoneInvalid: "Введите корректный номер телефона.",
        serviceRequired: "Выберите услугу.",
        consentRequired: "Нужно принять согласие на обработку данных.",
        success: "Заявка отправлена. Скоро свяжемся с вами.",
        submitError: "Не удалось отправить заявку. Попробуйте еще раз.",
        loading: "Отправка..."
      }
    },
    sk: {
      "nav.home": "Domov",
      "nav.services": "Sluzby",
      "nav.barbers": "Barberi",
      "nav.portfolio": "Portfolio",
      "nav.reviews": "Recenzie",
      "nav.booking": "Rezervacia",
      "nav.contact": "Kontakt",
      "hero.eyebrow": "Od roku 2013",
      "hero.title": "Ostry styl. Pokojna istota.",
      "hero.subtitle": "Premium barberske sluzby: precizne fade strihy, tvarovanie brady a klasicke holenie britvou.",
      "hero.book": "Rezervovat",
      "hero.explore": "Pozriet sluzby",
      "services.title": "Sluzby",
      "services.lead": "Starostlivo prisposobene osetrenie podla tvojho stylu a rozvrhu.",
      "services.cut.title": "Presny strih",
      "services.cut.text": "Individualny strih s umytim a finalnym stylingom.",
      "services.shave.title": "Holenie britvou",
      "services.shave.text": "Teply uterak, klasicke holenie a upokojujuce dokoncenie.",
      "services.beard.title": "Tvarovanie brady",
      "services.beard.text": "Kontury, korekcia tvaru a vyzivna starostlivost.",
      "services.skin.title": "Osviezenie pleti",
      "services.skin.text": "Hlbkove cistenie, masaz a hydratacia.",
      "services.fade.title": "Skin Fade",
      "services.fade.text": "Cisty gradient prispôsobeny tvaru hlavy.",
      "services.kids.title": "Detsky strih",
      "services.kids.text": "Trpezlivy a priatelsky pristup pre mladsich klientov.",
      "barbers.title": "Nasi barberi",
      "barbers.alex": "Specialista na fade, 11 rokov praxe.",
      "barbers.alex.exp": "Prax: 11 rokov",
      "barbers.alex.history": "Zacinal v klasickom stvrtovom salone a preslavil sa cistymi taper prechodmi.",
      "barbers.marta": "Architektura brady a klasicke holenie.",
      "barbers.marta.exp": "Prax: 8 rokov",
      "barbers.marta.history": "Skolena v old-school ritualoch holenia britvou aj v modernom faciale.",
      "barbers.denis": "Texturovane strihy a moderny styling.",
      "barbers.denis.exp": "Prax: 6 rokov",
      "barbers.denis.history": "Skusenosti zbieral v editorial stylingu, dnes miesa trendy s praktickym nosenim.",
      "portfolio.title": "Portfolio",
      "portfolio.lead": "Realna praca z realnych navstev.",
      "reviews.title": "Recenzie klientov",
      "reviews.lead": "Oblubeni medzi stalymi aj novymi hostami.",
      "reviews.loading": "Nacitavam recenzie...",
      "reviews.fallback": "Zobrazene su overene recenzie salonu.",
      "reviews.api": "Zobrazene su najnovsie Google recenzie.",
      "booking.title": "Rezervuj si termin",
      "booking.lead": "Rezervacia za minutu. Potvrdime rychlo.",
      "booking.name": "Meno *",
      "booking.phone": "Telefon *",
      "booking.phoneHint": "Priklad: +421 (903) 123-456",
      "booking.service": "Sluzba *",
      "booking.servicePlaceholder": "Vyber si sluzbu",
      "booking.quick": "Rychla rezervacia (len meno + telefon)",
      "booking.barber": "Preferovany barber",
      "booking.anyBarber": "Ktorykolvek dostupny",
      "booking.datetime": "Preferovany datum a cas",
      "booking.notes": "Poznamka",
      "booking.consent": "Suhlasim so spracovanim udajov pre komunikaciu o rezervacii. *",
      "booking.submit": "Odoslat rezervaciu",
      "contact.title": "Kontakt",
      "contact.address": "Hlavna 59, Kosice",
      "contact.hours": "Po-So: 09:00-20:00",
      "contact.cardTitle": "Aj bez rezervacie, no rezervacia je lepsia",
      "contact.cardText": "Vecerne terminy sa plnia rychlo. Online rezervacia ma prioritu.",
      "contact.cardCta": "Rezervovat teraz",
      "footer.top": "Spat hore",
      "cta.book": "Rezervovat",
      validation: {
        nameRequired: "Zadaj svoje meno.",
        nameShort: "Meno musi mat aspon 2 znaky.",
        phoneRequired: "Zadaj svoje telefonne cislo.",
        phoneInvalid: "Zadaj platne telefonne cislo.",
        serviceRequired: "Vyber si sluzbu.",
        consentRequired: "Musis potvrdit suhlas so spracovanim udajov.",
        success: "Ziadost o rezervaciu bola odoslana. Coskoro sa ozveme.",
        submitError: "Odoslanie sa nepodarilo. Skus to znovu.",
        loading: "Odosielam..."
      }
    }
  };

  const defaultLang = "sk";
  let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || defaultLang;
  if (!dictionary[currentLang]) currentLang = defaultLang;

  const root = document.documentElement;
  const body = document.body;
  const nav = document.querySelector(".nav");
  const burger = document.querySelector(".burger");
  const themeToggle = document.getElementById("themeToggle");
  const langSwitcher = document.querySelector(".lang-switcher");
  const langButtons = [...document.querySelectorAll(".lang-btn")];
  const reviewsList = document.getElementById("reviewsList");
  const reviewsStatus = document.getElementById("reviewsStatus");
  const bookingForm = document.getElementById("bookingForm");
  const formMessage = document.getElementById("formMessage");
  const submitBtn = document.getElementById("submitBtn");
  const nameInput = document.getElementById("name");
  const quickBooking = document.getElementById("quickBooking");
  const detailedFields = document.getElementById("detailedFields");
  const phoneInput = document.getElementById("phone");
  const consentInput = document.getElementById("consent");
  const serviceSelect = document.getElementById("service");
  const serviceRow = document.getElementById("serviceRow");
  const mobileBookCta = document.getElementById("mobileBookCta");
  const hero = document.getElementById("home");
  const heroBg = hero ? hero.querySelector(".hero-bg") : null;

  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const portfolioButtons = [...document.querySelectorAll(".portfolio-item")];

  // Keep compatibility for visitors that previously stored Hungarian locale key.
  if (currentLang === "hu") currentLang = "sk";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopThemeFastPath = window.matchMedia("(min-width: 1024px)").matches;

  function t(key, isValidation = false) {
    const langData = dictionary[currentLang] || dictionary[defaultLang];
    const fallbackData = dictionary[defaultLang];
    
    if (isValidation) {
      return langData.validation[key] || fallbackData.validation[key] || key;
    }
    return langData[key] || fallbackData[key] || key;
  }

  function updateThemeIcon(theme) {
    const icon = themeToggle ? themeToggle.querySelector("span") : null;
    if (icon) icon.textContent = theme === "dark" ? "☾" : "☀";
  }

  function initTheme() {
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = savedTheme || (prefersDark ? "dark" : "light");

    root.setAttribute("data-theme", theme);
    updateThemeIcon(theme);

    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      const useHardSwitch = desktopThemeFastPath && !reduceMotion;

      if (useHardSwitch) {
        body.classList.add("theme-hard-switch");
      } else if (!reduceMotion) {
        body.classList.add("theme-transition");
      }

      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
      updateThemeIcon(nextTheme);

      if (!useHardSwitch) {
        themeToggle.classList.remove("theme-bounce");
        window.requestAnimationFrame(() => {
          themeToggle.classList.add("theme-bounce");
        });
      }

      if (useHardSwitch) {
        window.requestAnimationFrame(() => {
          body.classList.remove("theme-hard-switch");
        });
      } else if (!reduceMotion) {
        window.setTimeout(() => {
          body.classList.remove("theme-transition");
        }, 280);
      }
    });

    themeToggle.addEventListener("animationend", () => {
      themeToggle.classList.remove("theme-bounce");
    });
  }

  function applyTranslations() {
    root.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (!key) return;
      const value = t(key);

      if (node.tagName === "INPUT" || node.tagName === "TEXTAREA") {
        node.placeholder = value;
      } else if (node.tagName === "OPTION") {
        node.textContent = value;
      } else {
        node.textContent = value;
      }
    });

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (langSwitcher) {
      const activeIndex = Math.max(0, langButtons.findIndex((btn) => btn.dataset.lang === currentLang));
      langSwitcher.setAttribute("data-active-lang", String(activeIndex));
    }

    if (quickBooking.checked) {
      toggleDetailedFields(true);
    }
  }

  function initLanguages() {
    applyTranslations();

    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (!lang || !dictionary[lang]) return;

        if (langSwitcher && !reduceMotion) {
          langSwitcher.classList.remove("is-switching");
          void langSwitcher.offsetWidth;
          langSwitcher.classList.add("is-switching");
        }

        if (!reduceMotion) {
          btn.classList.remove("lang-pop");
          void btn.offsetWidth;
          btn.classList.add("lang-pop");
        }

        currentLang = lang;
        localStorage.setItem(STORAGE_KEYS.lang, currentLang);
        applyTranslations();
        loadReviews();

        if (langSwitcher) {
          window.setTimeout(() => {
            langSwitcher.classList.remove("is-switching");
          }, 280);
        }
      });
    });
  }

  function initMenu() {
    if (!burger || !nav) return;

    burger.addEventListener("click", () => {
      const expanded = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
      body.classList.toggle("menu-open");
    });

    nav.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        body.classList.remove("menu-open");
      });
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll("a[href^='#']").forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      });
    });
  }

  function initParallax() {
    if (reduceMotion || !heroBg) return;

    let rafId = 0;
    const update = () => {
      const offset = Math.max(0, window.scrollY * 0.28);
      heroBg.style.backgroundPosition = "center calc(30% + " + offset + "px)";
      rafId = 0;
    };

    window.addEventListener("scroll", () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  function initRevealOnScroll() {
    const revealNodes = [...document.querySelectorAll(".reveal")];
    if (!revealNodes.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: "0px 0px -2% 0px" });

    revealNodes.forEach((node) => observer.observe(node));
  }

  function openLightbox(src, alt) {
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightboxCaption.textContent = alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxClose.focus();
    body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
    body.style.overflow = "";
  }

  function initLightbox() {
    portfolioButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.lightboxSrc;
        const alt = btn.dataset.lightboxAlt || "Portfolio image";
        if (src) openLightbox(src, alt);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  function getStaticReviews() {
    return [
      {
        author_name: "Marco D.",
        rating: 5,
        relative_time_description: "2 weeks ago",
        text: currentLang === "ru"
          ? "Отличный фейд и идеальный контур бороды."
          : currentLang === "sk"
            ? "Perfektny fade a presny obrys brady."
            : "Outstanding fade and perfect beard outline."
      },
      {
        author_name: "Kristina V.",
        rating: 5,
        relative_time_description: "1 month ago",
        text: currentLang === "ru"
          ? "Очень уютная атмосфера и стабильное качество."
          : currentLang === "sk"
            ? "Skvela atmosfera a stabilna kvalita pri kazdej navsteve."
            : "Great atmosphere and consistently high quality."
      },
      {
        author_name: "Bence T.",
        rating: 4,
        relative_time_description: "1 month ago",
        text: currentLang === "ru"
          ? "Быстро, чисто и именно так, как просил."
          : currentLang === "sk"
            ? "Rychla, cista praca presne podla poziadavky."
            : "Fast, clean work exactly as requested."
      }
    ];
  }

  function renderReviews(reviews) {
    reviewsList.innerHTML = "";
    reviews.slice(0, 6).forEach((review) => {
      const card = document.createElement("article");
      card.className = "review-card reveal visible";

      const stars = "★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)));
      const author = review.author_name || "Guest";
      const time = review.relative_time_description || "";
      const text = review.text || "";

      const meta = document.createElement("div");
      meta.className = "review-meta";
      
      const strong = document.createElement("strong");
      strong.textContent = author;
      
      const starsSpan = document.createElement("span");
      starsSpan.className = "stars";
      starsSpan.setAttribute("aria-label", (review.rating || 5) + " out of 5");
      starsSpan.textContent = stars;
      
      meta.append(strong, starsSpan);
      
      const p = document.createElement("p");
      p.textContent = text;
      
      const small = document.createElement("small");
      small.textContent = time;
      
      card.append(meta, p, small);

      reviewsList.appendChild(card);
    });
  }

  async function fetchGoogleReviews() {
    if (REVIEWS_PROXY_ENDPOINT) {
      const response = await fetch(REVIEWS_PROXY_ENDPOINT, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Proxy endpoint failed");
      const data = await response.json();
      return data.reviews || [];
    }

    if (!GOOGLE_PLACES_API_KEY || !GOOGLE_PLACE_ID) {
      throw new Error("Google review credentials are missing");
    }

    const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
    url.searchParams.set("place_id", GOOGLE_PLACE_ID);
    url.searchParams.set("fields", "reviews");
    url.searchParams.set("key", GOOGLE_PLACES_API_KEY);

    const response = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Google endpoint request failed");
    const data = await response.json();
    return data.result?.reviews || [];
  }

  async function loadReviews() {
    reviewsStatus.textContent = t("reviews.loading");

    // Reserve content space immediately so booking/footer do not jump on async load.
    if (!reviewsList.children.length) {
      renderReviews(getStaticReviews());
    }

    try {
      const apiReviews = await fetchGoogleReviews();
      if (!Array.isArray(apiReviews) || !apiReviews.length) throw new Error("No reviews from API");
      renderReviews(apiReviews);
      reviewsStatus.textContent = t("reviews.api");
    } catch (error) {
      renderReviews(getStaticReviews());
      reviewsStatus.textContent = t("reviews.fallback");
    }
  }

  function inferCountryCodeLength(digits) {
    if (digits.startsWith("36")) return 2;
    if (digits.startsWith("7") || digits.startsWith("1")) return 1;
    if (digits.length <= 11) return 1;
    if (digits.length <= 12) return 2;
    return 3;
  }

  function formatPhoneValue(rawValue) {
    const digits = rawValue.replace(/\D/g, "").slice(0, 15);
    if (!digits) return "";

    const ccLen = inferCountryCodeLength(digits);
    const country = digits.slice(0, ccLen);
    const local = digits.slice(ccLen, ccLen + 10);

    let formatted = "+" + country;
    if (!local) return formatted;

    if (local.length <= 3) return formatted + " (" + local;
    if (local.length <= 6) return formatted + " (" + local.slice(0, 3) + ") " + local.slice(3);
    if (local.length <= 8) return formatted + " (" + local.slice(0, 3) + ") " + local.slice(3, 6) + "-" + local.slice(6);
    return formatted + " (" + local.slice(0, 3) + ") " + local.slice(3, 6) + "-" + local.slice(6, 8) + "-" + local.slice(8, 10);
  }

  function extractDigits(value) {
    return value.replace(/\D/g, "");
  }

  function toggleDetailedFields(isQuick) {
    detailedFields.hidden = isQuick;
    detailedFields.querySelectorAll("input, select, textarea").forEach((field) => {
      field.disabled = isQuick;
    });

    if (serviceSelect) {
      serviceSelect.disabled = isQuick;
      serviceSelect.required = !isQuick;
      if (isQuick) serviceSelect.value = "";
    }

    if (serviceRow) {
      serviceRow.hidden = isQuick;
    }
  }

  function setFormMessage(type, text) {
    formMessage.textContent = text;
    formMessage.classList.remove("success", "error");
    if (type) formMessage.classList.add(type);
  }

  function updateSubmitState() {
    const hasName = String(nameInput?.value || "").trim().length >= 2;
    const hasPhone = extractDigits(String(phoneInput?.value || "")).length >= 10;
    const hasConsent = Boolean(consentInput?.checked);
    submitBtn.disabled = !(hasName && hasPhone && hasConsent);
  }

  function validateForm(formData) {
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "");
    const consent = bookingForm.querySelector("#consent").checked;

    if (!name) return tValidation("nameRequired");
    if (name.length < 2) return tValidation("nameShort");

    if (!phone) return tValidation("phoneRequired");
    if (extractDigits(phone).length < 10) return tValidation("phoneInvalid");

    if (!quickBooking.checked && !service) return tValidation("serviceRequired");
    if (!consent) return tValidation("consentRequired");

    return "";
  }

  async function submitBooking(formData) {
    const endpoint = bookingForm.getAttribute("action") || "/api/booking";
    const payload = new URLSearchParams();
    formData.forEach((value, key) => {
      payload.append(key, value);
    });
    payload.set("lang", currentLang);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
      },
      body: payload.toString()
    });

    if (!response.ok) {
      throw new Error("Booking failed: " + response.status);
    }
  }

  function initBookingForm() {
    toggleDetailedFields(false);
    updateSubmitState();

    quickBooking.addEventListener("change", () => {
      toggleDetailedFields(quickBooking.checked);
      updateSubmitState();
    });

    phoneInput.addEventListener("input", () => {
      const start = phoneInput.selectionStart;
      const previousLength = phoneInput.value.length;
      phoneInput.value = formatPhoneValue(phoneInput.value);
      const diff = phoneInput.value.length - previousLength;
      const nextPosition = Math.max(0, (start || 0) + diff);
      phoneInput.setSelectionRange(nextPosition, nextPosition);
      updateSubmitState();
    });

    nameInput.addEventListener("input", updateSubmitState);
    consentInput.addEventListener("change", updateSubmitState);

    bookingForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      setFormMessage("", "");

      const formData = new FormData(bookingForm);
      const errorMessage = validateForm(formData);
      if (errorMessage) {
        setFormMessage("error", errorMessage);
        return;
      }

      submitBtn.disabled = true;
      const submitInitialText = submitBtn.textContent;
      submitBtn.textContent = tValidation("loading");

      try {
        await submitBooking(formData);
        bookingForm.reset();
        toggleDetailedFields(false);
        updateSubmitState();
        setFormMessage("success", tValidation("success"));
      } catch (error) {
        setFormMessage("error", tValidation("submitError"));
      } finally {
        updateSubmitState();
        submitBtn.textContent = submitInitialText;
      }
    });
  }

  function initMobileBookingCta() {
    if (!mobileBookCta) return;

    const refresh = () => {
      mobileBookCta.hidden = window.innerWidth >= 1024;
    };

    window.addEventListener("resize", refresh);
    refresh();
  }

  function setYear() {
    const yearNode = document.getElementById("year");
    if (yearNode) yearNode.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initLanguages();
  initMenu();
  initSmoothAnchors();
  initParallax();
  initRevealOnScroll();
  initLightbox();
  initBookingForm();
  initMobileBookingCta();
  setYear();
  loadReviews();
})();
