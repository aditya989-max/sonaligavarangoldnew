document.addEventListener("DOMContentLoaded", () => {
  setupPageLoader();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupMobileMenu();
  setupHeroSlider();
  setupTestimonials();
  setupScrollAnimations();
  setupCounterAnimations();
  setupSmoothScroll();
  setupContactForm();
});

function setupPageLoader() {
  const loader = document.getElementById("pageLoader");
  const lottieContainer = document.getElementById("pageLoaderLottie");
  if (!loader || !lottieContainer) return;

  document.body.classList.add("is-loading");

  let hideTriggered = false;

  const hideLoader = () => {
    if (hideTriggered) return;
    hideTriggered = true;
    loader.classList.add("is-hidden");
    document.body.classList.remove("is-loading");

    window.setTimeout(() => {
      loader.remove();
    }, 520);
  };

  const startFallbackHide = () => {
    window.setTimeout(hideLoader, 2300);
  };

  if (window.lottie && typeof window.lottie.loadAnimation === "function") {
    lottieContainer.classList.add("has-lottie");

    const animation = window.lottie.loadAnimation({
      container: lottieContainer,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "assets/loading.json",
      rendererSettings: {
        preserveAspectRatio: "xMidYMid meet",
      },
    });

    animation.addEventListener("DOMLoaded", () => {
      window.setTimeout(hideLoader, 2200);
    });

    animation.addEventListener("data_failed", () => {
      lottieContainer.classList.remove("has-lottie");
      startFallbackHide();
    });
  } else {
    startFallbackHide();
  }

  window.addEventListener("load", () => {
    window.setTimeout(hideLoader, 900);
  });
}

function setupMobileMenu() {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    const icon = menuToggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    });
  });
}

function setupHeroSlider() {
  const textSlides = document.querySelectorAll(".hero-text-slide");
  const imgSlides = document.querySelectorAll(".hero-img-slide");
  const totalSlides = Math.min(textSlides.length, imgSlides.length);
  if (totalSlides <= 1) return;

  textSlides.forEach((slide, index) => {
    slide.classList.toggle("active", index === 0);
  });

  imgSlides.forEach((slide, index) => {
    slide.classList.toggle("active", index === 0);
    slide.style.willChange = "opacity, transform";
  });

  let currentIndex = 0;
  const rotate = () => {
    textSlides[currentIndex].classList.remove("active");
    imgSlides[currentIndex].classList.remove("active");

    currentIndex = (currentIndex + 1) % totalSlides;

    textSlides[currentIndex].classList.add("active");
    imgSlides[currentIndex].classList.add("active");
  };

  let timer = setInterval(rotate, 3200);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(timer);
      return;
    }
    clearInterval(timer);
    timer = setInterval(rotate, 3200);
  });
}

function setupTestimonials() {
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  if (!slides.length || !prevBtn || !nextBtn) return;

  let currentSlide = 0;
  let timer;

  const goToSlide = (nextIndex) => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (nextIndex + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  const startAuto = () => {
    timer = setInterval(nextSlide, 4500);
  };

  const resetAuto = () => {
    clearInterval(timer);
    startAuto();
  };

  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetAuto();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetAuto();
  });

  startAuto();
}

function setupScrollAnimations() {
  const revealElements = document.querySelectorAll(".fade-element");
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -30px 0px",
    },
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupCounterAnimations() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  const animateCounter = (counter) => {
    const target = Number(counter.getAttribute("data-target") || "0");
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = String(value);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupSmoothScroll() {
  const header = document.querySelector(".site-header");
  const anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href") || "";
      if (href === "#" || href.length < 2) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const headerOffset = header ? header.offsetHeight : 0;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

function setupContactForm() {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector("button[type='submit']");
    if (!submitButton) return;

    const originalText = submitButton.textContent;
    submitButton.textContent = "Message Sent";
    submitButton.setAttribute("disabled", "true");
    contactForm.reset();

    setTimeout(() => {
      submitButton.textContent = originalText;
      submitButton.removeAttribute("disabled");
    }, 1800);
  });
}
