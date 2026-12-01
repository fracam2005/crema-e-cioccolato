/* ==========================================================
   CREMA & CIOCCOLATO
   INTERACTION SYSTEM 1.0
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* 01 — PRELOADER */

    const preloader = document.getElementById("preloader");

    /*if (preloader) {
        setTimeout(() => {
            preloader.style.transition = "opacity 0.7s ease";
            preloader.style.opacity = "0";
            preloader.style.pointerEvents = "none";

            setTimeout(() => {
                preloader.remove();
            }, 700);

        }, 900);
    } */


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