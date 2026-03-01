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

let currentIndex = 0;


// Galerie erzeugen
function renderGallery() {
    const gallery = document.getElementById("gallery");
    let fileName = images[currentIndex].split("/").pop().split(".")[0];
    for (let index = 0; index < images.length; index++) {
        gallery.innerHTML += `
            <img src="${images[index]}" 
            loading="lazy" 
            onclick="openImage(${index})"
             alt="${fileName}"
             tabindex="0"> 
        `;
        
    };
}


// Overlay aktualisieren
function updateOverlay() {
    const overlayImg = document.getElementById("overlayImg");
    const imageTitle = document.getElementById("imageTitle");
    const imageCounter = document.getElementById("imageCounter");

    overlayImg.src = images[currentIndex];
    imageCounter.textContent = `${currentIndex + 1} / ${images.length}`;

    let fileName = images[currentIndex].split("/").pop().split(".")[0];
    imageTitle.textContent = fileName;
}


// Öffnen
function openImage(index) {
    currentIndex = index;
    updateOverlay();
    document.getElementById("overlay").classList.remove("hidden");
    const overlay = document.getElementById("overlay");
    overlay.focus();
}


// Schließen
function closeOverlay() {
    document.getElementById("overlay").classList.add("hidden");
}


// Nächstes
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    updateOverlay();
}


// Vorheriges
function previousImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateOverlay();
}
    
// Tastatursteuerung
function handleKey(event) {
    if (event.key === "ArrowRight") {
        nextImage();
    } else if (event.key === "ArrowLeft") {
        previousImage();
    } else if (event.key === "Escape") {
        closeOverlay();
    } else if (event.key === "Enter") {
        openImage(currentIndex);}   


}

// Klick außerhalb des Overlays schließt es
function clickOutside(event) {
    const overlay = document.getElementById("overlay");
    if (event.target === overlay) {
        closeOverlay();
    }
}
