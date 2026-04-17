const revealItems = document.querySelectorAll(".reveal");
const scrollAura = document.querySelector(".scroll-aura");
const mouseBubbles = Array.from(document.querySelectorAll(".mouse-bubble"));
document.body.classList.add("is-ready");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 110}ms`;
  observer.observe(item);
});

const updateScrollAura = () => {
  if (!scrollAura) return;

  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? scrollTop / maxScroll : 0;
  const progress = `${Math.max(0, Math.min(100, ratio * 100))}%`;

  scrollAura.style.setProperty("--scroll-progress", progress);
  scrollAura.style.setProperty("--scroll-ratio", ratio.toString());
};

updateScrollAura();
window.addEventListener("scroll", updateScrollAura, { passive: true });
window.addEventListener("resize", updateScrollAura);

if (mouseBubbles.length > 0) {
  const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35 };
  const targets = [
    { x: pointer.x, y: pointer.y },
    { x: pointer.x, y: pointer.y },
    { x: pointer.x, y: pointer.y },
  ];
  const offsets = [
    { x: -40, y: -38 },
    { x: 24, y: 16 },
    { x: 58, y: -18 },
  ];
  const speeds = [0.14, 0.11, 0.09];

  const handlePointerMove = (event) => {
    const { clientX, clientY } = event;
    pointer.x = clientX;
    pointer.y = clientY;

    targets[0].x = clientX + offsets[0].x;
    targets[0].y = clientY + offsets[0].y;
    targets[1].x = clientX + offsets[1].x;
    targets[1].y = clientY + offsets[1].y;
    targets[2].x = clientX + offsets[2].x;
    targets[2].y = clientY + offsets[2].y;
  };

  const animateBubbles = () => {
    mouseBubbles.forEach((bubble, index) => {
      const currentX = parseFloat(bubble.dataset.x || `${targets[index].x}`);
      const currentY = parseFloat(bubble.dataset.y || `${targets[index].y}`);
      const nextX = currentX + (targets[index].x - currentX) * speeds[index];
      const nextY = currentY + (targets[index].y - currentY) * speeds[index];

      bubble.dataset.x = `${nextX}`;
      bubble.dataset.y = `${nextY}`;
      bubble.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
    });

    window.requestAnimationFrame(animateBubbles);
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.requestAnimationFrame(animateBubbles);
}
