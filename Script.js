/* ============================================================
   Portfolio — Shared behaviour
   Progressive enhancement only: every page works with JS off.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".primary-nav");

  if (toggle && nav) {
    // Start collapsed on small screens only; CSS handles visibility on desktop.
    nav.setAttribute("data-collapsed", "true");
    toggle.setAttribute("aria-expanded", "false");

    toggle.addEventListener("click", function () {
      var isCollapsed = nav.getAttribute("data-collapsed") === "true";
      nav.setAttribute("data-collapsed", isCollapsed ? "false" : "true");
      toggle.setAttribute("aria-expanded", isCollapsed ? "true" : "false");
    });
  }

  /* ---------- Accessible contact form validation ---------- */
  var form = document.querySelector(".contact-form");
  if (!form) return;

  var status = form.querySelector(".form-status");

  var rules = {
    name: function (value) {
      return value.trim().length > 0 ? "" : "Enter your name.";
    },
    email: function (value) {
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.trim().length === 0) return "Enter your email address.";
      if (!pattern.test(value.trim())) return "Enter a valid email address, like name@example.com.";
      return "";
    },
    message: function (value) {
      return value.trim().length > 0 ? "" : "Enter a message.";
    }
  };

  function fieldRow(field) {
    return field.closest(".form-row");
  }

  function showError(field, message) {
    var row = fieldRow(field);
    var errorEl = row.querySelector(".error-message");
    row.setAttribute("data-error", "true");
    field.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(field) {
    var row = fieldRow(field);
    row.removeAttribute("data-error");
    field.setAttribute("aria-invalid", "false");
  }

  function validateField(field) {
    var rule = rules[field.name];
    if (!rule) return true;
    var message = rule(field.value);
    if (message) {
      showError(field, message);
      return false;
    }
    clearError(field);
    return true;
  }

  ["name", "email", "message"].forEach(function (fieldName) {
    var field = form.elements[fieldName];
    if (!field) return;
    field.addEventListener("blur", function () {
      validateField(field);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fieldsValid = ["name", "email", "message"].map(function (fieldName) {
      var field = form.elements[fieldName];
      return field ? validateField(field) : true;
    });

    var allValid = fieldsValid.every(Boolean);

    if (!allValid) {
      status.setAttribute("data-visible", "true");
      status.setAttribute("data-state", "error");
      status.textContent = "Please fix the highlighted fields before sending.";
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // No backend wired up in this skeleton — simulate a successful send.
    status.setAttribute("data-visible", "true");
    status.setAttribute("data-state", "success");
    status.textContent = "Thanks — your message has been sent. I'll reply within a couple of days.";
    form.reset();
  });
});