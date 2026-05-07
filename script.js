const slides = document.querySelectorAll('.slide');

let index = 0;

function trocarSlide() {

    // remove classe ativa
    slides[index].classList.remove('active');

    // próximo slide
    index = (index + 1) % slides.length;

    // adiciona classe ativa
    slides[index].classList.add('active');
}

// troca a cada 3 segundos
setInterval(trocarSlide, 3000);