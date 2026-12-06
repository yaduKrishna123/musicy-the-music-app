(function () {
  document.documentElement.classList.add("js");
  var c = window.MUSICY_CONFIG || {};
  var $$ = function (s) { return document.querySelectorAll(s); };

  // Download buttons
  $$("[data-apk]").forEach(function (a) {
    if (c.apkUrl) {
      a.href = c.apkUrl;
      a.setAttribute("download", "musicy.apk");
      a.rel = "noopener";
    } else {
      a.href = "#download";
      a.setAttribute("aria-disabled", "true");
      a.classList.add("is-disabled");
      a.title = "Download link not configured yet";
    }
  });

  // Text values
  var text = { appName: c.appName, versionName: c.versionName && "v" + c.versionName,
               apkSize: c.apkSize, minAndroid: c.minAndroid };
  Object.keys(text).forEach(function (k) {
    $$("[data-cfg='" + k + "']").forEach(function (el) {
      if (text[k]) el.textContent = text[k];
      else if (el.closest("[data-optional]")) el.closest("[data-optional]").hidden = true;
    });
  });

  // Legal links: never point to a fake destination
  [["privacyUrl", "[data-link='privacy']"], ["termsUrl", "[data-link='terms']"]].forEach(function (p) {
    $$(p[1]).forEach(function (a) {
      if (c[p[0]]) { a.href = c[p[0]]; a.target = "_blank"; a.rel = "noopener noreferrer"; }
      else { a.removeAttribute("href"); a.classList.add("pending"); a.title = "Not published yet"; }
    });
  });
  $$("[data-cfg='contactEmail']").forEach(function (el) {
    if (c.contactEmail) { el.innerHTML = ""; var a = document.createElement("a");
      a.href = "mailto:" + c.contactEmail; a.textContent = c.contactEmail; el.appendChild(a); }
  });

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle"), nav = document.getElementById("nav");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
    });
  }

  // Reveal on scroll
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
