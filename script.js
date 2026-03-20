const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
const internshipTrigger = document.querySelector("#internshipTrigger");
const internshipForm = document.querySelector("#internshipForm");
const interestStatus = document.querySelector("#interestStatus");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 70}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => {
    item.classList.add("visible");
  });
}

if (internshipTrigger && internshipForm) {
  internshipTrigger.addEventListener("click", () => {
    const isHidden = internshipForm.hasAttribute("hidden");

    if (isHidden) {
      internshipForm.removeAttribute("hidden");
      internshipTrigger.setAttribute("aria-expanded", "true");

      const firstField = internshipForm.querySelector("input, textarea");
      if (firstField) {
        firstField.focus();
      }
    } else {
      internshipForm.setAttribute("hidden", "");
      internshipTrigger.setAttribute("aria-expanded", "false");
    }
  });

  internshipForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!internshipForm.reportValidity()) {
      return;
    }

    const formData = new FormData(internshipForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const organization = String(formData.get("organization") || "").trim();
    const role = String(formData.get("role") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = `Internship inquiry from ${name}`;
    const body = [
      "Hello Khushi,",
      "",
      "Someone is interested in an internship opportunity through your portfolio website.",
      "",
      "Visitor details:",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Company or College: ${organization || "Not provided"}`,
      `Internship Role: ${role}`,
      "",
      "Message:",
      message,
    ].join("\n");

    if (interestStatus) {
      interestStatus.textContent =
        "Your email app should open with the visitor's details pre-filled. The visitor still needs to press send.";
      interestStatus.classList.add("is-active");
    }

    window.location.href = `mailto:m.khushi3014@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
