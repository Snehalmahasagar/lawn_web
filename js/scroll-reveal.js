/* ============================================================
   PARVATI LAWNS — SCROLL REVEAL JAVASCRIPT
   File: js/scroll-reveal.js

   PURPOSE:
   Animates elements into view as the user scrolls down the page.
   This is a SHARED utility loaded by every HTML page.

   HOW TO USE:
   Add the class "reveal" to any HTML element you want to
   animate in when it enters the viewport:
     <div class="reveal">...</div>

   The CSS in base.css starts the element invisible and shifted
   down (opacity: 0; transform: translateY(36px)).
   When this script adds the "visible" class, the CSS
   transition plays the fade-up animation.

   STAGGERING:
   When a group of .reveal elements enter the viewport at the
   same time (e.g. a row of cards), each one gets a slightly
   longer delay (80ms per element, capped at 400ms) so they
   appear sequentially rather than all at once.
   ============================================================ */


/* ============================================================
   INTERSECTIONOBSERVER SETUP
   
   IntersectionObserver is a browser API that efficiently
   watches whether elements are visible in the viewport without
   needing a scroll event listener.

   Options used:
   • threshold: 0.10  → fire when 10% of the element is visible
   • rootMargin       → shrinks the detection zone 40px from the
                        bottom, so elements trigger slightly before
                        they reach the very bottom of the screen
   ============================================================ */

/* Select all elements that should animate in on scroll */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, index) => {

            /* Only act when the element has entered the viewport */
            if (entry.isIntersecting) {

                /* Staggered delay: 0ms, 80ms, 160ms ... up to 400ms max.
                   This makes card rows appear one after another, not all at once. */
                const delay = Math.min(index * 80, 400);

                setTimeout(() => {
                    /* Adding .visible triggers the CSS transition in base.css */
                    entry.target.classList.add('visible');
                }, delay);

                /* Stop watching this element — animation should fire only once */
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold:   0.10,               /* trigger at 10% visibility */
        rootMargin: '0px 0px -40px 0px'  /* 40px offset from bottom edge */
    }
);

/* Attach the observer to every .reveal element on the current page */
revealElements.forEach(el => revealObserver.observe(el));