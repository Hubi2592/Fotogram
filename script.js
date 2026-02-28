const images = [
    "./assets/images/camelion.jpg",
    "./assets/images/coyote.jpg",
    "./assets/images/iceland.jpg",
    "./assets/images/niagara-falls.jpg",
    "./assets/images/pelicans.jpg",
    "./assets/images/parakeet.jpg",
    "./assets/images/seaturtel.jpg",
    "./assets/images/beach.jpg",
    "./assets/images/away.jpg",
    "./assets/images/seadragon.jpg",
    "./assets/images/snail.jpg"
];

const gallery = document.querySelector(".photo_gallery");
const overlay = document.getElementById("overlay");
const imageTitle = document.getElementById("imageTitle");
const overlayImg = document.getElementById("overlayImg");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const imageCounter = document.getElementById("imageCounter");

let currentIndex = 0;

/* ---------------- Overlay Anzeige Funktion ---------------- */
function updateOverlay() {
    overlayImg.src = images[currentIndex];

    // Bildzähler
    imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;

    // Dateiname extrahieren
    let fileName = images[currentIndex].split("/").pop(); 
    fileName = fileName.split(".")[0];
    imageTitle.textContent = fileName;
}


/* ---------------- Galerie erstellen ---------------- */
images.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Galerie Image";
    img.loading = "lazy";

    img.addEventListener("click", () => {
        currentIndex = index;
        updateOverlay();
        overlay.classList.remove("hidden");
    });

    gallery.appendChild(img);
});

/* ---------------- Schließen ---------------- */
closeBtn.addEventListener("click", () => {
    overlay.classList.add("hidden");
});

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.classList.add("hidden");
    }
});

/* ---------------- Pfeile ---------------- */
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateOverlay();
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateOverlay();
});

/* ---------------- Tastatursteuerung ---------------- */
document.addEventListener("keydown", (e) => {

    if (overlay.classList.contains("hidden")) return;

    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        updateOverlay();
    }

    if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateOverlay();
    }
    if (e.key === "Escape") {
        overlay.classList.add("hidden");
    }
});
