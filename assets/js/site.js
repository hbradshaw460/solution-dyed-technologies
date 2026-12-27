(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var status = document.getElementById("form-status");
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var company = String(data.get("company") || "").trim();
    var email = String(data.get("email") || "").trim();
    var phone = String(data.get("phone") || "").trim();

    if (!name || !company || !email) {
      status.textContent = "Please include your name, company, and email so we can reply.";
      status.classList.add("show", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = "Please enter a valid email address.";
      status.classList.add("show", "error");
      return;
    }

    var lines = [
      "Quote request for Solution Dyed Technologies Inc.",
      "",
      "Name: " + name,
      "Company: " + company,
      "Email: " + email,
      "Phone: " + (phone || "—"),
      "Resin: " + String(data.get("resin") || "").trim(),
      "Color target: " + String(data.get("color") || "").trim(),
      "Quantity: " + String(data.get("quantity") || "").trim(),
      "Application: " + String(data.get("application") || "").trim(),
      "Timeline: " + String(data.get("timeline") || "").trim(),
      "",
      "Notes:",
      String(data.get("notes") || "").trim() || "—"
    ];

    var subject = "Quote request from " + company;
    var href =
      "mailto:bgoble@solutiondyedtech.com,dcorbin@solutiondyedtech.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    status.classList.remove("error");
    status.classList.add("show");
    status.textContent =
      "Your email app should open with this request addressed to Brian Goble and David H. Corbin. If it does not, write to bgoble@solutiondyedtech.com or dcorbin@solutiondyedtech.com, or call 706-529-5864.";
    window.location.href = href;
  });
})();
