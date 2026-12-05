// Shared navigation, portfolio and contact behavior for the Meridian Spaces site.
// Configure this same-origin placeholder with a real submission endpoint before launch.
const API_URL = "/api/contact";

document.addEventListener("DOMContentLoaded", () => {
  const revealTargets = document.querySelectorAll(
    ".home-intro, .home-services, .home-projects, .home-testimonial, " +
      ".introduction, .services-section, .projects-section, .testimonial-section, .contact-cta, " +
      ".about-feature, .about-principles, .services-detail, .process-section, " +
      ".portfolio-section, .journal-section, .contact-section",
  );

  if (
    !revealTargets.length ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  revealTargets.forEach((target) => target.classList.add("reveal-ready"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  revealTargets.forEach((target) => observer.observe(target));
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const filterButton = event.target.closest("[data-filter]");

  if (filterButton) {
    filterPortfolio(filterButton);
    return;
  }

  const lightboxCloseButton = event.target.closest("[data-lightbox-close]");
  const lightbox = document.querySelector("#portfolio-lightbox");

  if (lightboxCloseButton && lightbox instanceof HTMLDialogElement) {
    closePortfolioLightbox(lightbox);
    return;
  }

  const lightboxTrigger = event.target.closest("[data-lightbox-trigger]");

  if (lightboxTrigger) {
    openPortfolioLightbox(lightboxTrigger);
    return;
  }

  if (
    lightbox &&
    event.target === lightbox &&
    lightbox instanceof HTMLDialogElement
  ) {
    closePortfolioLightbox(lightbox);
    return;
  }

  const toggle = event.target.closest("[data-menu-toggle]");
  const header = document.querySelector(".site-header");
  const navigation = header?.querySelector(".site-nav");

  if (!header || !navigation) {
    return;
  }

  if (toggle) {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    toggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    navigation.classList.toggle("is-open", !isExpanded);
    return;
  }

  if (
    event.target.closest(".site-nav a") ||
    !header.contains(event.target)
  ) {
    closeNavigation(header, navigation);
  }
});

document.addEventListener("input", (event) => {
  const field = event.target;

  if (
    (!(field instanceof HTMLInputElement) &&
      !(field instanceof HTMLTextAreaElement) &&
      !(field instanceof HTMLSelectElement)) ||
    !field.hasAttribute("data-validate") ||
    field.getAttribute("aria-invalid") !== "true"
  ) {
    return;
  }

  const form = field.closest("#contact-form");

  if (form) {
    updateFieldError(form, field, getFieldError(field));
    const status = form.querySelector("#form-status");

    if (
      status?.classList.contains("is-error") &&
      !form.querySelector('[aria-invalid="true"]')
    ) {
      setFormStatus(status, "", "");
    }
  }
});

document.addEventListener("submit", async (event) => {
  const form = event.target;

  if (!(form instanceof HTMLFormElement) || form.id !== "contact-form") {
    return;
  }

  event.preventDefault();

  const status = form.querySelector("#form-status");
  const submitButton = form.querySelector('button[type="submit"]');

  if (!status || !submitButton) {
    console.error("Contact form requires a status message and submit button.");
    return;
  }

  setFormStatus(status, "", "");

  const fields = Array.from(form.querySelectorAll("[data-validate]"));
  let firstInvalidField = null;

  fields.forEach((field) => {
    const message = getFieldError(field);
    updateFieldError(form, field, message);

    if (message && !firstInvalidField) {
      firstInvalidField = field;
    }
  });

  if (firstInvalidField) {
    setFormStatus(
      status,
      "Please correct the highlighted fields and try again.",
      "error",
    );
    firstInvalidField.focus();
    return;
  }

  const honeypot = form.querySelector('[name="website"]');

  if (honeypot?.value.trim()) {
    setFormStatus(
      status,
      "Your message could not be sent. Please try again.",
      "error",
    );
    return;
  }

  const payload = {
    name: form.querySelector("#contact-name").value.trim(),
    email: form.querySelector("#contact-email").value.trim(),
    phone: form.querySelector("#contact-phone").value.trim(),
    projectType: form.querySelector("#contact-project-type").value,
    message: form.querySelector("#contact-message").value.trim(),
  };

  submitButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  setFormStatus(status, "Sending your message…", "");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Contact request failed with status ${response.status}.`);
    }

    form.reset();
    fields.forEach((field) => updateFieldError(form, field, ""));
    setFormStatus(
      status,
      "Thank you. Your message has been sent.",
      "success",
    );
  } catch (error) {
    console.error("Contact form submission failed.", error);
    setFormStatus(
      status,
      "We couldn’t send your message just now. Please try again later.",
      "error",
    );
  } finally {
    submitButton.disabled = false;
    form.removeAttribute("aria-busy");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  const lightbox = document.querySelector("#portfolio-lightbox");

  if (lightbox instanceof HTMLDialogElement && lightbox.open) {
    closePortfolioLightbox(lightbox);
    return;
  }

  const header = document.querySelector(".site-header");
  const navigation = header?.querySelector(".site-nav");

  if (header && navigation?.classList.contains("is-open")) {
    closeNavigation(header, navigation);
    header.querySelector("[data-menu-toggle]")?.focus();
  }
});

function closeNavigation(header, navigation) {
  const toggle = header.querySelector("[data-menu-toggle]");

  if (!toggle) {
    return;
  }

  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

function filterPortfolio(activeButton) {
  const portfolioGrid = document.querySelector(".portfolio-grid");
  const status = document.querySelector("#portfolio-filter-status");

  if (!portfolioGrid) {
    console.error("Portfolio filter controls require a portfolio grid.");
    return;
  }

  const activeFilter = activeButton.dataset.filter;

  document.querySelectorAll("[data-filter]").forEach((button) => {
    const isActive = button === activeButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  portfolioGrid.querySelectorAll(".portfolio-card").forEach((card) => {
    card.hidden =
      activeFilter !== "all" && card.dataset.category !== activeFilter;
  });

  if (!status) {
    console.error("Portfolio filter controls require a live status message.");
    return;
  }

  const visibleCount = portfolioGrid.querySelectorAll(
    ".portfolio-card:not([hidden])",
  ).length;
  const category =
    activeFilter === "all" ? "" : ` in ${activeButton.textContent.trim()}`;

  status.textContent = `Showing ${visibleCount} ${
    visibleCount === 1 ? "study" : "studies"
  }${category}.`;
}

function openPortfolioLightbox(trigger) {
  const dialog = document.querySelector("#portfolio-lightbox");
  const figure = dialog?.querySelector("figure");
  const image = trigger.querySelector("img");
  let lightboxImage = dialog?.querySelector("#lightbox-image");
  const caption = dialog?.querySelector("#lightbox-caption");

  if (
    !(dialog instanceof HTMLDialogElement) ||
    !(image instanceof HTMLImageElement) ||
    !figure ||
    !caption
  ) {
    console.error("Portfolio lightbox requires an image, caption and dialog.");
    return;
  }

  if (!(lightboxImage instanceof HTMLImageElement)) {
    lightboxImage = document.createElement("img");
    lightboxImage.id = "lightbox-image";
    lightboxImage.loading = "lazy";
    figure.prepend(lightboxImage);
  }

  const width = image.getAttribute("width");
  const height = image.getAttribute("height");

  if (width && height) {
    lightboxImage.setAttribute("width", width);
    lightboxImage.setAttribute("height", height);
  }

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  caption.textContent = trigger.dataset.lightboxCaption || image.alt;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function closePortfolioLightbox(dialog) {
  if (typeof dialog.close === "function" && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

function getFieldError(field) {
  const messages = {
    name: "Please enter your name.",
    email: "Please enter your email address.",
    "project-type": "Please choose a project type.",
    message: "Please describe your project.",
  };

  if (field.required && !field.value.trim()) {
    return messages[field.name] || "This field is required.";
  }

  if (field.type === "email" && !field.validity.valid) {
    return "Enter a valid email address.";
  }

  return "";
}

function updateFieldError(form, field, message) {
  const error = form.querySelector(`#${field.name}-error`);

  if (!error) {
    console.error(`Contact form is missing an error message for ${field.name}.`);
    return;
  }

  error.textContent = message;
  error.hidden = !message;

  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

function setFormStatus(status, message, state) {
  status.textContent = message;
  status.classList.toggle("is-success", state === "success");
  status.classList.toggle("is-error", state === "error");
}
