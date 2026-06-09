const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const siteNav = document.querySelector("[data-site-nav]");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");

const toggleMenu = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    siteNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
};

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    toggleMenu(!isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
});

const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Smooth count-up animation for the results section.
const animateCounter = (counter) => {
    if (counter.dataset.animated === "true") {
        return;
    }

    counter.dataset.animated = "true";

    const target = Number(counter.dataset.counter);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * easedProgress);

        counter.textContent = value.toLocaleString("fr-FR");

        if (progress < 1) {
            requestAnimationFrame(tick);
        }
    };

    requestAnimationFrame(tick);
};

// Reveals sections only when they enter the viewport.
const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.14,
        rootMargin: "0px 0px -8% 0px",
    }
);

const counterObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            animateCounter(entry.target);
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.35,
    }
);

revealItems.forEach((item) => revealObserver.observe(item));
counters.forEach((counter) => counterObserver.observe(counter));
