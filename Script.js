/* =====================================================
   PRIME TRAVEL AGENCY & TOURISM
   JAVASCRIPT
===================================================== */


/* ================= HEADER ================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* ================= MOBILE MENU ================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

});


/* Close menu after clicking link */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

    });

});


/* ================= ACTIVE NAVIGATION ================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ================= BOOKING TABS ================= */

const bookingTabs = document.querySelectorAll(".booking-tab");

bookingTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        bookingTabs.forEach(item => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

    });

});


/* ================= SEARCH ================= */

const searchButton = document.querySelector(".search-btn");

searchButton.addEventListener("click", () => {

    const from = document.querySelector(
        '.input-box:nth-of-type(1) input'
    ).value;

    const to = document.querySelector(
        '.input-box:nth-of-type(2) input'
    ).value;

    if (!from || !to) {

        alert(
            "Please enter your departure city and destination."
        );

        return;

    }

    alert(
        `Thank you! We will help you find travel options from ${from} to ${to}.`
    );

});


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value;

    alert(
        `Thank you ${name}! Your inquiry has been received. Prime Travel will contact you shortly.`
    );

    contactForm.reset();

});


/* ================= CURRENT YEAR ================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ================= WHATSAPP ================= */

/*
   CHANGE THIS NUMBER TO YOUR REAL WHATSAPP NUMBER.

   Example:
   Somalia number:
   +252 61 1234567

   WhatsApp format:
   252611234567
*/

const whatsappNumber = "252610000000";

const whatsappMessage =
    encodeURIComponent(
        "Hello Prime Travel Agency & Tourism, I would like to know more about your travel services."
    );

const whatsappButton =
    document.querySelector(".whatsapp");

whatsappButton.href =
    `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;


/* ================= SMOOTH CTA ================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});