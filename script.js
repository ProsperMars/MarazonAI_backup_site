const reveals = document.querySelectorAll(".reveal");
const header = document.querySelector(".site-header");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

reveals.forEach(section => observer.observe(section));

document.addEventListener("pointermove", event => {
  const x = (event.clientX / window.innerWidth) * 100;
  const y = (event.clientY / window.innerHeight) * 100;

  document.body.style.setProperty("--pointer-x", `${x}%`);
  document.body.style.setProperty("--pointer-y", `${y}%`);
});

window.addEventListener("scroll", () => {
  if (!header) return;
  header.style.boxShadow =
    window.scrollY > 24
      ? "0 18px 40px rgba(0, 0, 0, 0.28), 0 0 28px rgba(82, 174, 232, 0.12)"
      : "0 18px 40px rgba(0, 0, 0, 0.22)";
});

document.querySelector(".demo-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");

  if (!button) return;

  const originalText = button.textContent;
  button.textContent = "Request Received";
  button.disabled = true;

  window.setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
    event.currentTarget.reset();
  }, 2200);
});
