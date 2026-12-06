(() => {
  const motion = window.BubblyMotion;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!motion || !Element.prototype.animate || reducedMotion.matches) return;

  const ease = [0.22, 1, 0.36, 1];
  const reveal = (element, distance, duration, delay = 0, startOpacity = 0.65) => {
    if (reducedMotion.matches || element.contains(document.activeElement)) return;

    motion.animate(element, {
      opacity: [startOpacity, 1],
      transform: [`translateY(${distance}px)`, "translateY(0px)"],
    }, { duration, delay, ease });
  };

  const brand = document.querySelector(".brand");
  if (brand) {
    motion.animate(brand, {
      opacity: [0.5, 1],
      transform: ["translateY(20px) scale(0.94)", "translateY(0px) scale(1)"],
    }, { duration: 0.55, ease });
  }

  const introItems = document.querySelectorAll(
    ".hero > :not(.brand), .page-intro .section > *, .checkout > h1, .checkout > .demo-note, #review",
  );
  introItems.forEach((element, index) => reveal(element, 14, 0.42, index * 0.065));

  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll(
      "main > .section > h2, main > .section > p, main > .section > a, .service-list > li, .contact-inner > *",
    );
    motion.inView(sections, (element) => {
      const siblings = Array.from(element.parentElement.children);
      const delay = Math.min(siblings.indexOf(element), 4) * 0.04;
      reveal(element, 14, 0.42, delay);
    }, { amount: 0.22 });
  }

  for (const button of document.querySelectorAll("a.booking")) {
    const arrow = button.querySelector("[aria-hidden]");
    if (!arrow) continue;

    button.addEventListener("pointerenter", (event) => {
      if (reducedMotion.matches || event.pointerType !== "mouse") return;

      motion.animate(arrow, {
        transform: ["translate(0px, 0px)", "translate(4px, -4px)", "translate(0px, 0px)"],
      }, { duration: 0.32, ease });
    });
  }
})();
