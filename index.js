const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

function openMenu() {
    navLinks.classList.add('active');
    navOverlay.classList.add('active');
    const icon = hamburger.querySelector('i');
    icon.classList.remove('ri-menu-line');
    icon.classList.add('ri-close-line');
}

function closeMenu() {
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
    const icon = hamburger.querySelector('i');
    icon.classList.add('ri-menu-line');
    icon.classList.remove('ri-close-line');
}

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('active');
    isOpen ? closeMenu() : openMenu();
});

// Close menu when a link is clicked (mobile UX)
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close menu when clicking outside it (on the dimmed overlay)
navOverlay.addEventListener('click', closeMenu);

const plansButton = document.querySelector(".plansbtn");
plansButton.addEventListener("click", () => {
    document.querySelector(".invite-plans-head").scrollIntoView({behavior: smooth});
});