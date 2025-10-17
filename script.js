// ========================================
// DATASET LAB - JAVASCRIPT
// Pure Vanilla JS - No Frameworks
// ========================================

(function () {
  "use strict";

  // ========================================
  // LOADING SCREEN
  // ========================================
  const loading = document.getElementById("loading");

  function hideLoading() {
    if (loading) {
      loading.classList.add("hidden");
      setTimeout(() => {
        if (loading.parentNode) {
          loading.parentNode.removeChild(loading);
        }
      }, 500);
    }
  }

  // Hide loading when page is ready
  if (document.readyState === "complete") {
    hideLoading();
  } else {
    window.addEventListener("load", hideLoading);
  }

  // Fallback timeout
  setTimeout(hideLoading, 3000);

  // ========================================
  // MOBILE NAVIGATION TOGGLE
  // ========================================
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navToggle.classList.toggle("active");
      navMenu.classList.toggle("active");

      // Prevent body scroll when menu is open
      if (navMenu.classList.contains("active")) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }

  // ========================================
  // NAVBAR SCROLL BEHAVIOR
  // ========================================
  const navbar = document.getElementById("navbar");
  let lastScrollY = 0;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    if (navbar) {
      // Add scrolled class
      if (scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      // Auto-hide navbar on scroll down (only on mobile)
      if (window.innerWidth <= 768) {
        if (scrollY > 100) {
          if (scrollY > lastScrollY) {
            navbar.style.transform = "translateY(-100%)";
          } else {
            navbar.style.transform = "translateY(0)";
          }
        } else {
          navbar.style.transform = "translateY(0)";
        }
      } else {
        navbar.style.transform = "translateY(0)";
      }
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", updateNavbar);

  // ========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ========================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip if href is just "#"
      if (href === "#") {
        return;
      }

      e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const navbarHeight = navbar ? navbar.offsetHeight : 76;
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight -
          20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // ========================================
  // INTERSECTION OBSERVER FOR ANIMATIONS
  // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Stop observing once visible
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  const fadeElements = document.querySelectorAll(".fade-in");
  fadeElements.forEach(function (element) {
    observer.observe(element);
  });

  // ========================================
  // PERFORMANCE: DISCONNECT OBSERVER AFTER ALL ANIMATIONS
  // ========================================
  setTimeout(function () {
    const remainingElements = document.querySelectorAll(
      ".fade-in:not(.visible)"
    );
    if (remainingElements.length === 0) {
      observer.disconnect();
    }
  }, 5000);

  // ========================================
  // PREVENT FOUC (Flash of Unstyled Content)
  // ========================================
  document.documentElement.classList.add("js-enabled");

  // ========================================
  // HANDLE BACK/FORWARD NAVIGATION
  // ========================================
  window.addEventListener("pageshow", function (event) {
    // If page is loaded from cache, hide loading screen
    if (event.persisted) {
      hideLoading();
    }
  });

  // ========================================
  // PASSIVE EVENT LISTENERS FOR BETTER PERFORMANCE
  // ========================================
  const passiveIfSupported = (function () {
    let passive = false;
    try {
      const options = {
        get passive() {
          passive = true;
          return false;
        },
      };
      window.addEventListener("test", null, options);
      window.removeEventListener("test", null, options);
    } catch (err) {
      passive = false;
    }
    return passive ? { passive: true } : false;
  })();

  // ========================================
  // ACCESSIBILITY: KEYBOARD NAVIGATION
  // ========================================
  document.addEventListener("keydown", function (e) {
    // Close mobile menu on Escape key
    if (e.key === "Escape" || e.keyCode === 27) {
      if (navToggle && navMenu) {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      }
    }
  });

  // ========================================
  // LAZY LOAD IMAGES (if needed in future)
  // ========================================
  if ("loading" in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(function (img) {
      img.src = img.dataset.src || img.src;
    });
  } else {
    // Fallback for browsers that don't support native lazy loading
    const lazyImages = document.querySelectorAll("img[data-src]");

    const imageObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          imageObserver.unobserve(img);
        }
      });
    });

    lazyImages.forEach(function (img) {
      imageObserver.observe(img);
    });
  }

  // ========================================
  // CONSOLE MESSAGE (Optional - Remove in production)
  // ========================================
  console.log(
    "%c🚀 Dataset Lab",
    "font-size: 20px; font-weight: bold; color: #00B8A9;"
  );
  console.log(
    "%cPreparing the World's Datasets for AI",
    "font-size: 14px; color: #6C5CE7;"
  );

  // ========================================
  // INIT: Run on DOMContentLoaded
  // ========================================
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      console.log("Dataset Lab initialized");
    });
  } else {
    console.log("Dataset Lab initialized");
  }
})();

// Show button after scrolling down 100px
window.onscroll = function () {
  const btn = document.getElementById("scrollUpBtn");
  if (
    document.body.scrollTop > 100 ||
    document.documentElement.scrollTop > 100
  ) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Scroll to top when button is clicked
// Show button after scrolling down 100px
window.onscroll = function () {
  const btn = document.getElementById("scrollUpBtn");
  if (
    document.body.scrollTop > 100 ||
    document.documentElement.scrollTop > 100
  ) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Scroll to top when button is clicked
document.getElementById("scrollUpBtn").onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
