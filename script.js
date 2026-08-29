const slides = document.querySelectorAll(".slide");
const prevButton = document.querySelector(".prev-button");
const nextButton = document.querySelector(".next-button");
const sliderDotsContainer = document.querySelector(".slider-dots");
const sliderDots = document.querySelectorAll(".slider-dot");

let currentSlideIndex = 0;

function showSlide() {
    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });

    slides[currentSlideIndex].classList.add("active");

    sliderDots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    sliderDots[currentSlideIndex].classList.add("active");

    if (currentSlideIndex === 0) {
        prevButton.style.display = "none";
    } else {
        prevButton.style.display = "flex";
    }

    if (currentSlideIndex === slides.length - 1) {
        nextButton.style.display = "none";
    } else {
        nextButton.style.display = "flex";
    }
}

showSlide();

nextButton.addEventListener("click", function () {
    currentSlideIndex += 1;

    showSlide();
});

prevButton.addEventListener("click", function () {
    currentSlideIndex -= 1;

    showSlide();
});

sliderDotsContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("slider-dot")) {
        currentSlideIndex = Number(event.target.dataset.index);

        showSlide();
    }
});