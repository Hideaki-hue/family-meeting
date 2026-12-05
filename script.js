document.addEventListener('DOMContentLoaded',()=>{const btn=document.querySelector('.menu'),nav=document.querySelector('nav');btn.addEventListener('click',()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}));const els=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const io=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12});els.forEach(el=>io.observe(el))}else els.forEach(el=>el.classList.add('visible'))});
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;

  function nextSlide() {
    slides[current].classList.remove('is-active');

    current = (current + 1) % slides.length;

    slides[current].classList.add('is-active');
  }

  setInterval(nextSlide, 5500);
});

let balloon = document.getElementById("balloon");

balloon.addEventListener("click", () => {
  let leo = document.createElement("img");

  leo.src = "assets/Leo.png";
  leo.className = "switch-image";
  leo.style.cursor = "pointer";

  leo.addEventListener("click", () => {
    leo.replaceWith(balloon);
  });

  balloon.replaceWith(leo);
});
