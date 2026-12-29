(() => {
  const script = document.currentScript;
  const whatsappNumber = script?.dataset.whatsappNumber;
  if (!whatsappNumber || !/^\d+$/.test(whatsappNumber)) {
    throw new Error("A valid Thomson Clinic WhatsApp number is required.");
  }

  const modal = document.createElement("div");
  modal.className = "join-team-modal";
  modal.id = "joinOurTeamModal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "joinTeamTitle");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <section class="join-team-dialog">
      <button class="join-team-close" type="button" aria-label="Close joining form">×</button>
      <p class="join-team-kicker">Thomson Clinic</p>
      <h2 id="joinTeamTitle">Join our team</h2>
      <p class="join-team-intro">Tell us about your clinical practice and the specialty you would like to join. Your details will be prepared as a WhatsApp message to Thomson Clinic.</p>
      <form class="join-team-form">
        <div class="join-team-form-grid">
          <label class="join-team-field">Full name *
            <input name="name" type="text" autocomplete="name" required>
          </label>
          <label class="join-team-field">Specialty *
            <select name="specialty" required>
              <option value="">Select your specialty</option>
              <option>Psychiatry</option>
              <option>Clinical Psychology</option>
              <option>Psychology / Therapy</option>
              <option>Psychiatric Social Work</option>
              <option>Neurology</option>
              <option>Neurosurgery</option>
              <option>Cardiology</option>
              <option>Nephrology</option>
              <option>Respiratory Medicine / Pulmonology</option>
              <option>Radiation Oncology</option>
              <option>Surgical Oncology</option>
              <option>Medical Oncology</option>
              <option>Orthopaedics</option>
              <option>Pediatrics</option>
              <option>Internal Medicine</option>
              <option>Dermatology</option>
              <option>Endocrinology / Diabetes</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label class="join-team-field join-team-conditional" data-other-specialty hidden>Other specialty *
            <input name="otherSpecialty" type="text" autocomplete="off">
          </label>
          <label class="join-team-field join-team-field-wide">Qualifications *
            <textarea name="qualifications" rows="3" placeholder="List degrees, institutions and relevant clinical training" required></textarea>
          </label>
          <label class="join-team-field">Years of experience *
            <input name="experience" type="number" min="0" max="80" step="1" inputmode="numeric" required>
          </label>
          <label class="join-team-field">Languages spoken
            <input name="languages" type="text" placeholder="e.g. Odia, Hindi, English">
          </label>
          <label class="join-team-field join-team-field-wide">Professional summary / approach to care
            <textarea name="summary" rows="3" placeholder="Briefly describe your clinical background and approach"></textarea>
          </label>
          <label class="join-team-field join-team-field-wide">Services / conditions treated
            <textarea name="services" rows="3" placeholder="List the main services or conditions you treat"></textarea>
          </label>
          <label class="join-team-field join-team-field-wide">Awards, research and publications
            <textarea name="awards" rows="3" placeholder="Optional"></textarea>
          </label>
          <label class="join-team-field join-team-field-wide">Peer recommendations
            <textarea name="recommendations" rows="2" placeholder="Optional - list recommending doctors by name"></textarea>
          </label>
          <label class="join-team-field">Current clinic / hospital
            <input name="practice" type="text" autocomplete="organization">
          </label>
          <label class="join-team-field">Phone / WhatsApp *
            <input name="phone" type="tel" autocomplete="tel" inputmode="tel" required>
          </label>
          <label class="join-team-field">Email *
            <input name="email" type="email" autocomplete="email" required>
          </label>
        </div>
        <section class="join-team-locations" aria-labelledby="joinTeamLocationsTitle">
          <div class="join-team-locations-heading">
            <div>
              <h3 id="joinTeamLocationsTitle">Practice locations &amp; availability</h3>
              <p>Add each clinic or online practice separately. You can add or remove locations and time slots.</p>
            </div>
            <button class="join-team-add-location" type="button" data-add-location>+ Add location</button>
          </div>
          <div class="join-team-location-list" data-location-list></div>
        </section>
        <fieldset class="join-team-doctorjet">
          <legend>Do you have a DoctorJet profile? *</legend>
          <div class="join-team-radio-options">
            <label><input type="radio" name="doctorjet" value="yes" required> Yes</label>
            <label><input type="radio" name="doctorjet" value="no" required> No</label>
          </div>
          <div class="join-team-conditional" data-doctorjet-link hidden>
            <label class="join-team-field">DoctorJet profile link (if available)
              <input name="doctorjetLink" type="url" inputmode="url" pattern="https?://.+" title="Enter a link beginning with http:// or https://" placeholder="https://doctorjet.in/...">
            </label>
            <p class="join-team-guidance">If you have a profile, please share its QR code or link in the WhatsApp chat. If you do not have the link handy, you can send the QR code there.</p>
          </div>
          <p class="join-team-guidance" data-doctorjet-create hidden>Please create a DoctorJet profile, then share its link or QR code in the WhatsApp chat.</p>
        </fieldset>
        <button class="join-team-submit" type="submit">Continue to WhatsApp</button>
        <p class="join-team-privacy">Your information is not stored or submitted to a server. WhatsApp opens with a prepared message; review and send it there.</p>
      </form>
    </section>
  `;
  document.body.append(modal);

  const form = modal.querySelector("form");
  const closeButton = modal.querySelector(".join-team-close");
  const specialty = form.elements.namedItem("specialty");
  const otherSpecialty = modal.querySelector("[data-other-specialty]");
  const doctorjetLink = modal.querySelector("[data-doctorjet-link]");
  const doctorjetCreate = modal.querySelector("[data-doctorjet-create]");
  const locationList = modal.querySelector("[data-location-list]");
  let nextLocationId = 0;
  let previousFocus;

  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const createTimeSlot = () => {
    const row = document.createElement("div");
    row.className = "join-team-slot-row";
    row.setAttribute("data-time-slot", "");
    row.innerHTML = `
      <label class="join-team-field">From
        <input type="time" data-slot-start>
      </label>
      <label class="join-team-field">To
        <input type="time" data-slot-end>
      </label>
      <button class="join-team-remove-time" type="button" data-remove-time-slot aria-label="Remove time slot">Remove</button>
    `;
    return row;
  };

  const createLocationCard = () => {
    const locationId = nextLocationId++;
    const card = document.createElement("fieldset");
    card.className = "join-team-location-card";
    card.setAttribute("data-location-card", "");
    card.innerHTML = `
      <legend>Practice location <span data-location-number></span></legend>
      <button class="join-team-remove-location" type="button" data-remove-location>Remove location</button>
      <div class="join-team-location-fields">
        <label class="join-team-field">City / area *
          <input type="text" data-location-field="city" placeholder="e.g. Lucknow or Online" required>
        </label>
        <label class="join-team-field">Clinic / hospital
          <input type="text" data-location-field="clinic" autocomplete="organization">
        </label>
        <label class="join-team-field join-team-field-wide">Practice address or online details
          <textarea data-location-field="address" rows="2" placeholder="Optional"></textarea>
        </label>
      </div>
      <fieldset class="join-team-choice-group">
        <legend>Consultation mode *</legend>
        <div class="join-team-choice-options">
          <label><input type="radio" name="location-mode-${locationId}" data-location-mode value="In-person / offline" required> In-person / offline</label>
          <label><input type="radio" name="location-mode-${locationId}" data-location-mode value="Online" required> Online</label>
          <label><input type="radio" name="location-mode-${locationId}" data-location-mode value="Both (in-person and online)" required> Both</label>
        </div>
      </fieldset>
      <fieldset class="join-team-choice-group">
        <legend>Consultation fee *</legend>
        <div class="join-team-choice-options">
          <label><input type="radio" name="location-fee-${locationId}" data-fee-type value="fixed" required> Fixed amount</label>
          <label><input type="radio" name="location-fee-${locationId}" data-fee-type value="clinic" required> To be decided by clinic</label>
        </div>
        <div class="join-team-fee-amount" data-fee-amount hidden>
          <label class="join-team-field">Custom amount (INR) *
            <input type="number" data-location-field="feeAmount" min="0" step="any" inputmode="decimal">
          </label>
        </div>
      </fieldset>
      <fieldset class="join-team-choice-group">
        <legend>Available days</legend>
        <div class="join-team-day-options">
          ${weekdays.map((day) => `<label><input type="checkbox" data-location-day value="${day}"> ${day}</label>`).join("")}
        </div>
      </fieldset>
      <div class="join-team-time-section">
        <div class="join-team-time-heading">
          <span>Time slots</span>
          <button class="join-team-add-time" type="button" data-add-time-slot>+ Add time slot</button>
        </div>
        <div class="join-team-time-slots" data-time-slots></div>
      </div>
    `;
    card.querySelector("[data-time-slots]").append(createTimeSlot());
    return card;
  };

  const refreshLocationNumbers = () => {
    const cards = Array.from(locationList.querySelectorAll("[data-location-card]"));
    cards.forEach((card, index) => {
      card.querySelector("[data-location-number]").textContent = String(index + 1);
      const removeButton = card.querySelector("[data-remove-location]");
      removeButton.disabled = cards.length === 1;
      removeButton.setAttribute("aria-label", `Remove practice location ${index + 1}`);
    });
  };

  const updateFeeAmount = (card) => {
    const fixedFee = card.querySelector("[data-fee-type]:checked")?.value === "fixed";
    const amountField = card.querySelector("[data-location-field='feeAmount']");
    card.querySelector("[data-fee-amount]").hidden = !fixedFee;
    amountField.required = fixedFee;
    if (!fixedFee) amountField.value = "";
  };

  locationList.append(createLocationCard());
  refreshLocationNumbers();

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("join-team-open");
    previousFocus?.focus();
  };

  const open = () => {
    previousFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("join-team-open");
    closeButton.focus();
  };

  const updateSpecialty = () => {
    const isOther = specialty.value === "Other";
    otherSpecialty.hidden = !isOther;
    otherSpecialty.querySelector("input").required = isOther;
  };

  const updateDoctorjet = () => {
    const answer = form.elements.namedItem("doctorjet").value;
    doctorjetLink.hidden = answer !== "yes";
    doctorjetCreate.hidden = answer !== "no";
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".join-team-trigger, .tc-site-join-trigger");
    if (trigger) {
      event.preventDefault();
      const nav = trigger.closest("nav");
      const menuButton = nav?.parentElement?.querySelector(
        ".tc-site-menu-toggle, .menu-toggle, #mobileMenu"
      );
      if (nav?.classList.contains("open") || nav?.classList.contains("is-open")) {
        nav.classList.remove("open", "is-open");
        if (menuButton) {
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation");
          menuButton.textContent = "☰";
          menuButton.focus();
        }
      }
      open();
    }
  });

  closeButton.addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) close();
  });
  specialty.addEventListener("change", updateSpecialty);
  form.querySelectorAll('input[name="doctorjet"]').forEach((input) => {
    input.addEventListener("change", updateDoctorjet);
  });

  form.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.matches("[data-add-location]")) {
      const card = createLocationCard();
      locationList.append(card);
      refreshLocationNumbers();
      card.querySelector('[data-location-field="city"]').focus();
      return;
    }

    if (button.matches("[data-remove-location]")) {
      const cards = locationList.querySelectorAll("[data-location-card]");
      if (cards.length > 1) {
        button.closest("[data-location-card]").remove();
        refreshLocationNumbers();
      }
      return;
    }

    if (button.matches("[data-add-time-slot]")) {
      button.closest("[data-location-card]")
        .querySelector("[data-time-slots]")
        .append(createTimeSlot());
      return;
    }

    if (button.matches("[data-remove-time-slot]")) {
      button.closest("[data-time-slot]").remove();
    }
  });

  form.addEventListener("change", (event) => {
    if (event.target.matches("[data-fee-type]")) {
      updateFeeAmount(event.target.closest("[data-location-card]"));
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    locationList.querySelectorAll("[data-time-slot]").forEach((row) => {
      const start = row.querySelector("[data-slot-start]");
      const end = row.querySelector("[data-slot-end]");
      start.setCustomValidity(end.value && !start.value ? "Enter a start time." : "");
      end.setCustomValidity(start.value && !end.value ? "Enter an end time." : "");
    });
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (name) => String(data.get(name) || "").trim();
    const doctorjetAnswer = data.get("doctorjet");
    const specialtyValue = data.get("specialty") === "Other"
      ? value("otherSpecialty")
      : value("specialty");
    const locations = Array.from(locationList.querySelectorAll("[data-location-card]")).map((card) => {
      const field = (name) => card.querySelector(`[data-location-field="${name}"]`)?.value.trim() || "";
      const feeType = card.querySelector("[data-fee-type]:checked").value;
      const mode = card.querySelector("[data-location-mode]:checked").value;
      const days = Array.from(card.querySelectorAll("[data-location-day]:checked"))
        .map((input) => input.value)
        .join(", ");
      const timeSlots = Array.from(card.querySelectorAll("[data-time-slot]"))
        .map((row) => {
          const start = row.querySelector("[data-slot-start]").value;
          const end = row.querySelector("[data-slot-end]").value;
          return start && end ? `${start} to ${end}` : "";
        })
        .filter(Boolean);

      return {
        city: field("city"),
        clinic: field("clinic"),
        address: field("address"),
        mode,
        fee: feeType === "fixed" ? `₹${field("feeAmount")}` : "To be decided by clinic",
        days,
        timeSlots,
      };
    });
    const locationMessage = locations.map((location, index) => [
      `*${index + 1}. ${location.city}*`,
      location.clinic ? `Clinic / hospital: ${location.clinic}` : "",
      location.address ? `Address / online details: ${location.address}` : "",
      `Consultation mode: ${location.mode}`,
      `Consultation fee: ${location.fee}`,
      `Available days: ${location.days || "Not specified"}`,
      `Time slots: ${location.timeSlots.length ? location.timeSlots.join(", ") : "Not specified"}`,
    ].filter(Boolean).join("\n")).join("\n\n");
    const message = [
      "*THOMSON CLINIC — DOCTOR JOINING REQUEST*",
      "",
      `*Name:* ${value("name")}`,
      `*Specialty:* ${specialtyValue}`,
      `*Qualifications:* ${value("qualifications")}`,
      `*Years of experience:* ${value("experience")}`,
      value("practice") ? `*Current clinic / hospital:* ${value("practice")}` : "",
      value("summary") ? `*Professional summary / approach:* ${value("summary")}` : "",
      value("services") ? `*Services / conditions treated:* ${value("services")}` : "",
      value("languages") ? `*Languages spoken:* ${value("languages")}` : "",
      value("awards") ? `*Awards, research and publications:* ${value("awards")}` : "",
      value("recommendations") ? `*Peer recommendations:* ${value("recommendations")}` : "",
      "",
      "*PRACTICE LOCATIONS & AVAILABILITY*",
      locationMessage,
      "",
      `*Phone / WhatsApp:* ${window.getPhoneNumberWithCountryCode(form.elements.namedItem("phone"))}`,
      `*Email:* ${value("email")}`,
      "",
      `*Do you have a DoctorJet profile?* ${doctorjetAnswer === "yes" ? "Yes" : "No"}`,
      doctorjetAnswer === "yes"
        ? (data.get("doctorjetLink").trim()
          ? `*DoctorJet profile link:* ${data.get("doctorjetLink").trim()}\nPlease share your DoctorJet QR code in this WhatsApp chat if available.`
          : "Please share your DoctorJet QR code or profile link in this WhatsApp chat.")
        : "Please create a DoctorJet profile, then share its link or QR code in this WhatsApp chat.",
    ].filter(Boolean).join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    close();
  });
})();
