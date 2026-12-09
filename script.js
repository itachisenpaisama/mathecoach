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

/* Login Fenster. Für jetzt nur Admin per PIN, gleicher Hash wie admin.html.
   Die PIN steht nirgends im Klartext, nur ihr SHA 256 Hash.
   Später: hier als zweiter Modus Kunden Login (Mail und Passwort) ergänzen,
   dann je nach Modus ein anderes Ziel öffnen. Nach erfolgreicher Admin
   Anmeldung wird admin.html geöffnet, die Seite prüft dort den gleichen
   Merker im sessionStorage und fragt die PIN nicht nochmal ab. */
(function () {
  var openBtn = document.getElementById("loginBtn");
  var modal = document.getElementById("loginModal");
  var closeBtn = document.getElementById("loginClose");
  var form = document.getElementById("loginForm");
  var pinInput = document.getElementById("loginPin");
  var error = document.getElementById("loginError");
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  if (!openBtn || !modal || !form) return;
  var PIN_HASH = "1f1373809e1da9ba51fb7ab88e66835ed76ec39d6196984fc6d76bd26ce6e4e3";
  function sha256Hex(text) {
    var buf = crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return buf.then(function (hash) {
      return Array.from(new Uint8Array(hash)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }
  function closeMenu() {
    if (navLinks) navLinks.classList.remove("open");
    if (menuBtn) {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menü";
    }
  }
  function openModal() {
    closeMenu();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    pinInput.focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    error.textContent = "";
    form.reset();
  }
  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pin = pinInput.value.trim();
    if (!window.crypto || !crypto.subtle) {
      error.textContent = "Dieser Browser unterstützt die sichere Prüfung nicht.";
      return;
    }
    sha256Hex(pin).then(function (hash) {
      if (hash === PIN_HASH) {
        try { sessionStorage.setItem("mc-admin", "ok"); } catch (err) {}
        window.location.href = "admin.html";
      } else {
        error.textContent = "PIN falsch. Bitte erneut versuchen.";
        pinInput.select();
      }
    });
  });
})();
