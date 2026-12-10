document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
    });
  }

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });

  const year = document.querySelectorAll("[data-year]");
  year.forEach(el => el.textContent = new Date().getFullYear());

  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 350);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const search = document.querySelector("[data-search]");
  const filters = document.querySelectorAll("[data-filter]");
  const cards = [...document.querySelectorAll("[data-card]")];
  let activeFilter = "all";

  function updateCards() {
    const query = (search?.value || "").toLowerCase().trim();
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.textContent.toLowerCase().includes(query);
      const category = (card.dataset.category || "").toLowerCase();
      const matchesFilter = activeFilter === "all" || category === activeFilter;
      const show = matchesText && matchesFilter;
      card.hidden = !show;
      if (show) visible++;
    });
    const empty = document.querySelector("[data-empty]");
    if (empty) empty.hidden = visible !== 0;
  }
  if (search) search.addEventListener("input", updateCards);
  filters.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => item.classList.toggle("active", item === button));
    updateCards();
  }));

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const message = form.querySelector("[data-form-message]");
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const nama = (form.elements["nama"]?.value || "").trim();
      const game = form.elements["game"]?.value || "";
      if (message) message.textContent = `Terima kasih, ${nama}! Masukanmu tentang ${game || "game"} sudah kami catat. (Demo lokal, pesan belum dikirim ke server.)`;
      form.reset();
    });
  }
});
