(() => {
  const filterTabs = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");
  const tiltCards = document.querySelectorAll(".tilt-card");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Skill category filter
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-skill-filter");

      filterTabs.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // Interactive 3D tilt + spotlight sheen
  if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width;
        const relY = (event.clientY - rect.top) / rect.height;
        const rotateX = ((0.5 - relY) * 8).toFixed(2);
        const rotateY = ((relX - 0.5) * 8).toFixed(2);

        card.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }
  // Contact form preview feedback
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const sender = String(new FormData(contactForm).get("name") || "").trim();
      contactStatus.textContent = sender
        ? `Thanks, ${sender}! Your message is ready to send once connected to a backend.`
        : "Your message is ready to send once connected to a backend.";
      contactForm.reset();
    });
  }
})();
