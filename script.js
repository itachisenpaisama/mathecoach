/* Mathe Nachhilfe Rödermark, v3. Kein Tracking, keine Cookies.
   Das Kontaktformular versendet nichts im Hintergrund. Es öffnet das
   Mailprogramm des Besuchers mit einer fertigen Mail an Farid. */

/* Menü auf kleinen Bildschirmen */
(function () {
  var btn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  if (!btn || !links) return;
  btn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Schließen" : "Menü";
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Menü";
    }
  });
})();

/* Sanftes Einblenden beim Scrollen. Leise, 700ms. Ohne Animation
   bei prefers-reduced-motion (siehe style.css). */
(function () {
  var items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();

/* Kontaktformular: Mailto Fallback. Behauptet nie einen Versand.
   Option Formspree, nur wenn Farid ein Formular anlegt:
   1. Auf formspree.io ein Formular anlegen, Endpoint kopieren.
   2. FORMSPREE_URL unten eintragen.
   3. Den fetch Block einkommentieren und den mailto Teil darunter
      auskommentieren. Danach eine Testanfrage senden. */
(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;
  // var FORMSPREE_URL = "https://formspree.io/f/DEIN-ENDPOINT";
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fName").value.trim();
    var klasse = document.getElementById("fKlasse").value;
    var art = document.getElementById("fArt").value;
    var msg = document.getElementById("fMsg").value.trim();
    if (!name || !klasse || !msg) {
      status.textContent = "Bitte Name, Klasse und eine kurze Nachricht ausfüllen.";
      return;
    }
    var subject = "Kennenlernen anfragen: " + name + ", " + klasse;
    var body = "Name: " + name + "\nKlasse: " + klasse + "\nArt: " + art + "\n\nWobei hakt es gerade?\n" + msg;
    var mailto = "mailto:farid231111@googlemail.com"
      + "?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body);
    status.textContent = "Dein Mailprogramm öffnet sich mit einer fertigen Mail an mich.";
    window.location.href = mailto;
    /* Formspree Variante, nur nach Einrichtung oben:
    fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, klasse: klasse, art: art, message: msg })
    }).then(function (res) {
      status.textContent = res.ok
        ? "Danke, deine Anfrage ist angekommen. Ich melde mich in der Regel am selben Tag."
        : "Das hat leider nicht geklappt. Schreib mir bitte direkt per WhatsApp oder Mail.";
    }).catch(function () {
      status.textContent = "Das hat leider nicht geklappt. Schreib mir bitte direkt per WhatsApp oder Mail.";
    });
    */
  });
})();
