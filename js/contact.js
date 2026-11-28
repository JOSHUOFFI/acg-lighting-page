const form = document.querySelector('#enquiry');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const status = document.querySelector('#form-status');
  const button = form.querySelector('button[type="submit"]');
  const businessEmail = window.ACG_CONTACT?.email?.trim() || '';
  if (!businessEmail) {
    status.dataset.state = 'error';
    status.textContent = 'Email enquiries are not connected yet. Add ACG Lightning’s verified email address in js/contact-config.js to activate this form.';
    return;
  }
  const data = new FormData(form);
  const subject = encodeURIComponent(`ACG Lightning enquiry: ${data.get('interest')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\n${data.get('message')}`);
  const originalButton = button.innerHTML;
  button.disabled = true;
  button.classList.add('is-loading');
  button.setAttribute('aria-busy', 'true');
  button.innerHTML = '<span class="button-spinner" aria-hidden="true"></span> Opening email…';
  status.dataset.state = 'info';
  status.textContent = 'Your email app should open if one is configured. Your enquiry is not sent until you send the prepared email there.';
  window.requestAnimationFrame(() => {
    try {
      window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = 'Your email app could not be opened. Please use the contact details on this page instead.';
    }
    window.requestAnimationFrame(() => {
      button.disabled = false;
      button.classList.remove('is-loading');
      button.removeAttribute('aria-busy');
      button.innerHTML = originalButton;
    });
  });
});
