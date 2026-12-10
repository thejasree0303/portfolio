const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const subject = fields.get('subject').trim();
  const body = [
    fields.get('message').trim(),
    '',
    'From ' + fields.get('name').trim(),
    'Reply to ' + fields.get('email').trim(),
  ].join('\r\n').replace(/\r?\n/g, '\r\n');
  const draft = form.getAttribute('action') +
    '?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
  status.textContent = 'If a draft did not open, use the email link to write directly.';
  status.hidden = false;
  window.location.href = draft;
});
