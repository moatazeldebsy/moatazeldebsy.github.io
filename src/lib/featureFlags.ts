/**
 * Site-wide visibility flags. Flip to true to bring a section back.
 */

// CV download in the navbar and hero. The file is public/Moataz_Eldebsy_CV.pdf.
export const SHOW_CV_DOWNLOAD = true;

// "Subscribe on Substack" buttons are temporarily hidden everywhere (requested Dec 2026).
export const SHOW_SUBSTACK_CTA = false;

/**
 * Shows all offers on /work-with-me. When turning it on, also update the number
 * of offers in e2e/site.spec.ts and the texts in pageMeta.ts and make-share-images.mjs.
 */
export const SHOW_PAID_OFFERS = false;
