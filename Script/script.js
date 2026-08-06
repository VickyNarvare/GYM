// Scroll Up Button & Fixed Nav Background
const scrollUp = document.querySelector(".scroll-up");
const navbar = document.querySelector("nav");
window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        scrollUp.classList.add("show-scroll");
    } else {
        scrollUp.classList.remove("show-scroll");
    }
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const rightNav = document.querySelector(".right_nav");
const navLinks = document.querySelectorAll(".right_nav ul li a");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    rightNav.classList.toggle("active");
    document.body.classList.toggle("menu-open");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        rightNav.classList.remove("active");
        document.body.classList.remove("menu-open");
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        hamburger.classList.remove("active");
        rightNav.classList.remove("active");
        document.body.classList.remove("menu-open");
    }
});

// Active Navigation on Scroll
const sections = document.querySelectorAll("section[id], header[id]");
const navItems = document.querySelectorAll(".link-container .link");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.querySelector("a").getAttribute("href") === `#${current}`) {
            item.classList.add("active");
        }
    });
});

// Counter Animation for Stats
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target + "+";
            }
        };
        updateCounter();
    });
};

// Intersection Observer for Stats Animation
const statsSection = document.querySelector(".stats");
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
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
