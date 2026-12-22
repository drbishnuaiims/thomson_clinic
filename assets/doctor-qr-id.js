(function () {
    const qrCode = document.getElementById("doctorQR");
    const qrBox = qrCode && qrCode.closest(".profile-qr");

    if (!qrCode || !qrBox) return;

    const profilePath = window.location.pathname
        .replace(/index\.html$/i, "")
        .replace(/\/+$/, "") + "/";
    const numericId = hashProfilePath(profilePath)[0] % 1000000;
    const identifier = "TC-" + numericId.toString().padStart(6, "0");

    const label = document.createElement("div");
    label.className = "profile-qr-id";
    label.textContent = identifier;
    label.setAttribute("aria-label", "Doctor profile ID " + identifier);
    qrBox.insertBefore(label, qrCode);

    const style = document.createElement("style");
    style.textContent = `
        .profile-qr-id {
            margin-bottom: 5px;
            color: #555;
            font-size: 7px;
            font-weight: 700;
            letter-spacing: 0.2px;
            line-height: 1;
            text-align: center;
            white-space: nowrap;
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
