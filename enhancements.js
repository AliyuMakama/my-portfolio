/* Progressive accessibility and truthful contact-form behavior for the existing portfolio script. */
(() => {
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const themeButton = document.getElementById('theme-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const menuButton = document.getElementById('menu-toggle');
  const closeDrawerButton = document.getElementById('drawer-close');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');

  const syncTheme = () => {
    const light = root.dataset.theme === 'light';
    if (themeColor) themeColor.content = light ? '#f4f6fb' : '#0b1020';
    themeButton?.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  };
  new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  syncTheme();

  const syncDrawer = () => {
    if (!drawer) return;
    const open = drawer.getAttribute('aria-hidden') === 'false';
    drawer.inert = !open;
    if (open) drawer.querySelector('a, button')?.focus();
    else if (document.activeElement && drawer.contains(document.activeElement)) menuButton?.focus();
  };
  if (drawer) new MutationObserver(syncDrawer).observe(drawer, { attributes: true, attributeFilter: ['aria-hidden'] });
  menuButton?.addEventListener('click', () => requestAnimationFrame(syncDrawer));
  closeDrawerButton?.addEventListener('click', () => requestAnimationFrame(syncDrawer));
  document.getElementById('drawer-backdrop')?.addEventListener('click', () => requestAnimationFrame(syncDrawer));
  drawer?.querySelectorAll('.drawer-link').forEach((link) => link.addEventListener('click', () => requestAnimationFrame(syncDrawer)));
  document.addEventListener('keydown', (event) => {
    if (!drawer || drawer.getAttribute('aria-hidden') !== 'false') return;
    if (event.key === 'Escape') { closeDrawerButton?.click(); return; }
    if (event.key !== 'Tab') return;
    const items = [...drawer.querySelectorAll('a[href], button:not([disabled])')];
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  const focusableInModal = () => modal ? [...modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.getClientRects().length) : [];
  modalClose?.addEventListener('click', () => {});
  document.addEventListener('keydown', (event) => {
    if (!modal || modal.hidden || event.key !== 'Tab') return;
    const items = focusableInModal();
    if (!items.length) { event.preventDefault(); modal.querySelector('.modal-dialog')?.focus(); return; }
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  });

  // The original demo handler showed a success-like message without delivering mail.
  // Intercept it so users receive an honest status until a real endpoint is configured.
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const checks = {
      name: (value) => value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).',
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Please enter a valid email address.',
      subject: (value) => value.trim().length >= 3 ? '' : 'Please add a brief subject.',
      message: (value) => value.trim().length >= 10 ? '' : 'Message must be at least 10 characters.'
    };
    let firstInvalid = null;
    for (const [field, validate] of Object.entries(checks)) {
      const input = form.elements.namedItem(field);
      const error = validate(input.value);
      const errorNode = document.getElementById(`error-${field}`);
      if (errorNode) errorNode.textContent = error;
      input.setAttribute('aria-invalid', String(Boolean(error)));
      if (error && !firstInvalid) firstInvalid = input;
    }
    const status = document.getElementById('form-status');
    if (firstInvalid) {
      status.textContent = 'Please correct the highlighted fields.';
      firstInvalid.focus();
      return;
    }
    status.textContent = 'Your message is valid, but this form is not connected to an email service yet. Please email aliyumakama04@gmail.com directly.';
  }, true);
  form?.querySelectorAll('input, textarea').forEach((input) => input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    const errorNode = document.getElementById(`error-${input.name}`);
    if (errorNode) errorNode.textContent = '';
  }));
})();
