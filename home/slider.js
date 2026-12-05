let currentSlide = 0;

const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides[currentSlide].classList.remove('is-active');

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add('is-active');
}

document.querySelector('.slider-next').onclick = function() {
    showSlide(currentSlide + 1);
};

document.querySelector('.slider-prev').onclick = function() {
    showSlide(currentSlide - 1);
};