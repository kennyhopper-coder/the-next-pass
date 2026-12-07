// Keep the visitor's message available if the delivery service is offline.
const contact = document.querySelector('.contact-form');
const spanish = document.documentElement.lang === 'es';
const sendButton = contact.querySelector('button');
const feedback = document.createElement('p');
feedback.className = 'note';
feedback.setAttribute('role', 'status');
sendButton.after(feedback);
contact.addEventListener('submit', async event => {
  event.preventDefault();
  if (sendButton.disabled) return;
  sendButton.disabled = true;
  const data = new FormData(contact);
  feedback.textContent = spanish ? 'Enviando…' : 'Sending…';
  try {
    const url = new URL(contact.action);
    url.pathname = '/ajax' + url.pathname;
    const response = await fetch(url, {
      method: 'POST', body: data, headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error('Submission unavailable');
    feedback.textContent = spanish ? 'FormSubmit recibió tu mensaje.' : 'FormSubmit received your message.';
    contact.reset();
  } catch {
    feedback.textContent = spanish ? 'No se pudo confirmar el envío. ' : 'Delivery could not be confirmed. ';
    const draft = document.createElement('a');
    const body = data.get('message') + '\n\n' + data.get('email');
    draft.href = 'mailto:Kenny.Hopper@gmail.com?subject=' + encodeURIComponent(data.get('_subject')) + '&body=' + encodeURIComponent(body);
    draft.textContent = spanish ? 'Abre el mensaje en tu aplicación de correo para enviarlo.' : 'Open your message in your email app to send it.';
    feedback.append(draft);
  } finally {
    sendButton.disabled = false;
  }
});
