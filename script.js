const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
const sections = document.querySelectorAll(".page-section");
const triggerButtons = document.querySelectorAll("[data-target]");

// فتح وإغلاق قائمة الموبايل
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => {
  document.body.classList.remove("show-mobile-menu");
});

// التنقل السريع بين الواجهات الست عند الضغط على الشريط العلوي
triggerButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute("data-target");

    // 1. إظهار الواجهة المختارة فقط وإخفاء البقية
    sections.forEach((sec) => {
      sec.classList.remove("active");
      if (sec.id === targetId) {
        sec.classList.add("active");
      }
    });

    // 2. تمييز الرابط النشط في الشريط العلوي
    navLinks.forEach((link) => {
      link.classList.remove("active-link");
      if (link.getAttribute("data-target") === targetId) {
        link.classList.add("active-link");
      }
    });

    // 3. إغلاق قائمة الموبايل والعودة لأعلى الصفحة
    document.body.classList.remove("show-mobile-menu");
    window.scrollTo(0, 0);
  });
});

// سلايدر آراء العملاء (Testimonials)
const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  observer: true,
  observeParents: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});