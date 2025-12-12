/* ---------- Utility validation functions ---------- */

const form = document.getElementById('contactForm');
const successBanner = document.getElementById('success');

function showError(el, message) {
  // el is the input element
  const id = el.id || el.name;
  const errEl = document.getElementById('err-' + id);
  if (errEl) {
    errEl.textContent = message;
    errEl.classList.remove('hidden');
  }
  el.classList.add('error-border');
  el.setAttribute('aria-invalid', 'true');
}

function clearError(el) {
  const id = el.id || el.name;
  const errEl = document.getElementById('err-' + id);
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
  el.classList.remove('error-border');
  el.removeAttribute('aria-invalid');
}

/* Validate email with a simple regex (good enough for demo) */
function isValidEmail(email) {
  // simple email regex; not perfect but OK for client-side check
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* Validate radio group: returns boolean and sets/clears UI */
function validateQueryType(showUI = true) {
  const radios = document.querySelectorAll('input[name="queryType"]');
  const anyChecked = Array.from(radios).some(r => r.checked);
  const errEl = document.getElementById('err-queryType');
  const group = document.getElementById('queryGroup');

  if (!anyChecked) {
    if (showUI) {
      errEl.textContent = 'Please select a query type.';
      errEl.classList.remove('hidden');
      group.classList.add('radio-error');
      group.setAttribute('aria-invalid','true');
    }
    return false;
  } else {
    if (showUI) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
      group.classList.remove('radio-error');
      group.removeAttribute('aria-invalid');
    }
    return true;
  }
}

/* Validate checkbox consent */
function validateConsent(showUI = true) {
  const checkbox = document.getElementById('consent');
  const errEl = document.getElementById('err-consent');
  if (!checkbox.checked) {
    if (showUI) {
      errEl.textContent = 'Please give consent to be contacted.';
      errEl.classList.remove('hidden');
      checkbox.classList.add('error-border');
      checkbox.setAttribute('aria-invalid','true');
    }
    return false;
  } else {
    if (showUI) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
      checkbox.classList.remove('error-border');
      checkbox.removeAttribute('aria-invalid');
    }
    return true;
  }
}

/* Validate regular text inputs */
function validateTextInput(id, { required = true, type = 'text' } = {}) {
  const el = document.getElementById(id);
  if (!el) return true;
  const val = el.value.trim();

  if (required && val === '') {
    showError(el, 'This field is required.');
    return false;
  }

  if (type === 'email' && val !== '' && !isValidEmail(val)) {
    showError(el, 'Please enter a valid email address.');
    return false;
  }

  clearError(el);
  return true;
}

/* ---------- Event listeners for live validation ---------- */

/* Text inputs: validate on input/blur */
['firstName','lastName','email','message'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => {
    // validate on every change for better UX
    if (id === 'email') {
      validateTextInput(id, { required: true, type: 'email' });
    } else {
      validateTextInput(id, { required: true });
    }
  });
  el.addEventListener('blur', () => {
    validateTextInput(id, id === 'email' ? { required: true, type: 'email' } : { required: true });
  });
});

/* Radios: validate on change */
document.querySelectorAll('input[name="queryType"]').forEach(r => {
  r.addEventListener('change', () => validateQueryType(true));
});

/* Consent checkbox: validate on change */
document.getElementById('consent').addEventListener('change', () => validateConsent(true));

/* ---------- Form submit handler ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault(); // stop real submission for demo

  // hide previous success
  successBanner.classList.add('hidden');

  // run all validators
  const vFirst = validateTextInput('firstName', { required: true });
  const vLast  = validateTextInput('lastName', { required: true });
  const vEmail = validateTextInput('email', { required: true, type: 'email' });
  const vMsg   = validateTextInput('message', { required: true });
  const vQuery = validateQueryType(true);
  const vCons  = validateConsent(true);

  const allValid = vFirst && vLast && vEmail && vMsg && vQuery && vCons;

  if (!allValid) {
    // Focus the first invalid field for accessibility
    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // If all valid — simulate success (replace with real submit logic)
  // successBanner.textContent = 'Thanks — your message was submitted successfully!';
  // successBanner.classList.remove('hidden');  
  alert('Thanks — your message was submitted successfully!');

  // optionally clear the form (uncomment if desired)
  // form.reset();
  // Also clear any visual errors if present
  ['firstName','lastName','email','message'].forEach(id => clearError(document.getElementById(id)));
  validateQueryType(true);
  validateConsent(true);

  // Here you would normally submit via fetch() or allow the form to submit.
  // Example (commented): 
  // form.submit();
});