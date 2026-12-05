(() => {
  const entrance = document.getElementById("temple-entrance");
  if (!entrance) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) {
    entrance.remove();
    return;
  }

  const root = document.documentElement;
  const phone = window.matchMedia("(max-width: 860px)").matches;
  entrance.classList.toggle("temple-entrance--phone", phone);
  const images = Array.from(entrance.querySelectorAll(".entrance-trisulam"));
  images.forEach(image => {
    image.hidden = image.classList.contains("entrance-trisulam--phone") !== phone;
  });
  const activeImages = images.filter(image => !image.hidden);
  const finalTrisulam = activeImages[activeImages.length - 1];
  let timeout;
  let finished = false;

  function finish() {
    finished = true;
    window.clearTimeout(timeout);
    root.classList.remove("entrance-scroll-lock");
    document.removeEventListener("keydown", handleKey);
    window.removeEventListener("pagehide", finish);
    motion.removeEventListener("change", handleMotion);
    entrance.remove();
  }

  function handleKey(event) {
    if (event.key === "Escape") finish();
    if (event.key === "Tab") event.preventDefault();
  }

  function handleMotion(event) {
    if (event.matches) finish();
  }

  root.classList.add("has-temple-entrance", "entrance-scroll-lock");
  entrance.hidden = false;
  document.addEventListener("keydown", handleKey);
  window.addEventListener("pagehide", finish);
  motion.addEventListener("change", handleMotion);

  // Decode the active artwork before displaying the emblem.
  timeout = window.setTimeout(finish, 1200);
  Promise.all(activeImages.map(image => {
    image.fetchPriority = "high";
    image.src = image.dataset.src;
    return image.decode();
  })).then(() => {
    if (finished) return;
    window.clearTimeout(timeout);
    finalTrisulam.addEventListener("animationend", finish, { once: true });
    entrance.classList.add("is-playing");
    timeout = window.setTimeout(finish, 3400);
  }, finish);
})();
