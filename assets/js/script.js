'use strict';

/**
 * Navbar toggle
 */
const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);

// ✅ Close mobile menu when any nav link is clicked
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    overlay.classList.remove("active");
  });
});

/**
 * Header sticky & Go to top button
 */
const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});
function showAccommodationSection() {
  const section = document.getElementById('morePackages');
  if (section && !section.classList.contains('show')) {
    section.classList.add('show');
  }
}
function showTourTypesSection() {
  const section = document.getElementById('tourTypes');
  if (section && !section.classList.contains('show')) {
    section.classList.add('show');
  }
}
function showPopularDestinations() {
  const section = document.getElementById('popularDestinations');
  if (section && !section.classList.contains('show')) {
    section.classList.add('show');
  }
}
function showFlightDestinations() {
    const section = document.getElementById('flightDestinations');
    if (section && !section.classList.contains('show')) {
      section.classList.add('show');
    }
  }