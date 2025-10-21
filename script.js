(function () {
  "use strict";

  // LOADING SCREEN
  const loading = document.getElementById("loading");

  function hideLoading() {
    if (loading) {
      loading.classList.add("hidden");
    }
  }

  window.addEventListener("load", function () {
    setTimeout(hideLoading, 500);
  });

  // NAVBAR SCROLL EFFECT
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", function () {
    if (navbar) {
      if (window.pageYOffset > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });

  // MOBILE NAVIGATION TOGGLE
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navToggle.classList.toggle("active");
      navMenu.classList.toggle("active");
      document.body.style.overflow = navMenu.classList.contains("active")
        ? "hidden"
        : "";
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // SMOOTH SCROLLING FOR ANCHOR LINKS
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offsetTop = target.offsetTop - 75;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // HANDLE BACK/FORWARD NAVIGATION
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      hideLoading();
    }
  });

  // KEYBOARD NAVIGATION
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" || e.keyCode === 27) {
      if (navToggle && navMenu) {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
        document.body.style.overflow = "";
      }
    }
  });

  // SCROLL TO TOP BUTTON
  const scrollUpBtn = document.getElementById("scrollUpBtn");

  window.addEventListener("scroll", function () {
    if (scrollUpBtn) {
      if (
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
      ) {
        scrollUpBtn.style.display = "flex";
      } else {
        scrollUpBtn.style.display = "none";
      }
    }
  });

  if (scrollUpBtn) {
    scrollUpBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // CONSOLE MESSAGES
  console.log(
    "%c🚀 Dataset Lab",
    "font-size: 20px; font-weight: bold; color: #2563eb;"
  );
  console.log(
    "%cPreparing the World's Datasets for AI",
    "font-size: 14px; color: #7c3aed;"
  );

  // INITIALIZATION MESSAGE
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      console.log("✅ Dataset Lab initialized");
    });
  } else {
    console.log("✅ Dataset Lab initialized");
  }
})();
