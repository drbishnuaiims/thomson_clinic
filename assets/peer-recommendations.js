(function () {
    var script = document.currentScript;
    var hero = document.querySelector(".doctor-intro");

    if (!script || !hero) {
        console.error("Peer recommendations could not initialize on this profile.");
        return;
    }

    var catalog = {
        ananta: {
            name: "Dr. Ananta Kumar Agasti",
            role: "Senior Consultant – Gastroenterology & Hepatology",
            folder: "dr-ananta-kumar-agasti-senior-consultant-gastroenterologist-utkal-hospital-bhubaneswar",
            photo: "dr-anant-kumar-agasti-gastroenterologist.png"
        },
        antaryami: {
            name: "Dr. Antaryami Sahoo",
            role: "Senior Consultant – Radiation Oncology",
            folder: "dr-antaryami-sahoo-senior-consultant–radiation-oncology-capital-hospital-bhubaneswar",
            photo: "dr-antaryami-sahoo.jpg"
        },
        anushree: {
            name: "Dr. Anushree Mishra",
            role: "Consultant Psychologist & Therapist",
            folder: "dr-anushree-mishra-clinical-psychologist-aiims-bhubaneswar",
            photo: "dr-anushree-mishra-clinical-psychologist.png"
        },
        asit: {
            name: "Dr. Asit Kumar Mohanty",
            role: "Sr. Consultant & HOD – Radiation Oncology",
            folder: "dr-asit-kumar-mohanty-senior-consultant-hod-radiation-oncology-kims-bhubaneswar",
            photo: "dr-asit-kumar-mohanty.png"
        },
        aswini: {
            name: "Dr. Aswini Kumar Panigrahi",
            role: "Senior Nephrologist",
            folder: "dr-aswini-kumar-panigrahi-senior-consultant-nephrologist-apollo-hospital-hyderabad",
            photo: "dr-aswini-kumar-panigrahi.png"
        },
        bishnu: {
            name: "Dr. Bishnu Prasad Sahoo",
            role: "Consultant Neuropsychiatrist",
            folder: "dr-bishnu-prasad-sahoo-neuropsychiatrist-aiims-bhubaneswar",
            photo: "dr-bishnu-prasad-sahoo.jpeg"
        },
        byomakesh: {
            name: "Dr. Byomakesh Dikshit",
            role: "Consultant Cardiologist",
            folder: "dr-byomakesh-dikshit-senior-consultant-cardiologist-bhubaneswar",
            photo: "dr-byomakesh-dikshit.png"
        },
        debasish: {
            name: "Dr. Debasish Prusty",
            role: "Consultant Pediatrician",
            folder: "dr-debasish-prusty-consultant-pediatrician-bhubaneswar",
            photo: "dr-debasish-prusty.png"
        },
        deepak: {
            name: "Dr. Deepak Kumar Panigrahi",
            role: "General Medicine",
            folder: "dr-deepak-kumar-panigrahi-senior-consultant-general-medicine-burla",
            photo: "dr-deepak-kumar-panigrahi.png"
        },
        jyoti: {
            name: "Dr. Jyoti R. Senapati",
            role: "Consultant Orthopaedic Surgeon",
            folder: "dr-jyoti-senapati-consultant-orthopedic-surgeon-sports-medicine-arthroscopy-bhubaneswar-chennai",
            photo: "dr-jyoti-senapati-orthopedician-arthroscopy-sports-medicine-chennai-bhubaneswar.jpeg"
        },
        purbasha: {
            name: "Dr. Purbasha Mitra",
            role: "Consultant Neuropsychiatrist",
            folder: "dr-purbasha-mitra-consultant-neuropsychiatrist-aiims-bhubaneswar-nimhans-berhampore-west-bengal",
            photo: "dr-purbasha-mitra.jpeg"
        },
        priyabrata: {
            name: "Dr. Priyabrata Das",
            role: "Senior Consultant – Urology & Renal Transplant Surgery",
            folder: "dr-priyabrata-das-urologist-renal-transplant-surgeon-kims-bhubaneswar",
            photo: "dr-priyabrata-das-urologist.png"
        },
        sunil: {
            name: "Dr. Sunil Jaiswal",
            role: "Senior Consultant Surgical Oncologist",
            folder: "dr-sunil-jaiswal-senior-consultant-oncosurgery-kims-cancer-hospital-bhubaneswar",
            photo: "dr-sunil-jaiswal.png"
        },
        sushant: {
            name: "Dr. Sushant Mishra",
            role: "Senior Consultant – Cosmetic & Plastic Surgery",
            folder: "dr-sushant-mishra-senior-consultant-cosmetic-surgeon-bhubaneswar",
            photo: "Dr-Sushant-Mishra.png"
        },
        thitta: {
            name: "Dr. Thitta Mohanty",
            role: "Professor & Head, Respiratory Medicine",
            folder: "dr-thitta-mohanty-professor-respiratory-medicine-pgimer-capital-hospital-bhubaneswar",
            photo: "dr-thitta-mohanty.png"
        }
    };

    var recommendationIds = (script.getAttribute("data-recommendations") || "")
        .split(",")
        .map(function (id) { return id.trim(); })
        .filter(Boolean);
    var doctors = recommendationIds.map(function (id) { return catalog[id]; });

    if (!doctors.length || doctors.some(function (doctor) { return !doctor; })) {
        console.error("Peer recommendations contain no doctors or an unknown doctor ID.");
        return;
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function face(doctor) {
        var initials = doctor.name.replace(/^Dr\.\s*/, "").split(/\s+/)
            .map(function (word) { return word[0]; }).slice(0, 2).join("");
        var wrap = el("span", "rec-face", initials);
        var img = el("img");
        img.alt = "";
        img.hidden = true;
        img.dataset.photoSrc = "../" + doctor.folder + "/" + doctor.photo;
        img.onerror = function () { img.remove(); };
        wrap.appendChild(img);
        return wrap;
    }

    var box = el("div", "rec");
    var inner = el("div", "rec-in");
    var head = el("div", "rec-head");
    var expandButton = el("button", "rec-head-button");
    expandButton.type = "button";
    expandButton.setAttribute("aria-expanded", "false");
    expandButton.setAttribute("aria-controls", "recBody");

    var stack = el("span", "rec-stack");
    doctors.slice(0, 3).forEach(function (doctor) { stack.appendChild(face(doctor)); });

    var title = el("span", "rec-title", "Peer Recommendations");
    title.appendChild(el("small", "", "Recommended by " + doctors.length + " " +
        (doctors.length === 1 ? "doctor" : "doctors")));
    var expandLabel = el("span", "rec-expand-label", "View list");
    title.appendChild(expandLabel);
    expandButton.appendChild(title);

    var toggle = el("span", "rec-toggle");
    toggle.setAttribute("aria-hidden", "true");
    toggle.innerHTML = '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    expandButton.appendChild(toggle);

    var body = el("div", "rec-body");
    body.id = "recBody";
    var clip = el("div", "rec-clip");
    var photoControl = el("label", "rec-photo-control");
    photoControl.appendChild(el("span", "rec-photo-label", "Load doctor photos"));
    var photoCheckbox = el("input", "rec-photo-checkbox");
    photoCheckbox.type = "checkbox";
    photoCheckbox.setAttribute("aria-label", "Load peer recommendation doctor photos");
    var photoSwitch = el("span", "rec-photo-switch");
    photoSwitch.setAttribute("aria-hidden", "true");
    photoControl.appendChild(photoCheckbox);
    photoControl.appendChild(photoSwitch);
    var photoHint = el("div", "rec-photo-hint",
        "Slow connection? Turn off photos to save data and improve page loading speed.");
    photoHint.hidden = true;
    photoHint.setAttribute("role", "status");
    photoHint.setAttribute("aria-live", "polite");
    var list = el("div", "rec-list");

    doctors.forEach(function (doctor, index) {
        var row = el("a", "rec-doc");
        row.href = "../" + doctor.folder + "/index.html";
        row.target = "_blank";
        row.rel = "noopener";
        row.style.setProperty("--i", index);

        var info = el("span", "rec-info");
        info.appendChild(el("span", "rec-name", doctor.name));
        info.appendChild(el("span", "rec-role", doctor.role));
        row.appendChild(face(doctor));
        row.appendChild(info);
        list.appendChild(row);
    });

    photoCheckbox.addEventListener("change", function () {
        var enabled = photoCheckbox.checked;
        photoHint.hidden = !enabled;
        box.querySelectorAll(".rec-face img").forEach(function (img) {
            if (enabled) {
                if (!img.dataset.loaded) {
                    img.src = img.dataset.photoSrc;
                    img.dataset.loaded = "true";
                }
                img.hidden = false;
            } else {
                img.hidden = true;
            }
        });
    });

    var heading = el("div", "rec-heading");
    heading.appendChild(expandButton);
    heading.appendChild(photoControl);
    heading.appendChild(photoHint);
    head.appendChild(stack);
    head.appendChild(heading);

    clip.appendChild(list);
    body.appendChild(clip);
    inner.appendChild(head);
    inner.appendChild(body);
    box.appendChild(inner);

    expandButton.addEventListener("click", function () {
        var isOpen = box.classList.toggle("open");
        expandButton.setAttribute("aria-expanded", isOpen);
        expandLabel.textContent = isOpen ? "Hide list" : "View list";
    });
    box.addEventListener("click", function (event) { event.stopPropagation(); });

    hero.appendChild(box);
})();
