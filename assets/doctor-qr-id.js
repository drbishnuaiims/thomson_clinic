(function () {
    const qrCode = document.getElementById("doctorQR");
    const qrBox = qrCode && qrCode.closest(".profile-qr");

    if (!qrCode || !qrBox) return;

    const profilePath = window.location.pathname
        .replace(/index\.html$/i, "")
        .replace(/\/+$/, "") + "/";
    const numericId = hashProfilePath(profilePath)[0] % 1000000;
    const identifier = "TC-" + numericId.toString().padStart(6, "0");

    const label = document.createElement("button");
    label.type = "button";
    label.className = "profile-qr-id";
    label.append(document.createTextNode(identifier));
    const copyIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    copyIcon.setAttribute("viewBox", "0 0 16 16");
    copyIcon.setAttribute("width", "10");
    copyIcon.setAttribute("height", "10");
    copyIcon.setAttribute("aria-hidden", "true");
    const copyIconBack = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    copyIconBack.setAttribute("x", "5");
    copyIconBack.setAttribute("y", "2");
    copyIconBack.setAttribute("width", "8");
    copyIconBack.setAttribute("height", "10");
    copyIconBack.setAttribute("rx", "1.5");
    copyIconBack.setAttribute("fill", "none");
    copyIconBack.setAttribute("stroke", "currentColor");
    copyIconBack.setAttribute("stroke-width", "1.5");
    copyIcon.append(copyIconBack);
    const copyIconFront = document.createElementNS("http://www.w3.org/2000/svg", "path");
    copyIconFront.setAttribute("d", "M3 5v8a1 1 0 0 0 1 1h6");
    copyIconFront.setAttribute("fill", "none");
    copyIconFront.setAttribute("stroke", "currentColor");
    copyIconFront.setAttribute("stroke-width", "1.5");
    copyIconFront.setAttribute("stroke-linecap", "round");
    copyIcon.append(copyIconFront);
    label.append(copyIcon);
    label.setAttribute("aria-label", "Copy doctor profile ID " + identifier);
    label.title = "Tap to copy";
    qrBox.insertBefore(label, qrBox.querySelector(".qr-instructions") || null);

    async function copyIdentifier() {
        try {
            await navigator.clipboard.writeText(identifier);
        } catch (error) {
            const textarea = document.createElement("textarea");
            textarea.value = identifier;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            textarea.remove();
        }

        label.classList.add("copied");
        label.setAttribute("aria-label", "Copied doctor profile ID " + identifier);
        window.setTimeout(function () {
            label.classList.remove("copied");
            label.setAttribute("aria-label", "Copy doctor profile ID " + identifier);
        }, 1200);
    }

    label.addEventListener("click", copyIdentifier);

    const style = document.createElement("style");
    style.textContent = `
        .profile-qr-id {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 4px;
            margin-top: 5px;
            min-height: 18px;
            padding: 5px 8px;
            color: #315d68;
            background: #e8f3f4;
            border: 0;
            border-radius: 999px;
            cursor: pointer;
            font-size: 7px;
            font-weight: 700;
            letter-spacing: 0.2px;
            line-height: 1;
            text-align: center;
            white-space: nowrap;
            touch-action: manipulation;
        }
        .profile-qr-id:focus-visible {
            outline: 2px solid #4b7e8a;
            outline-offset: 1px;
        }
        .profile-qr-id.copied {
            color: #2c7659;
            background: #e6f3eb;
        }
        .profile-qr {
            border: 0 !important;
        }
    `;
    document.head.appendChild(style);

    function hashProfilePath(path) {
        let h1 = 1779033703;
        let h2 = 3144134277;
        let h3 = 1013904242;
        let h4 = 2773480762;

        for (let i = 0; i < path.length; i++) {
            const character = path.charCodeAt(i);
            h1 = h2 ^ Math.imul(h1 ^ character, 597399067);
            h2 = h3 ^ Math.imul(h2 ^ character, 2869860233);
            h3 = h4 ^ Math.imul(h3 ^ character, 951274213);
            h4 = h1 ^ Math.imul(h4 ^ character, 2716044179);
        }

        h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
        h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
        h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213);
        h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179);

        return [
            (h1 ^ h2 ^ h3 ^ h4) >>> 0,
            (h2 ^ h1) >>> 0,
            (h3 ^ h1) >>> 0,
            (h4 ^ h1) >>> 0
        ];
    }
})();
