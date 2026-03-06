const hamburger = document.querySelector(".hamburger");
const navList = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-list a");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        hamburger.classList.toggle("active");
        navList.classList.toggle("active");

        document.body.classList.toggle("menu-open");

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            hamburger.classList.remove("active");
            navList.classList.remove("active");
            document.body.classList.remove("menu-open");

        });

    });

}

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            section.classList.add("active");
        }

    });

});