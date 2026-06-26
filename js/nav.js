document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch("./components/navbar.html");
        if (!response.ok) {
            throw new Error("No se pudo cargar el navbar.");
        }

        const html = await response.text();
        document.body.insertAdjacentHTML("afterbegin", html);
        addDynamicStyles();
        initializeMobileMenu();
        initializeSearchModal();
    } catch (error) {
        console.error("Error loading navbar:", error);
    }
});

function initializeMobileMenu() {
    const mobileMenu = document.getElementById("mobile-menu");
    const menuButton = document.getElementById("mobile-menu-button");
    const closeButton = document.getElementById("close-menu");
    const overlay = document.getElementById("menu-overlay");

    if (!mobileMenu || !menuButton) return;
    let menuOpen = false;

    function changeIcon(open) {
        const icon = menuButton.querySelector("i");
        if (!icon) return;
        icon.classList.toggle("fa-bars", !open);
        icon.classList.toggle("fa-times", open);
    }

    function lockScroll(lock) {
        document.body.style.overflow = lock ? "hidden" : "";
        document.documentElement.style.overflow = lock ? "hidden" : "";
    }

    function openMenu() {
        if (menuOpen) return;
        menuOpen = true;
        mobileMenu.classList.remove("-translate-x-full");
        overlay?.classList.remove("hidden");
        mobileMenu.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "true");
        changeIcon(true);
        lockScroll(true);
        closeButton?.focus();
    }

    function closeMenu() {
        if (!menuOpen) return;
        menuOpen = false;
        mobileMenu.classList.add("-translate-x-full");
        overlay?.classList.add("hidden");
        mobileMenu.setAttribute("aria-hidden", "true");
        menuButton.setAttribute("aria-expanded", "false");
        changeIcon(false);
        lockScroll(false);
        menuButton.focus();
    }

    menuButton.addEventListener("click", openMenu);
    closeButton?.addEventListener("click", closeMenu);
    overlay?.addEventListener("click", closeMenu);
    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeMenu();
        }
    });
}

function initializeSearchModal() {
    const modal = document.getElementById("search-modal");
    const desktopButton = document.getElementById("search-button");
    const mobileButton = document.getElementById("mobile-search-button");
    const closeButton = document.getElementById("close-search");

    if (!modal) return;
    function lockScroll(lock) {
        document.body.style.overflow = lock ? "hidden" : "";
        document.documentElement.style.overflow = lock ? "hidden" : "";
    }

    function openModal() {
        modal.classList.remove("none");
        modal.classList.add("anim");
        modal.setAttribute("aria-hidden", "false");
        lockScroll(true);
        setTimeout(() => {
            modal.querySelector("input[name='q']")?.focus();
        }, 100);
    }

    function closeModal() {
        modal.classList.add("none");
        modal.classList.remove("anim");
        modal.setAttribute("aria-hidden", "true");
        lockScroll(false);
    }

    desktopButton?.addEventListener("click", openModal);
    mobileButton?.addEventListener("click", openModal);
    closeButton?.addEventListener("click", closeModal);
    modal.addEventListener("click", e => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

function addDynamicStyles() {
    if (document.getElementById("navbar-style")) return;
    const style = document.createElement("style");
    style.id = "navbar-style";

    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
        
        .anim {
            animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .none {
            display:none !important;
        }
        
        /* Estilos para el menú móvil */
        .-translate-x-full {
            transform: translateX(-100%);
        }
        
        #mobile-menu {
            transition: transform 0.3s ease-in-out;
        }
        
        #menu-overlay {
            background-color: rgba(0, 0, 0, 0.5);
        }
    `;
    document.head.appendChild(style);
}