// Responsive navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Contact form validation required by the internship task.
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');

    nameError.textContent = '';
    emailError.textContent = '';
    name.classList.remove('invalid');
    email.classList.remove('invalid');

    let valid = true;

    if (name.value.trim() === '') {
      nameError.textContent = 'Please enter your name.';
      name.classList.add('invalid');
      valid = false;
    }

    if (email.value.trim() === '') {
      emailError.textContent = 'Please enter your email.';
      email.classList.add('invalid');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      email.classList.add('invalid');
      valid = false;
    }

    if (!valid) {
      alert('Name and Email must be filled out correctly.');
      return;
    }

    alert('Thank you! Your message has been submitted successfully.');
    form.reset();
  });
}
