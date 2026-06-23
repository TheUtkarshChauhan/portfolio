"use client";

// Lenis v1.x sets overflow:hidden on <html>, which zeroes out window.scrollY
// and breaks Framer Motion's useScroll-based scroll animations.
// We disable Lenis and rely on native scroll so the canvas animation works correctly.
// Smooth wheel feel is preserved via CSS scroll-behavior on the html element.
export const useLenis = () => {};
