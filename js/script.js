
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const menuDrawer = document.getElementById("menuDrawer");
const menuOverlay = document.getElementById("menuOverlay");

// Buka menu
menuBtn.addEventListener("click", () => {
    menuDrawer.classList.add("active");
    menuOverlay.classList.add("active");
});

// Tutup melalui tombol X
closeMenu.addEventListener("click", () => {
    menuDrawer.classList.remove("active");
    menuOverlay.classList.remove("active");
});

// Tutup saat area luar menu diklik
menuOverlay.addEventListener("click", () => {
    menuDrawer.classList.remove("active");
    menuOverlay.classList.remove("active");
});

// Tutup setelah memilih halaman
document.querySelectorAll(".menu-drawer nav a").forEach(link => {
    link.addEventListener("click", () => {
        menuDrawer.classList.remove("active");
        menuOverlay.classList.remove("active");
    });
});

// WHATSAPP BRANCH POPUP

const waModal = document.getElementById("waModal");
const openWaModal = document.getElementById("openWaModal");
const closeWaModal = document.getElementById("closeWaModal");

if (waModal && openWaModal && closeWaModal) {

    openWaModal.addEventListener("click", () => {
        waModal.classList.add("active");
    });

    closeWaModal.addEventListener("click", () => {
        waModal.classList.remove("active");
    });

    waModal.addEventListener("click", (event) => {
        if (event.target === waModal) {
            waModal.classList.remove("active");
        }
    });

}