// ================= TYPING EFFECT =================

const textArray = [
    "Full Stack Developer",
    "Backend Engineer",
    "AI/ML Enthusiast",
    "Java Developer",
    "Problem Solver"
];

let index = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const span = document.querySelector(".typing-text span");

    if (!span) return;

    let currentText = textArray[index];

    if (!deleting) {
        span.textContent = currentText.substring(0, charIndex++);
    } else {
        span.textContent = currentText.substring(0, charIndex--);
    }

    let speed = deleting ? 70 : 120;

    if (!deleting && charIndex === currentText.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        index++;
        if (index >= textArray.length)
            index = 0;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();



// ================= ACTIVE NAVBAR =================

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");

        }

    });

});




// ================= SCROLL REVEAL =================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: .2
});

document.querySelectorAll("section").forEach(sec => {

    observer.observe(sec);

});




// ================= PROJECT CARD STAGGER =================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card, i) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(80px)";

    setTimeout(() => {

        card.style.transition = "1s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0px)";

    }, 400 * i);

});




// ================= PARALLAX IMAGE =================

window.addEventListener("mousemove", e => {

    let x = (window.innerWidth / 2 - e.pageX) / 40;
    let y = (window.innerHeight / 2 - e.pageY) / 40;

    let image = document.querySelector(".home-img img");

    if (image) {

        image.style.transform =
            `translate(${x}px, ${y}px)`;

    }

});




// ================= SCROLL PROGRESS BAR =================

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.background = "#b74b4b";
progressBar.style.zIndex = "99999";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});




// ================= GLOW CURSOR =================

const cursor = document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});




// ================= COUNTER ANIMATION =================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const c = +counter.innerText;

        const increment = target / 100;

        if (c < target) {

            counter.innerText =
                `${Math.ceil(c + increment)}`;

            setTimeout(updateCounter, 20);

        }
        else {

            counter.innerText = target;

        }

    }

    updateCounter();

});