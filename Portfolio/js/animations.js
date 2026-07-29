/* =========================================================
   animations.js — living background scenes + scroll reveals
   ========================================================= */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Scroll reveal via IntersectionObserver
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     2. Decorative scene generation (light + dark, both layers
        live in the DOM simultaneously; CSS fades whichever
        set doesn't match the active theme).
  --------------------------------------------------------- */
  if (reduceMotion) return;

  const far = document.getElementById("layerFar");
  const mid = document.getElementById("layerMid");
  const near = document.getElementById("layerNear");
  if (!far || !mid || !near) return;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function make(tag, className, styles) {
    const el = document.createElement("div");
    el.className = className;
    Object.assign(el.style, styles);
    return el;
  }

  // ---- Light mode: flowers (slow / far), petals (fast / near), butterflies (independent / mid), rays + sparks (far)
  const FLOWER_COUNT = 6;
  const PETAL_COUNT = 14;
  const BUTTERFLY_COUNT = 4;
  const RAY_COUNT = 4;
  const SPARK_COUNT = 10;

  for (let i = 0; i < FLOWER_COUNT; i++) {
    far.appendChild(make("div", "deco-flower", {
      left: `${rand(2, 92)}%`,
      top: `${rand(8, 88)}%`,
      animationDelay: `${rand(0, 6)}s`,
      transform: `scale(${rand(0.6, 1.2).toFixed(2)})`,
    }));
  }
  for (let i = 0; i < PETAL_COUNT; i++) {
    near.appendChild(make("div", "deco-petal", {
      left: `${rand(0, 100)}%`,
      animationDuration: `${rand(9, 18)}s`,
      animationDelay: `${rand(0, 12)}s`,
      opacity: rand(0.4, 0.9).toFixed(2),
    }));
  }
  for (let i = 0; i < BUTTERFLY_COUNT; i++) {
    mid.appendChild(make("div", "deco-butterfly", {
      left: `${rand(5, 90)}%`,
      top: `${rand(10, 80)}%`,
      animationDelay: `${rand(0, 5)}s`,
      animationDuration: `${rand(6, 10)}s`,
    }));
  }
  for (let i = 0; i < RAY_COUNT; i++) {
    far.appendChild(make("div", "deco-ray", {
      left: `${rand(5, 90)}%`,
      top: "-5%",
      animationDelay: `${rand(0, 6)}s`,
    }));
  }
  for (let i = 0; i < SPARK_COUNT; i++) {
    mid.appendChild(make("div", "deco-spark", {
      left: `${rand(0, 100)}%`,
      top: `${rand(0, 100)}%`,
      animationDelay: `${rand(0, 4)}s`,
    }));
  }

  // ---- Dark mode: stars (slow / far), clouds (independent / mid), fireflies (near), moon (far)
  const STAR_COUNT = 60;
  const CLOUD_COUNT = 5;
  const FIREFLY_COUNT = 10;

  for (let i = 0; i < STAR_COUNT; i++) {
    const size = rand(1, 2.6);
    far.appendChild(make("div", "deco-star", {
      left: `${rand(0, 100)}%`,
      top: `${rand(0, 100)}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDelay: `${rand(0, 5)}s`,
      animationDuration: `${rand(2.5, 5)}s`,
    }));
  }
  for (let i = 0; i < CLOUD_COUNT; i++) {
    mid.appendChild(make("div", "deco-cloud", {
      top: `${rand(5, 70)}%`,
      animationDuration: `${rand(30, 55)}s`,
      animationDelay: `${rand(-30, 0)}s`,
    }));
  }
  for (let i = 0; i < FIREFLY_COUNT; i++) {
    near.appendChild(make("div", "deco-firefly", {
      left: `${rand(5, 95)}%`,
      top: `${rand(20, 90)}%`,
      animationDelay: `${rand(0, 8)}s`,
      animationDuration: `${rand(8, 13)}s`,
    }));
  }
  far.appendChild(make("div", "deco-moon", {}));

  // Occasional shooting stars
  function spawnShootingStar() {
    if (document.body.getAttribute("data-theme") !== "dark") return;
    const star = make("div", "deco-shooting-star", {
      left: `${rand(5, 60)}%`,
      top: `${rand(5, 35)}%`,
    });
    far.appendChild(star);
    window.setTimeout(() => star.remove(), 6200);
  }
  window.setInterval(spawnShootingStar, 9000);

  /* ---------------------------------------------------------
     3. Cursor-reactive micro depth on hero orb
  --------------------------------------------------------- */
  const orb = document.getElementById("profileOrb");
  if (orb) {
    window.addEventListener("pointermove", (e) => {
      const w = window.innerWidth, h = window.innerHeight;
      const x = (e.clientX / w - 0.5) * 10;
      const y = (e.clientY / h - 0.5) * 10;
      orb.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }, { passive: true });
  }
})();
