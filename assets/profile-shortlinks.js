(function () {
    const shortCode = new URLSearchParams(window.location.search).get("p");
    if (!shortCode) return;

    document.documentElement.classList.add("profile-shortlink-active");

    const style = document.createElement("style");
    style.textContent = `
        html.profile-shortlink-active,
        html.profile-shortlink-active body {
            min-height: 100%;
            margin: 0;
            background: #f5f5f7;
        }
        html.profile-shortlink-active body > :not(.profile-shortlink-status) {
            visibility: hidden !important;
        }
        .profile-shortlink-status {
            position: fixed;
            z-index: 2147483647;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 14px;
            background: #f5f5f7;
            color: #405867;
            font: 500 15px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            text-align: center;
        }
        .profile-shortlink-spinner {
            width: 32px;
            height: 32px;
            border: 3px solid #d9e1e5;
            border-top-color: #405867;
            border-radius: 50%;
            animation: profile-shortlink-spin .8s linear infinite;
        }
        .profile-shortlink-status a {
            color: #1769aa;
        }
        @keyframes profile-shortlink-spin {
            to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
            .profile-shortlink-spinner { animation-duration: 2s; }
        }
    `;
    document.head.appendChild(style);

    let statusMessage = "Opening doctor profile…";
    let failed = false;

    function renderStatus() {
        if (!document.body) return;

        const status = document.createElement("main");
        status.className = "profile-shortlink-status";
        status.setAttribute("role", failed ? "alert" : "status");

        if (!failed) {
            const spinner = document.createElement("span");
            spinner.className = "profile-shortlink-spinner";
            spinner.setAttribute("aria-hidden", "true");
            status.appendChild(spinner);
        }

        const message = document.createElement("p");
        message.textContent = statusMessage;
        status.appendChild(message);

        if (failed) {
            const homeLink = document.createElement("a");
            homeLink.href = "/";
            homeLink.textContent = "Go to Thomson Clinic home";
            status.appendChild(homeLink);
        }

        const previousStatus = document.querySelector(".profile-shortlink-status");
        if (previousStatus) previousStatus.remove();
        document.body.appendChild(status);
    }

    document.addEventListener("DOMContentLoaded", renderStatus, { once: true });

    fetch("/shortlinks/profiles.json", { cache: "no-cache" })
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Short-link map request failed: " + response.status);
            }
            return response.json();
        })
        .then(function (shortlinks) {
            const profilePath = shortlinks[shortCode];
            if (typeof profilePath !== "string" || !profilePath.startsWith("/") || profilePath.startsWith("//")) {
                throw new Error("No profile is mapped to short-link ID " + shortCode);
            }
            window.location.replace(profilePath);
        })
        .catch(function (error) {
            failed = true;
            statusMessage = "We couldn’t open this doctor profile. Please check the link and try again.";
            console.error("Could not resolve profile short link:", error);
            renderStatus();
        });
})();
