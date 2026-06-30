(() => {
  const form = document.querySelector('form');
  if (!form) return 'no_form';
  const inputs = Array.from(form.querySelectorAll('input'));
  const prefix = (inputs[0]?.id || inputs[0]?.name || inputs[0]?.placeholder || '').toLowerCase();
  const emailHint = (inputs[1]?.id || inputs[1]?.name || inputs[1]?.placeholder || '').toLowerCase();

  if (prefix.includes('name') || prefix.includes('user')) {
    inputs[0].value = 'Qa User';
  }
  if (emailHint.includes('mail')) {
    inputs[1].value = 'qa.user.2026@example.com';
    inputs[2].value = 'QaUser123!';
  } else {
    inputs[1].value = 'qa.user.2026@example.com';
    inputs[2].value = 'QaUser123!';
  }

  const evt = new Event('submit', { bubbles: true, cancelable: true });
  const ok = form.dispatchEvent(evt);
  return ok ? 'submitted' : 'cancelled';
})();
