// =====================================
// CINEMATIC SOLAR ECLIPSE INTRO (5 seconds per page load)
// =====================================
(() => {
    const curtain = document.getElementById("curtain");
    if (!curtain) return;

    const video = curtain.querySelector(".curtain-video");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
        document.body.classList.add("page-revealing");
        curtain.classList.add("is-skipped");
        return;
    }

    const showFallback = () => curtain.classList.add("video-failed");
    if (video) {
        video.addEventListener("error", showFallback, { once: true });
        const playback = video.play();
        if (playback && typeof playback.catch === "function") playback.catch(showFallback);
    }

    window.setTimeout(() => curtain.classList.add("is-dimming"), 4000);
    window.setTimeout(() => {
        document.body.classList.add("page-revealing");
        curtain.classList.add("is-opening");
    }, 4700);
    window.setTimeout(() => curtain.remove(), 5000);
})();

// =====================================
// ROBOT CURSOR
// =====================================
(() => {
    const robot = document.getElementById("robotCursor");

    // Hindari error jika elemen robot tidak ditemukan.
    if (!robot) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let hasPointerMoved = false;
    let previousFrameTime = 0;

    function updatePointer(event) {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!hasPointerMoved) {
            currentX = targetX;
            currentY = targetY;
            robot.style.left = `${currentX}px`;
            robot.style.top = `${currentY}px`;
        }
        hasPointerMoved = true;
        robot.classList.add("visible");
    }

    // clientX/clientY dan position: fixed menjaga robot mengikuti
    // posisi kursor di layar meskipun halaman sedang di-scroll.
    document.addEventListener("pointermove", updatePointer, { passive: true });
    document.addEventListener("pointerleave", () => {
        hasPointerMoved = false;
        robot.classList.remove("visible");
    });

    function animateRobot(timestamp) {
        if (hasPointerMoved) {
            const elapsed = previousFrameTime ? timestamp - previousFrameTime : 16;
            const smoothing = 1 - Math.exp(-elapsed / 55);
            currentX += (targetX - currentX) * smoothing;
            currentY += (targetY - currentY) * smoothing;

            robot.style.left = `${currentX}px`;
            robot.style.top = `${currentY}px`;
        }

        previousFrameTime = timestamp;
        requestAnimationFrame(animateRobot);
    }

    animateRobot();
})();

// =====================================
// BACK BUTTON
// =====================================
(() => {
    const backButton = document.getElementById("backButton");

    if (!backButton) return;

    backButton.addEventListener("click", () => {
        // Kembali ke halaman sebelumnya pada riwayat browser.
        if (window.history.length > 1) {
            window.history.back();
        } else if (document.referrer) {
            window.location.href = document.referrer;
        } else {
            // Jika website dibuka langsung tanpa riwayat sebelumnya.
            window.location.hash = "home";
        }
    });
})();

// =====================================
// SCROLL POPUP
// =====================================
(() => {
    const aboutSection = document.getElementById("about");
    const popup = document.getElementById("scrollPopup");
    const closeButton = document.getElementById("scrollPopupClose");

    if (!aboutSection || !popup || !closeButton) return;

    const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
            popup.classList.add("is-visible");
            popup.setAttribute("aria-hidden", "false");
            document.body.classList.add("popup-open");
            observer.disconnect();
        }
    }, { threshold: 0.1 });

    observer.observe(aboutSection);

    closeButton.addEventListener("click", () => {
        popup.classList.remove("is-visible");
        popup.setAttribute("aria-hidden", "true");
        document.body.classList.remove("popup-open");
    });
})();
