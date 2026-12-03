/* ==========================================================
   CREMA & CIOCCOLATO
   INTERACTION SYSTEM 1.0
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

   

/* 01 — VIDEO PRELOADER */

const preloader = document.getElementById("preloader");
const preloaderVideo = document.getElementById("preloader-video");

if (preloader && preloaderVideo) {

    let preloaderClosed = false;

    function hidePreloader() {
        if (preloaderClosed) return;

        preloaderClosed = true;
        preloader.classList.add("is-hidden");

        setTimeout(() => {
            preloader.remove();
        }, 400);
    }

    // Mostra il video dall'inizio
    preloaderVideo.currentTime = 0;

    // Chiude il preloader dopo circa 2 secondi
    const preloaderTimer = setTimeout(hidePreloader, 2000);

    // Se il video termina prima, chiude subito
    preloaderVideo.addEventListener("ended", () => {
        clearTimeout(preloaderTimer);
        hidePreloader();
    }, { once: true });

    // Se il video non funziona, mostra comunque la Home
    preloaderVideo.addEventListener("error", () => {
        clearTimeout(preloaderTimer);
        hidePreloader();
    }, { once: true });

    preloaderVideo.play().catch(() => {
        clearTimeout(preloaderTimer);
        hidePreloader();
    });

} else if (preloader) {
    preloader.classList.add("is-hidden");
    setTimeout(() => preloader.remove(), 400);
}


    /* 02 — HEADER SCROLL */

    const header = document.getElementById("header");

    function updateHeader() {
        if (!header) return;

        if (window.scrollY > 60) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* 03 — MOBILE NAVIGATION */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("is-open");

            menuToggle.classList.toggle("is-active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("is-open");
                menuToggle.classList.remove("is-active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    /* 04 — SCROLL REVEAL */

    const revealElements = document.querySelectorAll(
        ".hero-content, .about-content, .about-image, " +
        ".specialties-heading, .specialty-card, " +
        ".experience-content, .gallery-heading, " +
        ".gallery-item, .contacts-content"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* 05 — SMOOTH ANCHOR NAVIGATION */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    console.log("Crema & Cioccolato — Website initialized.");

});
/* ==========================================================
   EVENTI — AUTOMATIC HORIZONTAL SLIDER
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.querySelector(".events-slider");
    const track = document.querySelector(".events-track");
    const slides = document.querySelectorAll(".events-slide");
    const indicators = document.querySelector(".events-indicators");

    if (!slider || !track || !slides.length || !indicators) return;

    let currentSlide = 0;
    let autoplay;

    // Crea gli indicatori
    slides.forEach((slide, index) => {

        const button = document.createElement("button");

        button.setAttribute("aria-label", "Mostra immagine " + (index + 1));

        button.addEventListener("click", () => {
            goToSlide(index);
            restartAutoplay();
        });

        indicators.appendChild(button);

    });

    const dots = indicators.querySelectorAll("button");

    function goToSlide(index) {

        currentSlide = index;

        track.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });

    }

    function nextSlide() {

        const next = (currentSlide + 1) % slides.length;

        goToSlide(next);

    }

    function startAutoplay() {

        autoplay = setInterval(nextSlide, 2000);

    }

    function restartAutoplay() {

        clearInterval(autoplay);
        startAutoplay();

    }

    // Pausa quando il visitatore interagisce con lo slider
    slider.addEventListener("mouseenter", () => clearInterval(autoplay));

    slider.addEventListener("mouseleave", startAutoplay);

    // Stato iniziale
    goToSlide(0);
    startAutoplay();

});