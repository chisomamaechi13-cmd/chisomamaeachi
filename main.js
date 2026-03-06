// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});



// Form
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const n = document.getElementById('fname').value.trim();
  const em = document.getElementById('femail').value.trim();
  const m = document.getElementById('fmsg').value.trim();
  const msg = document.getElementById('form-msg');
  if (!n || !em || !m) { msg.style.color = '#f87171'; msg.textContent = 'Please fill all fields.'; return; }
  e.target.reset();
  msg.style.color = '#3b82f6';
  msg.textContent = '✓ Message sent! Amaechi will get back to you.';
  setTimeout(() => msg.textContent = '', 5000);
});
