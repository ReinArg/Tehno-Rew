(() => {
  const gateway = document.querySelector(".gateway");
  const gear = document.querySelector("#gear");
  if (!gateway || !gear) return;

  const panels = [...gateway.querySelectorAll(".nav-window")];
  let closeTimer = null;

  const openPanels = () => {
    clearTimeout(closeTimer);
    gateway.classList.add("is-open");
  };

  const closeNavigation = () => {
    clearTimeout(closeTimer);
    gateway.classList.remove("is-open");
    gear.classList.remove("is-rotated");
  };

  const scheduleClose = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      gateway.classList.remove("is-open");
    }, 420);
  };

  gear.addEventListener("mouseenter", () => {
    openPanels();
    gear.classList.add("is-rotated");
  });

  gear.addEventListener("mouseleave", () => {
    gear.classList.remove("is-rotated");
    scheduleClose();
  });

  gear.addEventListener("focus", () => {
    openPanels();
    gear.classList.add("is-rotated");
  });

  gear.addEventListener("blur", () => {
    gear.classList.remove("is-rotated");
    scheduleClose();
  });

  panels.forEach(panel => {
    panel.addEventListener("mouseenter", openPanels);
    panel.addEventListener("mouseleave", scheduleClose);
    panel.addEventListener("focus", openPanels);
    panel.addEventListener("blur", scheduleClose);
  });

  gear.addEventListener("click", event => {
    event.stopPropagation();
    if (gateway.classList.contains("is-open")) closeNavigation();
    else {
      openPanels();
      gear.classList.add("is-rotated");
    }
  });

  document.addEventListener("click", event => {
    if (!gateway.contains(event.target)) closeNavigation();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeNavigation();
      gear.blur();
    }
  });
})();