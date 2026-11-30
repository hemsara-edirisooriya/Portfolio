  const canvas = document.getElementById("matrix-canvas");
  const ctx = canvas.getContext("2d");

  const characters = "01アイウエオカキクケコサシスセソ年に書かれた乱歩の最も有名な物語では、職人が自分で作った肘掛け椅子の中に隠れています。それは今でも、その椅子の中に隠れる最良の方法です";
  const fontSize = 17;

  let columns;
  let drops;

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    columns = Math.ceil(window.innerWidth / fontSize);

    drops = Array.from(
      { length: columns },
      () => Math.random() * -50
    );
  }

  function drawMatrix() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.fillStyle = "rgba(2, 4, 13, 0.08)";
    ctx.fillRect(0, 0, width, height);

    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < columns; i++) {
      const char = characters[
        Math.floor(Math.random() * characters.length)
      ];

      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillStyle = "#00d9ff";
      ctx.fillText(char, x, y);

      if (y > height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i] += 0.5;
    }

    requestAnimationFrame(drawMatrix);
  }

  resizeCanvas();
  drawMatrix();

  window.addEventListener("resize", resizeCanvas);

// About Section Scroll Animation
const aboutSection = document.querySelector("#about");
const horizontalSections = document.querySelectorAll(
  "#about ~ .scroll-reveal-horizontal"
);
if (aboutSection || horizontalSections.length) {
  const header = document.querySelector(".site-header");
  let scrollAnimationFrame = 0;

  function getScrollProgress(section, headerBottom) {
    const sectionTop = section.getBoundingClientRect().top;
    const travelDistance = Math.max(1, window.innerHeight - headerBottom);
    return Math.min(
      1,
      Math.max(0, (window.innerHeight - sectionTop) / travelDistance)
    );
  }

  function updateScrollAnimations() {
    if (scrollAnimationFrame) return;

    scrollAnimationFrame = requestAnimationFrame(() => {
      scrollAnimationFrame = 0;
      const headerBottom = header ? header.getBoundingClientRect().bottom : 0;

      if (aboutSection) {
        const progress = getScrollProgress(aboutSection, headerBottom);
        aboutSection.style.setProperty("--about-scroll-y", `${-56 * (1 - progress)}px`);
        aboutSection.style.setProperty("--about-scroll-scale", `${0.92 + 0.08 * progress}`);
      }

      horizontalSections.forEach((section) => {
        const progress = getScrollProgress(section, headerBottom);
        section.style.setProperty("--section-scroll-x", `${72 * (1 - progress)}px`);
      });
    });
  }

  window.addEventListener("scroll", updateScrollAnimations, { passive: true });
  window.addEventListener("resize", updateScrollAnimations);
  updateScrollAnimations();
}