document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================
     ACTIVE NAV LINK
  ========================= */
  const navLinks = document.querySelectorAll("nav a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  /* =========================
     NAVBAR SCROLL EFFECT
  ========================= */
  const navbar = document.querySelector(".navbar");

  const handleNavbarScroll = () => {
    if (!navbar) return;

    if (window.scrollY > 30) {
      navbar.style.background = "rgba(255, 255, 255, 0.14)";
      navbar.style.borderColor = "rgba(255, 255, 255, 0.22)";
      navbar.style.boxShadow = "0 18px 40px rgba(0, 0, 0, 0.26)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.10)";
      navbar.style.borderColor = "rgba(255, 255, 255, 0.16)";
      navbar.style.boxShadow = "0 20px 45px rgba(0, 0, 0, 0.28)";
    }
  };

  handleNavbarScroll();
  window.addEventListener("scroll", handleNavbarScroll);

  /* =========================
     SCROLL REVEAL
  ========================= */
  const revealItems = document.querySelectorAll(
    ".feature-card, .collection-card, .card, .contact-box, .section-title, .section-subtitle"
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealItems.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(28px)";
      item.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    });
  }

  /* =========================
     HERO BACKGROUND SLIDESHOW
  ========================= */
  const hero = document.querySelector(".hero");

  const heroImages = [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80"
  ];

  let heroIndex = 0;

  const applyHeroBackground = (imageUrl) => {
    if (!hero) return;

    hero.style.background = `
      linear-gradient(rgba(10, 10, 18, 0.45), rgba(10, 10, 18, 0.45)),
      url("${imageUrl}") center/cover no-repeat
    `;
  };

  if (hero) {
    applyHeroBackground(heroImages[heroIndex]);

    if (!prefersReducedMotion) {
      setInterval(() => {
        hero.style.transition = "background 0.8s ease-in-out";
        heroIndex = (heroIndex + 1) % heroImages.length;
        applyHeroBackground(heroImages[heroIndex]);
      }, 5000);
    }
  }

  /* =========================
     WHATSAPP BUTTON PULSE
  ========================= */
  const waFloat = document.querySelector(".waFloat");

  if (waFloat && !prefersReducedMotion) {
    let pulseUp = true;

    setInterval(() => {
      waFloat.style.transform = pulseUp ? "scale(1.04)" : "scale(1)";
      pulseUp = !pulseUp;
    }, 1200);

    waFloat.addEventListener("mouseenter", () => {
      waFloat.style.transform = "translateY(-4px) scale(1.03)";
    });

    waFloat.addEventListener("mouseleave", () => {
      waFloat.style.transform = "scale(1)";
    });
  }

  /* =========================
     COLLECTION CARD KEYBOARD ACCESS
  ========================= */
  const cards = document.querySelectorAll(".collection-card");

  cards.forEach((card) => {
    card.setAttribute("tabindex", "0");

    card.addEventListener("focus", () => {
      card.style.transform = "translateY(-8px)";
      card.style.boxShadow = "0 26px 44px rgba(0, 0, 0, 0.25)";
    });

    card.addEventListener("blur", () => {
      card.style.transform = "translateY(0)";
      card.style.boxShadow = "";
    });
  });
});