"use strict";

/* =========================================
   CAFE CLASSIQUE
   Luxury Interaction Engine
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     ELEMENTS
  ========================================= */

  const nav = document.querySelector(".nav");
  const progress = document.querySelector(".progress");

  /* =========================================
     NAVIGATION SCROLL EFFECT
  ========================================= */

  const updateNavigation = () => {

    if (!nav) return;

    if (window.scrollY > 60) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }

  };

  /* =========================================
     SCROLL PROGRESS
  ========================================= */

  const updateProgress = () => {

    if (!progress) return;

    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percentage =
      documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    progress.style.width = `${percentage}%`;

  };

  /* =========================================
     COMBINED SCROLL HANDLER
  ========================================= */

  let ticking = false;

  const onScroll = () => {

    if (!ticking) {

      window.requestAnimationFrame(() => {

        updateNavigation();
        updateProgress();

        ticking = false;

      });

      ticking = true;
    }

  };

  window.addEventListener(
    "scroll",
    onScroll,
    { passive: true }
  );

  updateNavigation();
  updateProgress();


  /* =========================================
     SCROLL REVEAL
  ========================================= */

  const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
  );

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        entry.target.classList.add("active");

        observer.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -50px 0px"
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  /* =========================================
     AUTOMATIC REVEAL
     For cards/sections that don't already
     have reveal classes
  ========================================= */

  const autoReveal = document.querySelectorAll(
    ".section-head, .menu-card, .gallery-card"
  );

  autoReveal.forEach((element, index) => {

    if (
      !element.classList.contains("reveal") &&
      !element.classList.contains("reveal-left") &&
      !element.classList.contains("reveal-right")
    ) {

      element.classList.add("reveal");

      element.style.transitionDelay =
        `${Math.min(index * 70, 350)}ms`;

      revealObserver.observe(element);
    }

  });


  /* =========================================
     SMOOTH ANCHOR SCROLL
  ========================================= */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId =
        link.getAttribute("href");

      if (
        !targetId ||
        targetId === "#"
      ) return;

      const target =
        document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      const navHeight =
        nav?.offsetHeight || 0;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        navHeight -
        15;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });

    });

  });


  /* =========================================
     PREMIUM CARD TILT
  ========================================= */

  const tiltCards = document.querySelectorAll(
    ".menu-card, .gallery-card"
  );

  const supportsHover =
    window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

  if (supportsHover) {

    tiltCards.forEach(card => {

      card.addEventListener(
        "mousemove",
        event => {

          const rect =
            card.getBoundingClientRect();

          const x =
            event.clientX - rect.left;

          const y =
            event.clientY - rect.top;

          const rotateX =
            ((y / rect.height) - 0.5) * -5;

          const rotateY =
            ((x / rect.width) - 0.5) * 5;

          card.style.transform =
            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

        }
      );

      card.addEventListener(
        "mouseleave",
        () => {

          card.style.transform = "";

        }
      );

    });

  }


  /* =========================================
     LUXURY CURSOR GLOW
  ========================================= */

  if (supportsHover) {

    const cursorGlow =
      document.createElement("div");

    cursorGlow.className =
      "cursor-glow";

    Object.assign(
      cursorGlow.style,
      {
        position: "fixed",
        width: "180px",
        height: "180px",
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: "9998",
        background:
          "radial-gradient(circle, rgba(181,138,74,.10), transparent 70%)",
        transform: "translate(-50%, -50%)",
        opacity: "0",
        transition: "opacity .3s ease"
      }
    );

    document.body.appendChild(cursorGlow);

    window.addEventListener(
      "mousemove",
      event => {

        cursorGlow.style.left =
          `${event.clientX}px`;

        cursorGlow.style.top =
          `${event.clientY}px`;

        cursorGlow.style.opacity = "1";

      },
      { passive: true }
    );

    document.addEventListener(
      "mouseleave",
      () => {
        cursorGlow.style.opacity = "0";
      }
    );

  }


  /* =========================================
     IMAGE LAZY LOADING
  ========================================= */

  document.querySelectorAll("img").forEach(image => {

    if (!image.hasAttribute("loading")) {
      image.setAttribute(
        "loading",
        "lazy"
      );
    }

    image.addEventListener(
      "load",
      () => {
        image.classList.add("loaded");
      },
      { once: true }
    );

  });


  /* =========================================
     PARALLAX HERO
  ========================================= */

  const hero =
    document.querySelector(".hero");

  if (
    hero &&
    supportsHover
  ) {

    window.addEventListener(
      "scroll",
      () => {

        const amount =
          Math.min(window.scrollY * 0.18, 100);

        hero.style.backgroundPosition =
          `center ${amount}px`;

      },
      { passive: true }
    );

  }


  /* =========================================
     MAGNETIC BUTTONS
  ========================================= */

  if (supportsHover) {

    const magneticButtons =
      document.querySelectorAll(
        ".nav-call, button"
      );

    magneticButtons.forEach(button => {

      button.addEventListener(
        "mousemove",
        event => {

          const rect =
            button.getBoundingClientRect();

          const x =
            event.clientX -
            rect.left -
            rect.width / 2;

          const y =
            event.clientY -
            rect.top -
            rect.height / 2;

          button.style.transform =
            `translate(
              ${x * .12}px,
              ${y * .12}px
            )`;

        }
      );

      button.addEventListener(
        "mouseleave",
        () => {

          button.style.transform = "";

        }
      );

    });

  }


  /* =========================================
     NUMBER COUNTER
     Use:
     <span data-counter="100">0</span>
  ========================================= */

  const counters =
    document.querySelectorAll(
      "[data-counter]"
    );

  const counterObserver =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const element =
            entry.target;

          const target =
            Number(
              element.dataset.counter
            );

          if (Number.isNaN(target)) return;

          const duration = 1500;

          const startTime =
            performance.now();

          const animate = currentTime => {

            const progress =
              Math.min(
                (currentTime - startTime) /
                duration,
                1
              );

            const eased =
              1 -
              Math.pow(
                1 - progress,
                3
              );

            element.textContent =
              Math.round(
                target * eased
              );

            if (progress < 1) {
              requestAnimationFrame(animate);
            }

          };

          requestAnimationFrame(animate);

          counterObserver.unobserve(element);

        });

      },
      {
        threshold: .6
      }
    );

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });


  /* =========================================
     PREVENT IMAGE DRAG
  ========================================= */

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener(
      "dragstart",
      event => event.preventDefault()
    );

  });


  /* =========================================
     PAGE READY
  ========================================= */

  document.documentElement.classList.add(
    "luxury-loaded"
  );

});