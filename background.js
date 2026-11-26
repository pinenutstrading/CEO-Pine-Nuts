const glow = document.querySelector(".ambient-glow");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;
let pointerX;
let pointerY;

function paintGlow() {
  frame = 0;
  glow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
}

function resetGlow() {
  cancelAnimationFrame(frame);
  frame = 0;
  glow.style.removeProperty("transform");
}

window.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;

  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!frame) frame = requestAnimationFrame(paintGlow);
}, { passive: true });

document.documentElement.addEventListener("pointerleave", resetGlow);
window.addEventListener("blur", resetGlow);
reducedMotion.addEventListener("change", resetGlow);
