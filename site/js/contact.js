const SENT = "Message sent. I'll reply by email.";
const FAILED = "Message didn't send. Check your connection and try again, or email "
  + '<a href="mailto:fishermunsonwarnken@gmail.com">fishermunsonwarnken@gmail.com</a>.';

// Sends the form to Formspree without leaving the page. Without JS the form still posts normally.
export function initContact(form) {
  if (!form) return;
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('button[type="submit"]');
  const label = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    form.dataset.state = 'sending';
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = '';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      form.dataset.state = 'sent';
      status.textContent = SENT;
    } catch {
      // Keep what they typed so nothing is lost.
      form.dataset.state = 'error';
      status.innerHTML = FAILED;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
