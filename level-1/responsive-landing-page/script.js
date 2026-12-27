

// ---------- Scroll reveal ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
 
if (!reduceMotion.matches && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
 
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target); // animate only once
            });
        },
        { threshold: 0.15 }
    );
 
    document.querySelectorAll(".feature-card, .about").forEach((element) => {
        // Added by JS, so content stays visible if the script fails
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}
 
// ---------- Active navigation ----------
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sections = navLinks.map((link) =>
    document.querySelector(link.getAttribute("href"))
);
 
let ticking = false;
 
function updateActiveLink() {
    // A section becomes current once its top passes 40% of the screen height
    const marker = window.innerHeight * 0.4;
    let current = 0;
 
    sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= marker) {
            current = index;
        }
    });
 
    // The footer is short and may never reach the marker
    const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
 
    if (atBottom) {
        // Keep the tapped link (e.g. About) if its section is still fully in view
        const tapped = sections.findIndex(
            (section) => section && `#${section.id}` === location.hash
        );
        const stillInView =
            tapped >= 0 && sections[tapped].getBoundingClientRect().top >= 0;
 
        current = stillInView ? tapped : sections.length - 1;
    }
 
    navLinks.forEach((link, index) => {
        if (index === current) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
 
    ticking = false;
}
 
function requestUpdate() {
    if (ticking) return;
 
    ticking = true;
    requestAnimationFrame(updateActiveLink);
}
 
window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);
window.addEventListener("hashchange", requestUpdate);
updateActiveLink();
 