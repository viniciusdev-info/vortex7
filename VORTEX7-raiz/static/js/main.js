(function () {
  "use strict";

  /* Mobile menu */
  var menuBtn = document.getElementById("mobileMenuBtn");
  var overlay = document.getElementById("mobileNavOverlay");
  if (menuBtn && overlay) {
    menuBtn.addEventListener("click", function () {
      var isOpen = overlay.classList.toggle("open");
      menuBtn.classList.toggle("open", isOpen);
      menuBtn.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        overlay.classList.remove("open");
        menuBtn.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* Mobile search toggle */
  var searchToggle = document.getElementById("searchToggle");
  var mobileSearch = document.getElementById("mobileSearch");
  if (searchToggle && mobileSearch) {
    searchToggle.addEventListener("click", function () {
      var isOpen = mobileSearch.style.display === "block";
      mobileSearch.style.display = isOpen ? "none" : "block";
      if (!isOpen) {
        var input = mobileSearch.querySelector("input");
        if (input) input.focus();
      }
    });
  }

  /* Flash message dismiss + auto-hide */
  document.querySelectorAll(".flash").forEach(function (flash) {
    var closeBtn = flash.querySelector(".flash-close");
    function dismiss() {
      flash.style.transition = "opacity .3s, transform .3s";
      flash.style.opacity = "0";
      flash.style.transform = "translateX(16px)";
      setTimeout(function () { flash.remove(); }, 300);
    }
    if (closeBtn) closeBtn.addEventListener("click", dismiss);
    setTimeout(dismiss, 4500);
  });

  /* Product detail: option pills (size/color) */
  document.querySelectorAll(".option-pills").forEach(function (group) {
    var name = group.getAttribute("data-name");
    var hiddenInput = group.parentElement.querySelector('input[name="' + name + '"]');
    group.querySelectorAll(".option-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        group.querySelectorAll(".option-pill").forEach(function (p) {
          p.classList.remove("selected");
        });
        pill.classList.add("selected");
        if (hiddenInput) hiddenInput.value = pill.getAttribute("data-value");
      });
    });
  });

  /* Product detail: quantity stepper */
  var qtyInput = document.getElementById("qtyInput");
  var qtyMinus = document.getElementById("qtyMinus");
  var qtyPlus = document.getElementById("qtyPlus");
  if (qtyInput && qtyMinus && qtyPlus) {
    qtyMinus.addEventListener("click", function () {
      var val = Math.max(parseInt(qtyInput.min || "1", 10), parseInt(qtyInput.value || "1", 10) - 1);
      qtyInput.value = val;
    });
    qtyPlus.addEventListener("click", function () {
      var max = parseInt(qtyInput.max || "99", 10);
      var val = Math.min(max, parseInt(qtyInput.value || "1", 10) + 1);
      qtyInput.value = val;
    });
  }

  /* Product gallery thumbnails */
  var galleryMain = document.getElementById("galleryMain");
  document.querySelectorAll(".gallery-thumb").forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      document.querySelectorAll(".gallery-thumb").forEach(function (t) {
        t.classList.remove("active");
      });
      thumb.classList.add("active");
      if (galleryMain) galleryMain.src = thumb.getAttribute("data-img");
    });
  });

  /* Header shadow on scroll */
  var header = document.getElementById("siteHeader");
  if (header) {
    var lastScroll = 0;
    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        header.style.boxShadow = y > 12 ? "0 8px 24px -12px rgba(0,0,0,0.6)" : "none";
        lastScroll = y;
      },
      { passive: true }
    );
  }
})();

/* Newsletter form (V1: no backend endpoint, simple confirmation) */
function vortexNewsletter(e) {
  e.preventDefault();
  var form = e.target;
  var input = form.querySelector("input[type=email]");
  var btn = form.querySelector("button");
  var originalText = btn.textContent;
  btn.textContent = "Inscrito! ✓";
  btn.disabled = true;
  setTimeout(function () {
    btn.textContent = originalText;
    btn.disabled = false;
    input.value = "";
  }, 2800);
  return false;
}
