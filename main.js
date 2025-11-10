// Minimal interactivity: mobile menu toggle, form submission, dynamic year
document.addEventListener('DOMContentLoaded', function(){
  var menuToggle = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  menuToggle.addEventListener('click', function(){ nav.classList.toggle('show'); });

  // Form handling (no backend): show a friendly message and reset
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Gracias — tu mensaje ha sido enviado (simulado). Nos pondremos en contacto pronto.');
    form.reset();
  });

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();
});