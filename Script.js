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

const quickSearchForm = document.getElementById("quickSearchForm");
const searchStatus = document.getElementById("searchStatus");
const searchDate = document.getElementById("searchDate");

// Set this to the URL of your booking/supplier API when it is ready.
// The endpoint must return JSON such as: { "available": true, "message": "..." }.
const availabilityApiUrl = "";

searchDate.min = new Date().toISOString().split("T")[0];

function setSearchStatus(message, state = "") {
    searchStatus.textContent = message;
    searchStatus.className = `search-status ${state}`;
}

quickSearchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!quickSearchForm.reportValidity()) return;

    const formData = new FormData(quickSearchForm);
    const from = formData.get("from");
    const destination = formData.get("destination");
    const date = formData.get("travel_date");

    if (!availabilityApiUrl) {
        setSearchStatus(
            `Live availability has not been connected yet. Your request is ${from} to ${destination} on ${date}; contact Prime Travel to confirm it.`,
            "is-error"
        );
        return;
    }

    setSearchStatus("Checking live availability...");

    try {
        const query = new URLSearchParams({ from, destination, date });
        const response = await fetch(`${availabilityApiUrl}?${query}`);

        if (!response.ok) throw new Error("Availability service did not respond.");

        const result = await response.json();
        setSearchStatus(
            result.message || (result.available ? "Available for the selected date." : "Not available for the selected date."),
            result.available ? "is-available" : "is-unavailable"
        );
    } catch (error) {
        setSearchStatus("We could not check availability right now. Please try again or contact Prime Travel.", "is-error");
    }
});


/* ================= CONTACT FORM ================= */

// The contact form posts directly to FormSubmit, which emails every named field
// to the address in its action attribute. FormSubmit sends a one-time activation
// email to that inbox on the first submission.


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

const whatsappNumber = "252619280126";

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
