
/* =================================
   GAMING PORTFOLIO
   JAVASCRIPT INTERACTIONS
================================= */

// WAIT FOR THE WEBSITE TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION MENU

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Toggle navigation");
    menuButton.setAttribute("aria-expanded", "false");

    navbar.insertBefore(menuButton, navLinks);

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);

    });


    // CLOSE MENU AFTER CLICKING A LINK

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        });

    });


    // 2. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(
        ".section-title, .about-content, .hobby-card, .game-card, .contact p"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    // 3. ACTIVE NAVIGATION HIGHLIGHT

    const sections = document.querySelectorAll("section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active-link");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active-link");
            }

        });

    });


    // 4. PLAYER ONLINE STATUS

    const playerStatus = document.querySelector(".hero-image p");

    if (playerStatus) {

        playerStatus.style.animation = "statusGlow 1.5s infinite alternate";

        playerStatus.title = "Your player profile is online!";

    }


    // 5. WELCOME BUTTON INTERACTION

    const exploreButton = document.querySelector(".hero .btn");

    if (exploreButton) {

        exploreButton.addEventListener("click", function () {

            console.log("Welcome to my gaming portfolio!");

        });

    }


    // 6. FOOTER YEAR UPDATE

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.textContent =
            "© " + new Date().getFullYear() +
            " MY GAMING PORTFOLIO | PLAYER ONE";

    }


    console.log("GAMING PORTFOLIO SUCCESSFULLY LOADED!");

});
