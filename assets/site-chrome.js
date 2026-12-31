(() => {
  const currentScript = document.currentScript;
  if (!currentScript?.dataset.siteRoot) {
    throw new Error("The shared site script requires a site-root path.");
  }

  const siteRoot = new URL(currentScript.dataset.siteRoot, document.baseURI);
  const homeUrl = new URL("index.html", siteRoot);
  const sectionUrl = (section) => `${homeUrl.href}#${section}`;
  const blogUrl = new URL("blog/", siteRoot).href;
  const libraryUrl = new URL("blog/library/", siteRoot).href;
  const assetUrl = (path) => new URL(path, siteRoot).href;
  const isProfile = Boolean(document.querySelector(".platform-bar"));
  const doctors = [
    ["Dr. Amit Chanduka · Neurosurgery · Spine Surgery", "dr-amit-chanduka-senior-consultant-neurosurgeon-spine-surgeon-bhubaneswar"],
    ["Dr. Antaryami Sahoo · Radiation Oncology", "dr-antaryami-sahoo-senior-consultant–radiation-oncology-capital-hospital-bhubaneswar"],
    ["Dr. Anushree Mishra · Clinical Psychology", "dr-anushree-mishra-clinical-psychologist-aiims-bhubaneswar"],
    ["Dr. Ananta Kumar Agasti · Gastroenterology · Utkal Hospital", "dr-ananta-kumar-agasti-senior-consultant-gastroenterologist-utkal-hospital-bhubaneswar", ["Dr. Anat Agasti", "Anat Agasti"]],
    ["Dr. Asit Kumar Mohanty · Radiation Oncology", "dr-asit-kumar-mohanty-senior-consultant-hod-radiation-oncology-kims-bhubaneswar"],
    ["Dr. Aswini Kumar Panigrahi · Nephrology", "dr-aswini-kumar-panigrahi-senior-consultant-nephrologist-apollo-hospital-hyderabad"],
    ["Dr. Bishnu Prasad Sahoo · Neuropsychiatry", "dr-bishnu-prasad-sahoo-neuropsychiatrist-aiims-bhubaneswar"],
    ["Dr. Priyabrata Das · Urology · Renal Transplant Surgery", "dr-priyabrata-das-urologist-renal-transplant-surgeon-kims-bhubaneswar"],
    ["Dr. Anil Kumar Bhoi · Dermatology · Lucknow", "dr-anil-kumar-bhoi-consultant-dermatology-ucsm-aiims-delhi-lucknow"],
    ["Dr. Jyoti R. Senapati · Orthopaedics", "dr-jyoti-senapati-consultant-orthopedic-surgeon-sports-medicine-arthroscopy-bhubaneswar-chennai"],
    ["Dr. Purbasha Mitra · Neuropsychiatry", "dr-purbasha-mitra-consultant-neuropsychiatrist-aiims-bhubaneswar-nimhans-berhampore-west-bengal"],
    ["Dr. Byomakesh Dikshit · Cardiology", "dr-byomakesh-dikshit-senior-consultant-cardiologist-bhubaneswar"],
    ["Dr. Debasish Prusty · Pediatrics", "dr-debasish-prusty-consultant-pediatrician-bhubaneswar"],
    ["Dr. Deepak Kumar Panigrahi · General Medicine", "dr-deepak-kumar-panigrahi-senior-consultant-general-medicine-burla"],
    ["Dr. Thitta Mohanty · Respiratory Medicine", "dr-thitta-mohanty-professor-respiratory-medicine-pgimer-capital-hospital-bhubaneswar"],
    ["Dr. Sunil Jaiswal · Surgical Oncology", "dr-sunil-jaiswal-senior-consultant-oncosurgery-kims-cancer-hospital-bhubaneswar"],
    ["Dr. Sushant Mishra · Cosmetic Surgery · Bhubaneswar", "dr-sushant-mishra-senior-consultant-cosmetic-surgeon-bhubaneswar"],
  ];
  const header = document.createElement("header");

  header.className = "tc-site-header";
  header.innerHTML = `
    <div class="tc-site-header-inner">
      <a class="tc-site-brand" href="${homeUrl.href}" aria-label="Thomson Clinic home">
        <img src="${assetUrl("assets/thomson-clinic-logo-header.png")}" alt="">
        <span class="tc-site-brand-copy">
          <span class="tc-site-brand-name">Thomson Clinic</span>
          <span class="tc-site-brand-caption">Mental Health &amp; Neuroscience e-Clinic</span>
        </span>
      </a>
      <div class="tc-site-search">
        <input class="tc-site-search-input" type="search" aria-label="Search doctors" placeholder="Search doctors, specialties, locations" autocomplete="off" aria-controls="tcDoctorSearchResults" aria-expanded="false">
        <div class="tc-site-search-results" id="tcDoctorSearchResults" role="listbox" hidden></div>
      </div>
      <nav class="tc-site-nav" aria-label="Main navigation">
        <button class="tc-site-nav-cta" type="button">Book consultation</button>
        <a href="${sectionUrl("faq")}">FAQ</a>
        <div class="tc-site-nav-dropdown">
          <a href="${blogUrl}">Blog</a>
          <div class="tc-site-nav-submenu">
            <a href="${libraryUrl}">Library</a>
            <a href="${blogUrl}">Patient Stories</a>
          </div>
        </div>
        <button class="tc-site-join-trigger" type="button">Join us</button>
        <button class="tc-site-community-trigger community-clinic-trigger" type="button">Start a clinic</button>
      </nav>
      <button class="tc-site-menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button>
    </div>
  `;

  const footer = document.createElement("footer");
  footer.className = "tc-site-footer";
  footer.innerHTML = `
    <div class="tc-site-footer-inner">
      <div class="tc-site-footer-grid">
        <div>
          <a class="tc-site-brand" href="${homeUrl.href}" aria-label="Thomson Clinic home">
            <img loading="lazy" decoding="async" src="${assetUrl("assets/thomson-clinic-logo-header.png")}" alt="">
            <span class="tc-site-brand-copy">
              <span class="tc-site-brand-name">Thomson Clinic</span>
              <span class="tc-site-brand-caption">Mental Health &amp; Neuroscience e-Clinic</span>
            </span>
          </a>
          <p class="tc-site-footer-description">A specialized mental health and neuroscience e-Clinic, with a connected network of specialist medical clinics.</p>
        </div>
        <div>
          <h2 class="tc-site-footer-heading">Mental Health</h2>
          <div class="tc-site-footer-links">
            <a href="${sectionUrl("mental-health")}">Psychiatry</a>
            <a href="${sectionUrl("mental-health")}">Psychology &amp; Therapy</a>
            <a href="${sectionUrl("mental-health")}">Neuroscience</a>
            <a href="${sectionUrl("mental-health")}">Sleep</a>
            <a href="${sectionUrl("mental-health")}">Addiction</a>
          </div>
        </div>
        <div>
          <h2 class="tc-site-footer-heading">Network</h2>
          <div class="tc-site-footer-links">
            <a href="${sectionUrl("professionals")}">Doctors</a>
            <a href="${sectionUrl("professionals")}">Therapists</a>
            <a href="${sectionUrl("care")}">Clinics</a>
            <a href="${sectionUrl("specialties")}">Specialties</a>
            <a href="#" class="community-clinic-trigger">Start your community/rural clinic</a>
          </div>
        </div>
        <div>
          <h2 class="tc-site-footer-heading">Thomson Clinic</h2>
          <div class="tc-site-footer-links">
            <a href="${sectionUrl("how")}">How it works</a>
            <a href="${sectionUrl("faq")}">FAQ</a>
            <a href="${sectionUrl("professionals")}" data-site-book>Book consultation</a>
            <a href="mailto:hello@thomsonclinic.com">Contact</a>
          </div>
        </div>
      </div>
      <div class="tc-site-footer-bottom">
        <span>© <span data-current-year></span> Thomson Clinic powered by <a href="https://doctorjet.in" target="_blank" rel="noopener noreferrer">DoctorJet.in</a></span>
        <span>Mental Health · Neuroscience · Integrated Specialist Care</span>
      </div>
    </div>
  `;

  document.body.classList.add("tc-site-page");
  document.body.insertAdjacentElement("afterbegin", header);
  document.body.insertAdjacentElement("beforeend", footer);

  footer.querySelector("[data-current-year]").textContent =
    String(new Date().getFullYear());

  const menuButton = header.querySelector(".tc-site-menu-toggle");
  const nav = header.querySelector(".tc-site-nav");
  const searchInput = header.querySelector(".tc-site-search-input");
  const searchResults = header.querySelector(".tc-site-search-results");

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a, .tc-site-nav-cta, .community-clinic-trigger, .tc-site-community-trigger")) {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });

  const bookConsultation = (event) => {
    event.preventDefault();
    if (typeof window.openBooking === "function") {
      window.openBooking();
    } else if (isProfile) {
      window.location.hash = "bookingModal";
    } else {
      window.location.href = sectionUrl("professionals");
    }
  };

  header.querySelector(".tc-site-nav-cta").addEventListener("click", bookConsultation);
  footer.querySelector("[data-site-book]").addEventListener("click", bookConsultation);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    searchResults.replaceChildren();

    if (!query) {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      return;
    }

    const matches = doctors.filter(([label, , aliases = []]) =>
      [label, ...aliases].some((value) => value.toLocaleLowerCase().includes(query))
    );
    for (const [label, slug] of matches.slice(0, 6)) {
      const result = document.createElement("a");
      result.className = "tc-site-search-result";
      result.setAttribute("role", "option");
      result.href = new URL(`doctors/${slug}/index.html`, siteRoot).href;
      result.textContent = label;
      searchResults.append(result);
    }

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "tc-site-search-result";
      empty.textContent = "No matching doctors found.";
      searchResults.append(empty);
    }

    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  });

  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.blur();
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.querySelector(".tc-site-search").contains(event.target)) {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
    }
  });

  const clinicCssUrl = assetUrl("assets/community-clinic.css");
  if (!document.querySelector(`link[href="${clinicCssUrl}"]`)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = clinicCssUrl;
    document.head.appendChild(link);
  }

  const clinicJsUrl = assetUrl("assets/community-clinic.js");
  if (!document.querySelector(`script[src="${clinicJsUrl}"]`)) {
    const script = document.createElement("script");
    script.src = clinicJsUrl;
    script.dataset.whatsappNumber = "919438450966";
    document.body.appendChild(script);
  }

  document.querySelectorAll("[data-qr-instructions]").forEach((instructions) => {
    const message = instructions.querySelector(".qr-instructions-message");
    const toggle = instructions.querySelector("[data-qr-instructions-toggle]");
    if (!message || !toggle) {
      throw new Error("QR instructions require a message and toggle button.");
    }

    const collapse = () => {
      instructions.classList.remove("is-expanded");
      message.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Show QR code instructions");
    };

    let collapseTimer;
    toggle.addEventListener("click", () => {
      if (instructions.classList.contains("is-expanded")) {
        window.clearTimeout(collapseTimer);
        collapse();
        return;
      }

      window.clearTimeout(collapseTimer);
      instructions.classList.add("is-expanded");
      message.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Hide QR code instructions");
      collapseTimer = window.setTimeout(collapse, 3000);
    });
  });

  const phoneCountryCodeScript = document.createElement("script");
  phoneCountryCodeScript.src = assetUrl("assets/phone-country-code.js");
  document.body.appendChild(phoneCountryCodeScript);
})();
