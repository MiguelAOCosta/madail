// Contact form without a backend: builds a pre-filled mailto: link to
// info@madail.eu and opens the visitor's email client.
export function contactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const labels = (form.dataset.labels || "Name|Email|Type|Message").split("|");
    const subject = form.dataset.subject || "MADAIL";
    const lines = [
      `${labels[0]}: ${data.get("name")}`,
      `${labels[1]}: ${data.get("email")}`,
      `${labels[2]}: ${data.get("type")}`,
      "",
      `${labels[3]}:`,
      `${data.get("message")}`,
    ];

    const href =
      "mailto:info@madail.eu" +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(lines.join("\n"))}`;

    window.location.href = href;
  });
}
