/* ============================================================
   PARVATI LAWNS — FORM HANDLER JAVASCRIPT
   File: js/form.js

   PURPOSE:
   Handles the submission of contact and booking forms.
   Intercepts the default HTML form submit (which would reload
   the page), shows a success toast notification instead, and
   resets all form fields.

   LOADED BY:
   • booking_form.html
   • contact.html

   HOW THE TOAST WORKS:
   • A small dark notification bar is created in JavaScript and
     injected into the bottom-right of the page.
   • On form submit it slides up and fades in with a success message.
   • After 3.5 seconds it automatically fades out and slides down.
   ============================================================ */


/* ============================================================
   BUILD THE TOAST NOTIFICATION ELEMENT
   — Created once in JS and injected into <body>.
   — Reused for every form submit on the page.
   ============================================================ */

const toast = document.createElement('div');
toast.id = 'formToast';
toast.style.cssText = `
    position:       fixed;
    bottom:         32px;
    right:          32px;
    z-index:        9998;
    background:     #1A1A1A;
    color:          #fff;
    padding:        16px 28px;
    border-radius:  50px;
    font-family:    'Jost', sans-serif;
    font-size:      0.88rem;
    letter-spacing: 0.5px;
    box-shadow:     0 8px 32px rgba(0, 0, 0, 0.25);
    border-left:    4px solid #C9A84C;
    opacity:        0;
    transform:      translateY(16px);
    transition:     opacity 0.4s ease, transform 0.4s ease;
    pointer-events: none;
`;

/* Add the toast element to the page */
document.body.appendChild(toast);


/* ============================================================
   showToast() HELPER FUNCTION
   — Sets the message, fades the toast in.
   — Automatically fades it out after 3.5 seconds.
   
   @param {string} message — the text to show in the toast
   ============================================================ */
function showToast(message) {
    toast.textContent     = message;

    /* Slide up and fade in */
    toast.style.opacity   = '1';
    toast.style.transform = 'translateY(0)';

    /* After 3.5s: slide down and fade out */
    setTimeout(() => {
        toast.style.opacity   = '0';
        toast.style.transform = 'translateY(16px)';
    }, 3500);
}


/* ============================================================
   FORM SUBMIT HANDLER
   — Attaches to every <form> element present on the page.
   — Prevents the default HTML form submission (no page reload).
   — Shows the success toast.
   — Resets all form fields back to their empty state.
   
   NOTE FOR DEVELOPERS:
   To connect a real backend (e.g. EmailJS, Formspree, or your
   own API), replace the showToast() call below with an async
   fetch() to your endpoint, and only show the toast after a
   successful response.
   ============================================================ */
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        /* Stop the browser from reloading the page */
        e.preventDefault();

        /* Show a success confirmation toast */
        showToast('✓  Thank you! We will get back to you within 24 hours.');

        /* Clear all input fields in the form */
        form.reset();
    });
});