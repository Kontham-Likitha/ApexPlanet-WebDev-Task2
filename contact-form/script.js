document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const messageBox = document.querySelector('.form-msg');
  if(!name){
    messageBox.textContent = 'Please enter your name.';
    return;
  }
  // Normally here you'd send to a server. We'll just show success.
  messageBox.textContent = 'Thanks — your message was sent (demo).';
  this.reset();
});
