const popupOverlay = document.getElementById('popup-overlay');
const showPopupBtn = document.getElementById('show-popup');
const closePopupBtn = document.querySelector('.popup-close');

showPopupBtn.addEventListener('click', () => {
    popupOverlay.classList.add('show');
});

closePopupBtn.addEventListener('click', () => {
    popupOverlay.classList.remove('show');
});

popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        popupOverlay.classList.remove('show');
    }
});

const popupForm = document.getElementById('popup-form');
popupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('popup-name').value;
    const email = document.getElementById('popup-email').value;
    const phone = document.getElementById('popup-phone').value;
    
    if (name && email && phone) {
        alert(`Спасибо, ${name}! Мы свяжемся с вами в ближайшее время.`);
        popupForm.reset();
        popupOverlay.classList.remove('show');
    } else {
        alert('Пожалуйста, заполните все поля формы.');
    }
});

const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
        accordionHeaders.forEach((otherHeader) => {
            if (otherHeader !== header && otherHeader.classList.contains('active')) {
                otherHeader.classList.remove('active');
                const otherContent = otherHeader.nextElementSibling;
                otherContent.style.maxHeight = null;
            }
        });
        
        header.classList.toggle('active');
        const content = header.nextElementSibling;
        
        if (header.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        } else {
            content.style.maxHeight = null;
        }
    });
});

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');

        tabBtns.forEach((b) => b.classList.remove('active'));
        tabContents.forEach((content) => content.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-arrow-left');
const nextBtn = document.querySelector('.slider-arrow-right');
const dots = document.querySelectorAll('.slider-dot');

let currentSlide = 0;
const totalSlides = slides.length;

function showSlide(n) {
    if (n >= totalSlides) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = n;
    }
    
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
});

prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

let slideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
}, 5000);

const sliderContainer = document.querySelector('.slider-container');
sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

sliderContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
});

document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

showSlide(0);