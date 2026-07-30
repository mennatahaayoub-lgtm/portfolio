/* =========================================================
   parallax.js — layered background depth (scroll + cursor)
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const layers = Array.from(document.querySelectorAll(".parallax-layer"));
  if (!layers.length) return;

  let mouseX = 0, mouseY = 0;   // -1 .. 1
  let scrollY = 0;
  let ticking = false;

  function onPointerMove(e) {
    const w = window.innerWidth, h = window.innerHeight;
    mouseX = (e.clientX / w) * 2 - 1;
    mouseY = (e.clientY / h) * 2 - 1;
    requestTick();
  }

  function onScroll() {
    scrollY = window.scrollY || window.pageYOffset;
    requestTick();
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  function update() {
    layers.forEach((layer) => {
      const depth = parseFloat(layer.dataset.depth || "0.03");
      const tx = mouseX * depth * 60;
      const ty = mouseY * depth * 60 + scrollY * depth * 0.4;
      layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    });
    ticking = false;
  }

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  update();

  // Subtle card tilt on hover (cursor interaction)
  const tiltEls = document.querySelectorAll(".project-card, .service-card, .skill-category, .contact-card");
  tiltEls.forEach((el) => {
    el.classList.add("tilt-target");
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tiltX", `${(px * 6).toFixed(2)}deg`);
      el.style.setProperty("--tiltY", `${(-py * 6).toFixed(2)}deg`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--tiltX", `0deg`);
      el.style.setProperty("--tiltY", `0deg`);
    });
  });
})();
