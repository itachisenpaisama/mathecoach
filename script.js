/* Mathe Nachhilfe Rödermark, v6. Kein Tracking, keine Cookies.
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

/* Sanftes Einblenden beim Scrollen, gestaffelt über --d in style.css.
   Deckt .reveal, .pullup (Wörter im Hero und Über mich Titel) und
   .card-in (Ablauf Karten) ab. Ohne Animation bei
   prefers-reduced-motion (siehe style.css). */
(function () {
  var items = document.querySelectorAll(".reveal, .pullup, .card-in");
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

/* Bio Absatz: Zeichen erscheinen beim Scrollen, Deckkraft 0.2 bis 1.
   Fortschritt 0, wenn die Absatz Oberkante 80 Prozent der Fensterhöhe
   erreicht, Fortschritt 1, wenn die Unterkante 20 Prozent erreicht.
   Jedes Zeichen bekommt Fortschritt index geteilt durch Gesamtzahl,
   Bereich [Fortschritt minus 0.1, Fortschritt plus 0.05]. */
(function () {
  var el = document.getElementById("bioScroll");
  if (!el) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var text = el.textContent;
  el.textContent = "";
  el.classList.add("bio-chars");
  var chars = [];
  for (var i = 0; i < text.length; i++) {
    var span = document.createElement("span");
    span.className = "char";
    span.textContent = text[i];
    el.appendChild(span);
    chars.push(span);
  }
  var total = chars.length;
  var ticking = false;
  function update() {
    ticking = false;
    var rect = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var progress = (vh * 0.8 - rect.top) / (rect.height + vh * 0.6);
    if (progress < 0) progress = 0;
    if (progress > 1) progress = 1;
    for (var i = 0; i < total; i++) {
      var cp = i / total;
      var start = cp - 0.1;
      var end = cp + 0.05;
      var opacity = 0.2;
      if (progress > start) {
        var f = (progress - start) / (end - start);
        if (f > 1) f = 1;
        opacity = 0.2 + 0.8 * f;
      }
      chars[i].style.opacity = opacity.toFixed(3);
    }
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(update);
      } else {
        update();
      }
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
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

/* FAQ Akkordeon: nur eine Frage gleichzeitig offen. */
(function () {
  var list = document.getElementById("faqList");
  if (!list) return;
  var items = list.querySelectorAll(".faq-item");
  function setOpen(item, open) {
    item.classList.toggle("open", open);
    var btn = item.querySelector(".faq-q");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  items.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("open");
      items.forEach(function (other) { setOpen(other, false); });
      setOpen(item, willOpen);
    });
  });
})();

/* FAQ Suche: filtert Fragen nach Frage und Antwort Text. */
(function () {
  var input = document.getElementById("faqSearch");
  var list = document.getElementById("faqList");
  var empty = document.getElementById("faqEmpty");
  if (!input || !list) return;
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    var visible = 0;
    list.querySelectorAll(".faq-item").forEach(function (item) {
      var text = item.textContent.toLowerCase();
      var match = !q || text.indexOf(q) !== -1;
      item.hidden = !match;
      if (match) {
        visible++;
      } else if (item.classList.contains("open")) {
        item.classList.remove("open");
        var btn = item.querySelector(".faq-q");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
    if (empty) empty.hidden = visible !== 0;
  });
})();

/* Spotlight Rahmen bei den Preisen: der helle Ring folgt dem Cursor.
   Setzt --spot-x und --spot-y auf der Karte, die CSS malt den Ring. */
(function () {
  var cards = document.querySelectorAll("[data-spotlight]");
  if (!cards.length) return;
  cards.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", (e.clientX - rect.left) + "px");
      card.style.setProperty("--spot-y", (e.clientY - rect.top) + "px");
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--spot-x", "-9999px");
      card.style.setProperty("--spot-y", "-9999px");
    });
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

/* Bewertungsformular: schickt die Bewertung an das Google Apps
   Script Backend (Tabelle MatheCoach Bewertungen). Kein Mailversand.
   Neue Bewertungen landen als pending in der Tabelle, Farid gibt
   sie in der Verwaltung frei. Freigegebene Bewertungen werden
   oben im Bewertungen Abschnitt angezeigt. */
var REVIEW_API = "https://script.google.com/macros/s/AKfycbxAn6mhnvX-UF2ZDvNlTbXNGwgz1M4lXZ_oY_D52lTNqwKTtR8x5dhENYinNXTQF3xeiA/exec";
(function () {
  var form = document.getElementById("reviewForm");
  var list = document.getElementById("approvedReviews");
  function starsText(n) {
    var s = "";
    for (var i = 0; i < 5; i++) s += i < n ? "★" : "☆";
    return s;
  }
  function renderApproved(items) {
    if (!list) return;
    list.innerHTML = "";
    items.forEach(function (r) {
      var div = document.createElement("div");
      div.className = "review-item";
      var head = document.createElement("div");
      head.className = "review-head";
      var name = document.createElement("span");
      name.className = "review-name";
      name.textContent = r.name || "";
      var stars = document.createElement("span");
      stars.className = "review-stars";
      stars.textContent = starsText(parseInt(r.stars, 10) || 0);
      head.appendChild(name);
      head.appendChild(stars);
      var text = document.createElement("p");
      text.textContent = r.text || "";
      var date = document.createElement("p");
      date.className = "review-date";
      date.textContent = r.date || "";
      div.appendChild(head);
      div.appendChild(text);
      div.appendChild(date);
      list.appendChild(div);
    });
  }
  fetch(REVIEW_API + "?action=approved")
    .then(function (res) { return res.json(); })
    .then(function (data) { if (data && data.ok) renderApproved(data.reviews || []); })
    .catch(function () {});
  if (!form) return;
  var status = document.getElementById("reviewStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("rName").value.trim();
    var stars = document.getElementById("rStars").value;
    var text = document.getElementById("rText").value.trim();
    if (!name || !stars || !text) {
      status.textContent = "Bitte Name, Sterne und deine Bewertung ausfüllen.";
      return;
    }
    status.textContent = "Wird gesendet ...";
    fetch(REVIEW_API, {
      method: "POST",
      body: new URLSearchParams({ action: "submit", name: name, stars: parseInt(stars, 10) || 0, text: text })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.ok) {
          form.reset();
          status.textContent = "Danke! Deine Bewertung ist gespeichert.";
        } else {
          status.textContent = "Das hat leider nicht geklappt. Schreib mir bitte direkt per WhatsApp oder Mail.";
        }
      })
      .catch(function () {
        status.textContent = "Das hat leider nicht geklappt. Schreib mir bitte direkt per WhatsApp oder Mail.";
      });
  });
})();
