const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name === '' || email === '') {
      messageDiv.textContent = 'Please fill all fields.';
      messageDiv.style.color = 'red';
    } else {
      messageDiv.textContent = 'Thank you for your message!';
      messageDiv.style.color = 'green';
      contactForm.reset();
    }
  });
}
