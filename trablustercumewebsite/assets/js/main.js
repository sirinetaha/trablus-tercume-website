/**
* Template Name: Gp
* Template URL: https://bootstrapmade.com/gp-free-multipurpose-html-bootstrap-template/
* Updated: Aug 15 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
// Toggle the compact dropdown open/close


"use strict";
  // Make this global
function setLanguage(lang) {
   //  1. Set language direction (RTL for Arabic)
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");
    // 2. Hero section
  const heroTitle = document.getElementById("hero-title");
  const heroSubtitle = document.getElementById("hero-subtitle");
  if (heroTitle) heroTitle.innerText = translations[lang].heroTitle;
  if (heroSubtitle) heroSubtitle.innerText = translations[lang].heroSubtitle;
//3. Navbar
  const navbarHome = document.querySelector('a[href="#hero"]');
  const navbarAbout = document.querySelector('a[href="#about"]');
  const navbarServices = document.querySelector('a[href="#services"]');
  const navbarContact = document.querySelector('a[href="#contact"]');
  const languageLabel = document.getElementById("language-label");

  if(navbarHome) navbarHome.innerText = translations[lang].navbar.home;
  if(navbarAbout) navbarAbout.innerText = translations[lang].navbar.about;
  if(navbarServices) navbarServices.innerText = translations[lang].navbar.services;
  if(navbarContact) navbarContact.innerText = translations[lang].navbar.contact;
  if(languageLabel) languageLabel.innerText = translations[lang].navbar.language;
//4. Update all [data-i18n] elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n").split('.');
    if(translations[lang][key[0]] && translations[lang][key[0]][key[1]]) {
      el.textContent = translations[lang][key[0]][key[1]];
    }
  });
  // Refresh clients slider when language changes (RTL fix)
if (typeof Swiper !== "undefined") {
  document.querySelectorAll("#clients .swiper").forEach(swiperEl => {
    if (swiperEl.swiper) swiperEl.swiper.update();
  });
}
//Update compact dropdown label
  const langMap = { en: "EN", tr: "TR", ar: "AR" };
  const currentLangBtn = document.getElementById("current-lang");
  if (currentLangBtn) {
    currentLangBtn.innerHTML = `${langMap[lang]} <i class="bi bi-chevron-down"></i>`;
  }
// Highlight the active language
document.querySelectorAll('.language-switcher a').forEach(link => {
  link.classList.remove('active-lang');
});
const activeLang = document.getElementById(`lang-${lang}`);
  if (activeLang) activeLang.classList.add('active-lang');

}

document.addEventListener("click", (e) => {
  const dropdown = document.querySelector(".lang-dropdown");
  if (dropdown && dropdown.contains(e.target)) {
    dropdown.classList.toggle("open");
  } else if (dropdown) {
    dropdown.classList.remove("open");
  }
});
// Remove URL hash on page load to prevent auto-scrolling
window.addEventListener("load", function() {
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
  }
});

// Ensure language dropdown is closed and default language is set on page load
window.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.querySelector(".lang-dropdown");
  if (dropdown) {
    dropdown.classList.remove("open"); // make sure it’s closed initially
  }

  // ✅ Set your default language
  setLanguage("en");
});






(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }
  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }



  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();