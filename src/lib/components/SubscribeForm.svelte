<script>
  import { validateName, validateEmail } from '#lib/validation.js';

  /** Called after the server accepts the signup. */
  let { onsuccess } = $props();

  let fields = $state({ name: '', email: '' });
  let errors = $state({ name: '', email: '' });
  let status = $state('idle'); // idle | submitting | error
  let serverError = $state('');

  let nameInput;
  let emailInput;

  function validateField(field) {
    if (field === 'name') errors.name = validateName(fields.name);
    if (field === 'email') errors.email = validateEmail(fields.email);
  }

  function validateAll() {
    validateField('name');
    validateField('email');
    return !errors.name && !errors.email;
  }

  async function submitForm(event) {
    event.preventDefault();
    serverError = '';

    if (!validateAll()) {
      (errors.name ? nameInput : emailInput)?.focus();
      return;
    }

    status = 'submitting';

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim()
        })
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        status = 'error';
        serverError = body.error || 'Something went wrong. Please try again.';
        return;
      }

      // The button stays disabled on success; the envelope is about to leave.
      onsuccess?.();
    } catch (err) {
      status = 'error';
      serverError = 'Could not reach the server. Check your connection and try again.';
    }
  }
</script>

<form id="signup-form" onsubmit={submitForm} novalidate>
  <div class="field" class:field--error={errors.name}>
    <input
      type="text"
      id="name"
      name="name"
      placeholder=" "
      bind:this={nameInput}
      bind:value={fields.name}
      autocomplete="name"
      required
      aria-invalid={errors.name ? 'true' : 'false'}
      aria-describedby="name-error"
      aria-errormessage="name-error"
      onblur={() => validateField('name')}
      maxlength="200"
    />
    <label for="name">Name:</label>
    <p
      class="field-error"
      id="name-error"
      style:display={errors.name ? null : 'none'}
      role="alert"
    >{errors.name}</p>
  </div>

  <div class="field" class:field--error={errors.email}>
    <input
      type="email"
      id="email"
      name="email"
      placeholder=" "
      bind:this={emailInput}
      bind:value={fields.email}
      autocomplete="email"
      required
      aria-invalid={errors.email ? 'true' : 'false'}
      aria-errormessage="email-error"
      aria-describedby="email-error"
      onblur={() => validateField('email')}
      maxlength="250"
    />
    <label for="email">Email:</label>
    <p
      class="field-error"
      id="email-error"
      style:display={errors.email ? null : 'none'}
      role="alert"
    >{errors.email}</p>
  </div>

  <button type="submit" disabled={status === 'submitting'}>
    <span style:display={status !== 'submitting' ? null : 'none'}>Submit</span>
    <span style:display={status === 'submitting' ? null : 'none'}>Submitting…</span>
  </button>

  <p
    class="form-status form-status--error"
    style:display={status === 'error' ? null : 'none'}
    role="alert"
  >
    <span>{serverError}</span>
  </p>
</form>
