// (function() {
//   const track = document.querySelector('.carousel-Testimonials');
//   const slides = Array.from(document.querySelectorAll('.Testimonials-titles'));
//   const prev = document.querySelector('.prev-arrow');
//   const next = document.querySelector('.next-arrow');
//   const dotsWrap = document.querySelector('.dots');
//   const slidesToShow = 3;
//   let index = 0;
//   let timer = null;
//   const interval = 5000;

//   function update() {
//     slides.forEach((slide, i) => {
//       if (i >= index && i < index + slidesToShow) {
//         slide.style.display = 'flex';
//       } else {
//         slide.style.display = 'none';
//       }
//     });
//     [...dotsWrap.children].forEach((dot, i) => {
//       dot.setAttribute('aria-current', i === index ? 'true' : 'false');
//     });
//   }

//   function goTo(i) {
//     if (i < 0) i = slides.length - slidesToShow;
//     if (i > slides.length - slidesToShow) i = 0;
//     index = i;
//     update();
//   }

//   function startAuto() {
//     stopAuto();
//     timer = setInterval(() => goTo(index + slidesToShow), interval);
//   }

//   function stopAuto() {
//     if (timer) clearInterval(timer);
//   }

//   // Build dots
//   dotsWrap.innerHTML = '';
//   for (let i = 0; i <= slides.length - slidesToShow; i++) {
//     const b = document.createElement('button');
//     b.className = 'dot';
//     b.type = 'button';
//     b.setAttribute('role', 'tab');
//     b.setAttribute('aria-label', `Aller à la série ${i+1}`);
//     b.addEventListener('click', () => goTo(i));
//     dotsWrap.appendChild(b);
//   }

//   // Init
//   update();
//   startAuto();

//   // Controls
//   prev.addEventListener('click', () => { goTo(index - slidesToShow); startAuto(); });
//   next.addEventListener('click', () => { goTo(index + slidesToShow); startAuto(); });

//   // Pause on hover / focus
//   track.addEventListener('mouseenter', stopAuto);
//   track.addEventListener('mouseleave', startAuto);
//   track.addEventListener('focusin', stopAuto);
//   track.addEventListener('focusout', startAuto);

//   // Keyboard support
//   document.addEventListener('keydown', (e) => {
//     if (e.key === 'ArrowLeft') { goTo(index - slidesToShow); startAuto(); }
//     if (e.key === 'ArrowRight') { goTo(index + slidesToShow); startAuto(); }
//   });

//   // Swipe support
//   let startX = 0, dx = 0;
//   track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; dx = 0; stopAuto(); }, { passive: true });
//   track.addEventListener('touchmove', (e) => { dx = e.touches[0].clientX - startX; }, { passive: true });
//   track.addEventListener('touchend', () => {
//     if (Math.abs(dx) > 40) { dx < 0 ? goTo(index + slidesToShow) : goTo(index - slidesToShow); }
//     startAuto();
//   });

//   window.addEventListener('resize', update);
// })();

// document.addEventListener('DOMContentLoaded', function() {
//   const slider = document.querySelector('.carousel-Testimonials');
//   const testimonials = slider.querySelectorAll('.Testimonials-titles');
//   const testimonialsCount = testimonials.length;
//   const visibleCount = 3;
//   let currentIndex = 0;

//   const prevBtn = document.querySelector('.prev-arrow');
//   const nextBtn = document.querySelector('.next-arrow');

//   function updateSlider() {
//     const maxIndex = testimonialsCount - visibleCount;
//     if (currentIndex < 0) currentIndex = maxIndex;
//     if (currentIndex > maxIndex) currentIndex = 0;

//     const translateX = -(currentIndex * (100 / visibleCount));
//     slider.style.transform = `translateX(${translateX}%)`;
//   }

//   prevBtn.addEventListener('click', () => {
//     currentIndex--;
//     updateSlider();
//   });

//   nextBtn.addEventListener('click', () => {
//     currentIndex++;
//     updateSlider();
//   });

//   updateSlider();
// });


var slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}