const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

// GCF 3D cursor-following logo

document.addEventListener("DOMContentLoaded", () => {
  const logos = document.querySelectorAll(
    ".gcf-3d-logo, .gcf-brand-3d"
  );

  logos.forEach((container) => {
    const image = container.querySelector("img");

    if (!image) return;

    const maxRotation = container.classList.contains("gcf-brand-3d")
      ? 18
      : 25;

    container.addEventListener("pointermove", (event) => {
      const rect = container.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * maxRotation * 2;
      const rotateX = (0.5 - y) * maxRotation * 2;

      image.style.transition = "transform 50ms linear";
      image.style.transform = `
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.04)
      `;
    });

    container.addEventListener("pointerleave", () => {
      image.style.transition = "transform 500ms ease";
      image.style.transform =
        "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  });
});
