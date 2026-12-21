"use strict";

(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (reducedMotion || !finePointer) {
    return;
  }

  let rafId = 0;
  let nextX = 50;
  let nextY = 38;

  const commit = () => {
    rafId = 0;
    document.documentElement.style.setProperty("--mx", `${nextX.toFixed(2)}%`);
    document.documentElement.style.setProperty("--my", `${nextY.toFixed(2)}%`);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (!window.innerWidth || !window.innerHeight) return;
      nextX = (event.clientX / window.innerWidth) * 100;
      nextY = (event.clientY / window.innerHeight) * 100;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    },
    { passive: true }
  );
})();
