document.documentElement.classList.add("js");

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

// Counter Animation
const animateCounter = (stat, target) => {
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
};

// Stats Section Counter
const statNumbers = document.querySelectorAll(".stat-number");
let statsAnimated = false;

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"));
        animateCounter(stat, target);
    });
};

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

// Hero Stats Counter (animate on load)
const heroStatNumbers = document.querySelectorAll(".hero-stat-number");
if (heroStatNumbers.length) {
    heroStatNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"));
        animateCounter(stat, target);
    });
}

// Scroll Reveal
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll("[data-reveal]").forEach(el => {
    const delay = el.getAttribute("data-reveal-delay");
    if (delay) {
        el.style.transitionDelay = delay;
    }
    revealObserver.observe(el);
});

// Button Ripple Effect
const rippleTargets = document.querySelectorAll(
    ".membership-btn, .btn-secondary, .newsletter-form button, .scroll-up"
);

rippleTargets.forEach(btn => {
    btn.addEventListener("click", function (e) {
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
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
