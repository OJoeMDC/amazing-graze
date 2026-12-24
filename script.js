/* ==========================================================================
   Amazing Graze Cookies & Charcuterie - page behavior
   1. Mobile nav drawer
   2. Smooth anchor scrolling (closes the drawer first)
   3. Catering inquiry modal with client-side validation
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     FORM HOOK
     Paste your form endpoint here to send catering requests.
       Formspree:         "https://formspree.io/f/YOUR_FORM_ID"
       Web3Forms:         "https://api.web3forms.com/submit"
                          (also add <input type="hidden" name="access_key" value="YOUR_KEY">
                          inside the <form> in index.html)
       Cloudflare Worker: "https://YOUR-WORKER.YOUR-SUBDOMAIN.workers.dev"
     While this is empty, the form validates but does not send anything, and the
     visitor is asked to call instead. You can also set the form's action=""
     attribute in index.html instead of editing this constant.
     ------------------------------------------------------------------------ */
  var FORM_ENDPOINT = "";

  var PHONE_DISPLAY = "(580) 747-2666";

  /* ---------- 1. Mobile nav drawer ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Escape closes the drawer and returns focus to the menu button
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    // Close the drawer if the window grows back to the desktop layout
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ---------- 2. Smooth anchor scrolling ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = id === "#top" ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
      // Keep keyboard focus in step with the scroll
      if (!target.hasAttribute("tabindex") && target !== document.body) target.setAttribute("tabindex", "-1");
      if (target !== document.body) target.focus({ preventScroll: true });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });

  /* ---------- 3. Catering inquiry modal ---------- */
  var modal = document.getElementById("catering-modal");
  var form = document.getElementById("catering-form");
  var status = document.getElementById("catering-status");
  var lastTrigger = null;

  function openModal(trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    document.body.classList.add("modal-open");
    var first = modal.querySelector("input, textarea");
    if (first) first.focus();
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) modal.close();
    else modal.removeAttribute("open");
  }

  document.querySelectorAll("[data-open-catering]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn); });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-catering]").forEach(function (btn) {
      btn.addEventListener("click", closeModal);
    });

    // Click on the backdrop (outside the card) closes the modal
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    // Fires after Escape or close(): restore focus to the button that opened it
    modal.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------- Validation ---------- */
  function setError(input, message) {
    var error = document.getElementById(input.id + "-error");
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (error) {
        error.textContent = message;
        error.hidden = false;
        input.setAttribute("aria-describedby", error.id);
      }
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      if (error) { error.textContent = ""; error.hidden = true; }
    }
  }

  function validate(f) {
    var name = f.elements.name;
    var phone = f.elements.phone;
    var email = f.elements.email;
    var message = f.elements.message;
    var firstInvalid = null;

    function fail(input, msg) {
      setError(input, msg);
      if (!firstInvalid) firstInvalid = input;
    }

    if (!name.value.trim()) fail(name, "Please enter your name."); else setError(name, "");

    var phoneDigits = phone.value.replace(/\D/g, "");
    var emailValue = email.value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

    setError(phone, "");
    setError(email, "");
    if (!phoneDigits && !emailValue) {
      fail(phone, "Please add a phone number or an email.");
    } else {
      if (phone.value.trim() && phoneDigits.length < 10) fail(phone, "Please enter a full phone number.");
      if (emailValue && !emailOk) fail(email, "Please enter a valid email address.");
    }

    if (!message.value.trim()) fail(message, "Please tell us a little about your event."); else setError(message, "");

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function showStatus(text, kind) {
    if (!status) return;
    status.textContent = text;
    status.classList.remove("is-error", "is-ok");
    if (kind) status.classList.add(kind);
    // On small screens the message can sit below the visible part of the modal, so bring it into view
    if (text) status.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "auto" : "smooth" });
  }

  if (form) {
    // Clear a field's error as soon as the visitor edits it
    form.addEventListener("input", function (e) {
      if (e.target.matches("[aria-invalid='true']")) setError(e.target, "");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showStatus("", "");
      if (!validate(form)) return;

      var endpoint = FORM_ENDPOINT || form.getAttribute("action");
      if (!endpoint) {
        showStatus("Online requests aren't connected yet. Please call " + PHONE_DISPLAY + " to plan catering.", "is-error");
        return;
      }

      var submitBtn = form.querySelector("[type='submit']");
      if (submitBtn) submitBtn.disabled = true;
      showStatus("Sending...", "");

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed: " + res.status);
          form.reset();
          showStatus("Thank you! Your catering request was sent.", "is-ok");
        })
        .catch(function () {
          showStatus("Sorry, that didn't send. Please call " + PHONE_DISPLAY + ".", "is-error");
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }
})();
