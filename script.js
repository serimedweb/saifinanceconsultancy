/*
===========================================
Sai Finance Consultancy
script.js
===========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Sticky Header
    // ==========================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });


    // ==========================
    // Smooth Scrolling
    // ==========================

    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth",
                    block: "start"

                });

            }

        });

    });


    // ==========================
    // Reveal Animation
    // ==========================

    const revealElements = document.querySelectorAll(
        ".feature-card, .service-card, .bank-grid div, .process-grid div, .contact-info, .contact-form"
    );

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(element => {

        element.classList.add("hidden");

        observer.observe(element);

    });


    // ==========================
    // Active Navigation
    // ==========================

    const sections = document.querySelectorAll("section");

    const menuLinks = document.querySelectorAll("nav a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.pageYOffset >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        menuLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });


    // ==========================
    // Contact Form
    // ==========================

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = this.querySelector('input[type="text"]').value.trim();

            const email = this.querySelector('input[type="email"]').value.trim();

            const phone = this.querySelector('input[type="tel"]').value.trim();

            const message = this.querySelector("textarea").value.trim();

            if (!name || !email || !phone) {

                alert("Please fill all required fields.");

                return;

            }

            alert(
                "Thank you, " +
                name +
                "! Your enquiry has been received.\n\nOur team will contact you shortly."
            );

            this.reset();

        });

    }


    // ==========================
    // Button Ripple Effect
    // ==========================

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(this.clientWidth, this.clientHeight);

            circle.style.width = circle.style.height = diameter + "px";

            circle.style.left =
                e.clientX - this.getBoundingClientRect().left - diameter / 2 + "px";

            circle.style.top =
                e.clientY - this.getBoundingClientRect().top - diameter / 2 + "px";

            circle.classList.add("ripple");

            const ripple = this.querySelector(".ripple");

            if (ripple) {

                ripple.remove();

            }

            this.appendChild(circle);

        });

    });


    // ==========================
    // Counter Animation
    // ==========================

    const counters = document.querySelectorAll(".counter");

    const speed = 100;

    counters.forEach(counter => {

        const updateCounter = () => {

            const target = +counter.getAttribute("data-target");

            const count = +counter.innerText;

            const increment = target / speed;

            if (count < target) {

                counter.innerText = Math.ceil(count + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

});