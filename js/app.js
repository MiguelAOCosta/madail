import { menuMobile } from "./components/menu.js";
import { contactForm } from "./components/contact-form.js";

document.addEventListener("DOMContentLoaded", () => {
  menuMobile();
  contactForm();

  // menu.js (kept intact) labels the hamburger in Portuguese; on the
  // English pages, re-label it after each toggle.
  if (document.documentElement.lang.startsWith("en")) {
    const hamburger = document.querySelector(".menu-hamburger");
    hamburger?.addEventListener("click", () => {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
  }
});
