const images = document.querySelector(".images");
const slides = document.querySelectorAll(".slide");
const container = document.querySelector(".ceter");
const dotsBox = document.querySelector(".dots");

let index = 0;
let isPlaying = false;
let interval = null;
const slideWidth = 600;

/* CREATE DOTS */
slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");

    dot.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent slideshow toggle
        index = i;
        updateSlider();
    });

    dotsBox.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function updateSlider() {
    images.style.transform = translateX(-${index * slideWidth}px);
    dots.forEach(d => d.classList.remove("active"));
    dots[index].classList.add("active");
}

/* CLICK IMAGE TO PLAY / PAUSE */
container.addEventListener("click", () => {
    if (!isPlaying) {
        interval = setInterval(() => {
            index = (index + 1) % slides.length;
            updateSlider();
        }, 2000);
        isPlaying = true;
    } else {
        clearInterval(interval);
        isPlaying = false;
    }
});
