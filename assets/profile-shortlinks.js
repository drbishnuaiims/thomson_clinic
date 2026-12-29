(function () {
    const shortCode = new URLSearchParams(window.location.search).get("p");
    if (!shortCode) return;

    fetch("/shortlinks/profiles.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Short-link map request failed: " + response.status);
            }
            return response.json();
        })
        .then(function (shortlinks) {
            const profilePath = shortlinks[shortCode];
            if (typeof profilePath !== "string" || !profilePath.startsWith("/") || profilePath.startsWith("//")) {
                window.location.replace("/404.html");
                return;
            }
            window.location.replace(profilePath);
        })
        .catch(function (error) {
            console.error("Could not resolve profile short link:", error);
        });
})();
