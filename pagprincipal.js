document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const langButtons = document.querySelectorAll(".itemLang");

  // Age gate (+18)
  const ageGate = document.getElementById("age-gate");
  const ageGateTitle = document.getElementById("age-gate-title");
  const ageGateDesc = document.getElementById("age-gate-desc");
  const ageYes = document.getElementById("age-yes");
  const ageNo = document.getElementById("age-no");
  const ageKey = "ayaAgeVerified18";

  // Popup (siempre se dispara al darle YES, sin bloqueo de 15 días)
  const popup = document.getElementById("new-comic-popup");

  function playNewComicPopup() {
    if (!popup) return;
    popup.style.display = "";
    popup.classList.remove("is-playing", "show");
    void popup.offsetWidth;
    popup.classList.add("is-playing", "show");
  }

  if (popup) {
    popup.addEventListener("click", () => {
      popup.classList.remove("is-playing", "show");
      popup.style.display = "none";
    });
  }

  const translations = {
    en: {
      ageTitle: "18+ AGE VERIFICATION",
      ageDesc: "Are you 18 years of age or older?",
      ageYes: "YES",
      ageNo: "NO",
      intro:
        "Hello everyone!<br><br>Welcome to my website, I'm Aya Yany,<br>manga artist for 14 years and counting.<br><br>You have a lot to explore here! Have fun!",
      myWebcomics:
        "The following comics in this section are made in my spare time and are totally <b>FREE</b>. If you want to support me to make more, you can do it for <b>only 1 dollar monthly</b> via <a href='https://www.patreon.com/ayayany'><b>PATREON</b></a>",
      commissionedTitle: "Commissioned works [ENGLISH ONLY]"
    },
    es: {
      ageTitle: "VERIFICACIÓN DE EDAD +18",
      ageDesc: "¿Tienes 18 años o más?",
      ageYes: "SÍ",
      ageNo: "NO",
      intro:
        "¡Hola a todos!<br><br>Bienvenidos a mi web, soy Aya Yany,<br>dibujante desde hace 14 años y contando.<br><br>¡Tienes mucho que explorar! ¡Diviértete!",
      myWebcomics:
        "Los siguientes cómics de esta sección están hechos en mi tiempo libre y son totalmente <b>GRATIS</b>. Si quieres apoyarme para hacer más, puedes hacerlo por <b>solo 1 dólar al mes</b> a través de <a href='https://www.patreon.com/ayayany'><b>PATREON</b></a>",
      commissionedTitle: "Trabajos por encargo [SOLO EN INGLÉS]"
    }
  };

  function changeLanguage(lang) {
    const data = translations[lang] || translations.en;
    document.body.classList.remove("en", "es");
    document.body.classList.add(lang);

    if (ageGateTitle) ageGateTitle.textContent = data.ageTitle;
    if (ageGateDesc) ageGateDesc.textContent = data.ageDesc;
    if (ageYes) ageYes.textContent = data.ageYes;
    if (ageNo) ageNo.textContent = data.ageNo;

    const introP = document.querySelector(".introcontainer p");
    if (introP) introP.innerHTML = data.intro;

    const myWebcomicsP = document.querySelector(".mywebcomics p");
    if (myWebcomicsP) myWebcomicsP.innerHTML = data.myWebcomics;

    const commTitle = document.querySelector(".titlecommi h1");
    if (commTitle) commTitle.textContent = data.commissionedTitle;
  }

  if (ageGate && ageYes && ageNo) {
    const isVerified = sessionStorage.getItem(ageKey) === "true";

    if (isVerified) {
      ageGate.classList.add("is-hidden");
      document.body.classList.remove("age-locked");
    } else {
      ageGate.classList.remove("is-hidden");
      document.body.classList.add("age-locked");
    }

    ageYes.addEventListener("click", () => {
      sessionStorage.setItem(ageKey, "true");
      ageGate.classList.add("is-hidden");
      document.body.classList.remove("age-locked");
      playNewComicPopup();
    });

    ageNo.addEventListener("click", () => {
      sessionStorage.removeItem(ageKey);
      window.location.href = "SFWVER/SFWfront";
    });
  }

  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      changeLanguage(lang);
      localStorage.setItem("siteLang", lang);
    });
  });

  const savedLang = localStorage.getItem("siteLang");
  if (savedLang) changeLanguage(savedLang);

  // Navbar responsive positioning (safe check)
  function handleNavbarPosition() {
    if (!nav) return;
    if (window.innerWidth <= 768) {
      nav.style.position = "fixed";
      nav.style.bottom = "0";
      nav.style.top = "auto";
    } else {
      nav.style.position = "sticky";
      nav.style.top = "0";
      nav.style.bottom = "auto";
    }
  }

  window.addEventListener("resize", handleNavbarPosition);
  handleNavbarPosition();

  // Dropdowns (supports all .dropdown blocks)
  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    const btn = dropdown.querySelector(".dropbtn");
    const menu = dropdown.querySelector(".dropdown-content");
    if (!btn || !menu) return;

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = menu.style.display === "block";
      document
        .querySelectorAll(".dropdown-content")
        .forEach((m) => (m.style.display = "none"));
      menu.style.display = isOpen ? "none" : "block";
    });
  });

  document.addEventListener("click", () => {
    document
      .querySelectorAll(".dropdown-content")
      .forEach((m) => (m.style.display = "none"));
  });

  // Smooth scroll from intro buttons
  const scrollMap = {
    myOwnWebcomics: ".mywebcomics",
    MiniComics: ".minis",
    commissionedWebcomics: ".titlecommi"
  };

  Object.entries(scrollMap).forEach(([id, selector]) => {
    const btn = document.getElementById(id);
    const target = document.querySelector(selector);
    if (btn && target) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      });
    }
  });
});