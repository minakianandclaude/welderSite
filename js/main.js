// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");

navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Close the mobile menu after tapping a link
siteNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// Contact form — no backend yet, so confirm locally.
// Swap this out for your form service (Formspree, Netlify Forms, etc.)
// or point the form's `action` at your own endpoint.
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  status.textContent = `Thanks${name ? ", " + name : ""}! We'll get back to you within one business day.`;
  form.reset();
});
