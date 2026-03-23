/* ============================================================
   PARVATI LAWNS — GALLERY LIGHTBOX JAVASCRIPT
   File: js/gallery.js

   PURPOSE:
   Adds a full-screen lightbox image viewer to gallery.html.
   When the user clicks a gallery tile, the image opens in an
   overlay at full size.

   LOADED BY: gallery.html only

   WAYS TO CLOSE THE LIGHTBOX:
   • Click the × button (top-right)
   • Click anywhere on the dark overlay background
   • Press the Escape key on the keyboard
   ============================================================ */


/* ============================================================
   GUARD CLAUSE
   — Only run lightbox code if .gallery-item elements exist
     on this page. Prevents errors if this script is ever
     accidentally included on a non-gallery page.
   ============================================================ */
const galleryItems = document.querySelectorAll('.gallery-item');

if (galleryItems.length > 0) {

    /* ============================================================
       BUILD THE LIGHTBOX DOM ELEMENTS
       We create the lightbox in JavaScript so gallery.html
       stays clean and doesn't need extra markup.
       Structure created:
         #lightbox  (full-screen dark overlay)
         ├── <img>  (the enlarged image)
         └── <button> ✕ (close button, top-right)
       ============================================================ */

    /* Full-screen overlay — hidden by default (display: none) */
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
        display:         none;
        position:        fixed;
        inset:           0;
        z-index:         9999;
        background:      rgba(0, 0, 0, 0.92);
        align-items:     center;
        justify-content: center;
        cursor:          zoom-out;
    `;

    /* The enlarged image inside the lightbox */
    const lightboxImg = document.createElement('img');
    lightboxImg.alt = 'Enlarged gallery image';
    lightboxImg.style.cssText = `
        max-width:     90vw;
        max-height:    88vh;
        border-radius: 8px;
        box-shadow:    0 20px 60px rgba(0, 0, 0, 0.6);
        cursor:        default;
        object-fit:    contain;
    `;

    /* Close × button in the top-right corner of the overlay */
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', 'Close lightbox');
    closeBtn.style.cssText = `
        position:    absolute;
        top:         20px;
        right:       28px;
        background:  none;
        border:      none;
        color:       #fff;
        font-size:   2.8rem;
        cursor:      pointer;
        line-height: 1;
        opacity:     0.75;
        transition:  opacity 0.2s;
    `;

    /* Highlight close button on hover */
    closeBtn.addEventListener('mouseover', () => closeBtn.style.opacity = '1');
    closeBtn.addEventListener('mouseout',  () => closeBtn.style.opacity = '0.75');

    /* Inject fade-in keyframe animation for when lightbox opens */
    const lbStyle = document.createElement('style');
    lbStyle.textContent = `
        @keyframes lbFadeIn {
            from { opacity: 0; }
            to   { opacity: 1; }
        }
    `;
    document.head.appendChild(lbStyle);

    /* Assemble the lightbox and add it to the page body */
    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    document.body.appendChild(lightbox);


    /* ============================================================
       OPEN LIGHTBOX
       — Called when the user clicks a gallery tile.
       — Sets the <img> src to the full image, shows the overlay,
         and locks the page scroll so background doesn't scroll.
       ============================================================ */
    function openLightbox(src) {
        lightboxImg.src              = src;
        lightbox.style.display       = 'flex';      /* flex centres the image */
        lightbox.style.animation     = 'lbFadeIn 0.3s ease';
        document.body.style.overflow = 'hidden';    /* prevent background scroll */
    }

    /* Attach click listener to every gallery tile */
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            openLightbox(imgSrc);
        });

        /* Keyboard accessibility: open on Enter or Space key press */
        item.setAttribute('tabindex', '0');
        item.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });


    /* ============================================================
       CLOSE LIGHTBOX
       — Hides the overlay, clears the image src, restores scroll.
       ============================================================ */
    function closeLightbox() {
        lightbox.style.display       = 'none';
        lightboxImg.src              = ''; /* free memory */
        document.body.style.overflow = ''; /* restore scroll */
    }

    /* Close when clicking the dark overlay background */
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    /* Close when clicking the × button */
    closeBtn.addEventListener('click', closeLightbox);

    /* Close on Escape key */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    /* Clicking the image itself should NOT close the lightbox */
    lightboxImg.addEventListener('click', e => e.stopPropagation());

} /* end if (galleryItems.length > 0) */