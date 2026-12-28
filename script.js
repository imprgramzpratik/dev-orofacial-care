/*
  DEV Orofacial Care & Implant Center — Version 1
  Update the clinic details below before publishing.
  WhatsApp number format: country code + 10 digit mobile number, digits only.
  Example for India: 919876543210
*/
const SITE_CONFIG = {
  whatsappNumber: "91XXXXXXXXXX",
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneLink: "+910000000000",
  email: "hello@devorofacialcare.com"
};

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("open");
    });
  });
}

// Set the minimum date to today for the optional appointment date field.
const dateField = document.getElementById("preferred-date");
if (dateField) {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateField.min = localDate;
}

// Keep the footer year current.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Apply clinic contact details in one place.
document.querySelectorAll("[data-phone-display]").forEach((element) => {
  element.textContent = SITE_CONFIG.phoneDisplay;
  element.href = `tel:${SITE_CONFIG.phoneLink}`;
});
document.querySelectorAll("[data-email]").forEach((element) => {
  element.textContent = SITE_CONFIG.email;
  element.href = `mailto:${SITE_CONFIG.email}`;
});

function isConfiguredWhatsAppNumber(number) {
  return /^\d{12,15}$/.test(number) && !number.includes("X");
}

const whatsappButtons = document.querySelectorAll("[data-whatsapp]");
whatsappButtons.forEach((button) => {
  if (isConfiguredWhatsAppNumber(SITE_CONFIG.whatsappNumber)) {
    button.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  } else {
    button.href = "#appointment";
    button.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
      document.getElementById("form-status").textContent = "Please add the clinic's WhatsApp number in script.js before publishing.";
    });
  }
});

// The static-site enquiry form hands the prepared message to WhatsApp.
const appointmentForm = document.getElementById("appointment-form");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");

    if (!isConfiguredWhatsAppNumber(SITE_CONFIG.whatsappNumber)) {
      status.textContent = "The clinic's WhatsApp number has not been configured yet. Please contact the clinic directly.";
      return;
    }

    const formData = new FormData(appointmentForm);
    const fields = [
      `*Appointment enquiry — DEV Orofacial Care & Implant Center*`,
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      formData.get("email") ? `Email: ${formData.get("email")}` : null,
      `Interested in: ${formData.get("treatment")}`,
      formData.get("date") ? `Preferred date: ${formData.get("date")}` : null,
      formData.get("message") ? `Message: ${formData.get("message")}` : null
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(fields.join("\n"))}`;
    const openedWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (openedWindow) {
      status.textContent = "WhatsApp has opened with your enquiry. Please review and press Send.";
    } else {
      status.textContent = "Your enquiry is ready. Allow pop-ups or use the WhatsApp button to continue.";
      window.location.href = whatsappUrl;
    }
  });
}

// Simple accessible gallery lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
let lastFocusedGalleryItem = null;

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lastFocusedGalleryItem = item;
    lightboxImage.src = item.dataset.full;
    lightbox.hidden = false;
    lightboxClose?.focus();
  });
});

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;
  lightbox.hidden = true;
  if (lightboxImage) lightboxImage.src = "";
  lastFocusedGalleryItem?.focus();
}
lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// Subtle on-scroll entrance animation; content remains visible if unsupported.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
