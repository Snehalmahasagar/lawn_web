/* ============================================================
   PARVATI LAWNS — NAVBAR JAVASCRIPT
   File: js/navbar.js

   PURPOSE:
   Handles the two interactive behaviours of the navigation bar
   that are SHARED across every page of the site.

   LOADED BY: every HTML page (index, services, gallery,
              packages, booking_form, contact)

   WHAT THIS FILE DOES:
   1. Navbar Scroll Effect   — switches navbar from transparent
                               to solid dark background when the
                               user scrolls past 50px.
   2. Mobile Hamburger Menu  — toggles the nav drawer open/closed
                               when the ☰ icon is clicked.
   3. Active Link Highlight  — reads the current page filename
                               and marks the matching nav link
                               gold, so you don't hardcode it
                               in every HTML file.
   ============================================================ */


/* ============================================================
   1. NAVBAR SCROLL EFFECT
   
   HOW IT WORKS:
   • The navbar starts with no background (transparent), so the
     hero image or page banner shows through it.
   • A scroll event listener watches window.scrollY.
   • When the user scrolls more than 50px down, the CSS class
     .scrolled is added to the <nav> element.
   • In base.css, .navbar.scrolled sets a solid dark frosted-
     glass background (rgba + backdrop-filter: blur).
   • When the user scrolls back to the top, .scrolled is removed
     and the navbar becomes transparent again.
   ============================================================ */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');    /* go solid */
    } else {
        navbar.classList.remove('scrolled'); /* go transparent */
    }
});


/* ============================================================
   2. MOBILE HAMBURGER MENU TOGGLE
   
   HOW IT WORKS:
   • On mobile, the nav links list is hidden off-screen above
     the viewport using transform: translateY(-110%) in base.css.
   • Clicking the .menu-toggle (☰) div calls classList.toggle('open')
     on the #navLinks <ul>.
   • When .open is present, base.css transitions the list into
     view (transform: translateY(0), opacity: 1).
   • The hamburger icon switches between ☰ and ✕ to give
     clear open/close feedback to the user.
   • Clicking any nav link automatically closes the drawer,
     so the menu doesn't stay open after navigation.
   ============================================================ */

const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

/* Toggle the menu open or closed when the hamburger is clicked */
menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    /* ☰ when closed → ✕ when open */
    menuToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
});

/* Close the drawer when any nav link is clicked */
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.innerHTML = '&#9776;'; /* reset icon to ☰ */
    });
});


/* ============================================================
   3. ACTIVE NAV LINK HIGHLIGHT
   
   HOW IT WORKS:
   • Reads the last segment of the current URL path.
     e.g. "/parvati-lawns/services.html" → "services.html"
   • Falls back to "index.html" if the path ends with "/" or
     is empty (i.e. the site root / home page).
   • Loops through every nav link and adds the .active CSS
     class to the one whose href matches the current filename.
   • base.css styles .nav-links a.active with gold colour.
   
   BENEFIT FOR THE TEAM:
   You never need to hardcode the active state in HTML.
   Just link this script and it auto-highlights the right link.
   ============================================================ */

/* Get just the filename from the current URL */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-links a').forEach(link => {
    /* Compare each link's href to the current page filename */
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active'); /* highlighted in gold by base.css */
    }
});