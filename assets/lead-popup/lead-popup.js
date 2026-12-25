(function () {
  'use strict';

  // Guard against multiple executions on the same page
  if (window.__ZX_LEAD_POPUP_LOADED__) return;
  window.__ZX_LEAD_POPUP_LOADED__ = true;

  // Check if visitor dismissed the popup in this session
  try {
    if (sessionStorage.getItem('zx_lead_dismissed') === '1') {
      return;
    }
  } catch (err) {
    // Gracefully handle restricted storage environments
  }

  // 1. Inject Styles
  var style = document.createElement('style');
  style.id = 'zx-lead-style';
  style.textContent =
    '#zx-lead-card, #zx-lead-card * {' +
      'box-sizing: border-box !important;' +
      'border-radius: 0 !important;' +
    '}' +
    '#zx-lead-card {' +
      'position: fixed;' +
      'z-index: 995;' +
      'width: 320px;' +
      'max-width: 320px;' +
      'background-color: #D8D2C2;' +
      'border: 2px solid #3B382F;' +
      'box-shadow: 4px 4px 0 #3B382F;' +
      'color: #171717;' +
      'font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Devanagari", "Noto Sans Bengali", sans-serif;' +
      'opacity: 0;' +
      'visibility: hidden;' +
      'transform: translateY(12px);' +
      'transition: opacity 300ms ease, transform 300ms ease, visibility 300ms ease;' +
      'pointer-events: none;' +
      'line-height: 1.4;' +
      'text-align: left;' +
      'max-height: calc(100vh - 80px);' +
      'display: flex;' +
      'flex-direction: column;' +
    '}' +
    '#zx-lead-card.zx-lead-visible {' +
      'opacity: 1;' +
      'visibility: visible;' +
      'transform: translateY(0);' +
      'pointer-events: auto;' +
    '}' +
    '@media (prefers-reduced-motion: reduce) {' +
      '#zx-lead-card {' +
        'transition: none !important;' +
        'transform: none !important;' +
      '}' +
    '}' +
    '.zx-lead-titlebar {' +
      'background: linear-gradient(90deg, #1F2F55 0%, #14203B 100%);' +
      'color: #FFFFFF;' +
      'padding: 5px 8px;' +
      'display: flex;' +
      'align-items: center;' +
      'justify-content: space-between;' +
      'user-select: none;' +
      'border-bottom: 2px solid #3B382F;' +
      'flex-shrink: 0;' +
    '}' +
    '.zx-lead-title-left {' +
      'display: flex;' +
      'align-items: center;' +
      'gap: 7px;' +
      'min-width: 0;' +
    '}' +
    '.zx-lead-dots {' +
      'display: inline-flex;' +
      'gap: 3px;' +
      'flex-shrink: 0;' +
    '}' +
    '.zx-lead-dots span {' +
      'width: 8px;' +
      'height: 8px;' +
      'background-color: #D8D2C2;' +
      'border: 1px solid #3B382F;' +
      'display: inline-block;' +
    '}' +
    '.zx-lead-title-text {' +
      'font-family: "Pixelify Sans", "Courier New", Courier, monospace;' +
      'font-size: 0.8125rem;' +
      'letter-spacing: 0.5px;' +
      'color: #FFFFFF;' +
      'font-weight: 600;' +
      'white-space: nowrap;' +
      'overflow: hidden;' +
      'text-overflow: ellipsis;' +
      'line-height: 1.2;' +
    '}' +
    '.zx-lead-close {' +
      'width: 18px;' +
      'height: 18px;' +
      'background-color: #D8D2C2;' +
      'border: 1px solid;' +
      'border-top-color: #FFFFFF;' +
      'border-left-color: #FFFFFF;' +
      'border-right-color: #3B382F;' +
      'border-bottom-color: #3B382F;' +
      'color: #3B382F;' +
      'display: inline-flex;' +
      'align-items: center;' +
      'justify-content: center;' +
      'font-family: "Pixelify Sans", "Courier New", Courier, monospace;' +
      'font-size: 0.85rem;' +
      'font-weight: 700;' +
      'line-height: 1;' +
      'cursor: pointer;' +
      'padding: 0;' +
      'margin: 0;' +
      'flex-shrink: 0;' +
      'box-shadow: none;' +
    '}' +
    '.zx-lead-close:hover {' +
      'background-color: #E2DDD0;' +
      'color: #171717;' +
    '}' +
    '.zx-lead-close:active {' +
      'border-top-color: #3B382F;' +
      'border-left-color: #3B382F;' +
      'border-right-color: #FFFFFF;' +
      'border-bottom-color: #FFFFFF;' +
      'transform: translate(1px, 1px);' +
    '}' +
    '.zx-lead-close:focus-visible {' +
      'outline: 2px dashed #FFFFFF !important;' +
      'outline-offset: 1px !important;' +
    '}' +
    '.zx-lead-body {' +
      'padding: 8px 10px 10px 10px;' +
      'background-color: #D8D2C2;' +
      'border-top: 1px solid #FFFFFF;' +
      'border-left: 1px solid #FFFFFF;' +
      'border-right: 1px solid #8A8473;' +
      'border-bottom: 1px solid #8A8473;' +
      'overflow-y: auto;' +
    '}' +
    '.zx-lead-desc {' +
      'font-size: 0.8125rem;' +
      'line-height: 1.3;' +
      'color: #343434;' +
      'margin: 0 0 8px 0;' +
      'padding: 0;' +
    '}' +
    '.zx-lead-form {' +
      'margin: 0;' +
      'padding: 0;' +
    '}' +
    '.zx-lead-grid {' +
      'display: grid;' +
      'grid-template-columns: 1fr 1fr;' +
      'gap: 6px;' +
    '}' +
    '.zx-lead-field-name {' +
      'grid-column: 1 / 2;' +
    '}' +
    '.zx-lead-field-phone {' +
      'grid-column: 2 / 3;' +
    '}' +
    '.zx-lead-field-email {' +
      'grid-column: 1 / 3;' +
    '}' +
    '.zx-lead-field-submit {' +
      'grid-column: 1 / 3;' +
    '}' +
    '.zx-lead-label {' +
      'display: block;' +
      'font-size: 0.6875rem;' +
      'font-weight: 600;' +
      'color: #171717;' +
      'text-transform: uppercase;' +
      'letter-spacing: 0.4px;' +
      'margin: 0 0 2px 0;' +
      'padding: 0;' +
    '}' +
    '.zx-lead-input {' +
      'display: block;' +
      'width: 100%;' +
      'height: 28px;' +
      'padding: 3px 6px;' +
      'background-color: #FFFFFF;' +
      'color: #171717;' +
      'font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;' +
      'font-size: 0.8125rem;' +
      'border: 2px solid;' +
      'border-top-color: #8A8473;' +
      'border-left-color: #8A8473;' +
      'border-right-color: #FFFFFF;' +
      'border-bottom-color: #FFFFFF;' +
      'outline: none;' +
    '}' +
    '.zx-lead-input::placeholder {' +
      'color: #767060;' +
      'font-size: 0.75rem;' +
    '}' +
    '.zx-lead-input:focus {' +
      'outline: 2px dashed #1F2F55 !important;' +
      'outline-offset: 1px !important;' +
    '}' +
    '.zx-lead-btn {' +
      'display: inline-flex;' +
      'align-items: center;' +
      'justify-content: center;' +
      'width: 100%;' +
      'height: 32px;' +
      'padding: 4px 8px;' +
      'background-color: #1F2F55;' +
      'color: #F4F0E4;' +
      'font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;' +
      'font-size: 0.875rem;' +
      'font-weight: 600;' +
      'text-decoration: none;' +
      'cursor: pointer;' +
      'user-select: none;' +
      'border: 2px solid;' +
      'border-top-color: #4C649B;' +
      'border-left-color: #4C649B;' +
      'border-right-color: #3B382F;' +
      'border-bottom-color: #3B382F;' +
      'box-shadow: 2px 2px 0 #3B382F;' +
      'transition: transform 0.05s ease, background-color 0.15s ease;' +
      'margin-top: 2px;' +
    '}' +
    '.zx-lead-btn:hover:not(:disabled) {' +
      'background-color: #273A66;' +
      'color: #FFFFFF;' +
    '}' +
    '.zx-lead-btn:active:not(:disabled) {' +
      'border-top-color: #3B382F;' +
      'border-left-color: #3B382F;' +
      'border-right-color: #4C649B;' +
      'border-bottom-color: #4C649B;' +
      'box-shadow: none;' +
      'transform: translate(1px, 1px);' +
    '}' +
    '.zx-lead-btn:focus-visible {' +
      'outline: 2px dashed #1F2F55 !important;' +
      'outline-offset: 2px !important;' +
    '}' +
    '.zx-lead-btn:disabled {' +
      'opacity: 0.75;' +
      'cursor: not-allowed;' +
      'transform: none;' +
      'box-shadow: 2px 2px 0 #3B382F;' +
    '}' +
    '.zx-lead-status {' +
      'min-height: 18px;' +
      'font-size: 0.75rem;' +
      'line-height: 1.25;' +
      'margin-top: 5px;' +
      'text-align: center;' +
      'font-weight: 500;' +
    '}' +
    '.zx-lead-status.zx-lead-status-success {' +
      'color: #1B6E3F;' +
    '}' +
    '.zx-lead-status.zx-lead-status-error {' +
      'color: #A31515;' +
    '}' +
    '.zx-lead-hp {' +
      'position: absolute !important;' +
      'left: -9999px !important;' +
      'top: -9999px !important;' +
      'width: 0 !important;' +
      'height: 0 !important;' +
      'overflow: hidden !important;' +
      'opacity: 0 !important;' +
      'pointer-events: none !important;' +
    '}' +
    '@media (max-width: 767px) {' +
      '#zx-lead-card {' +
        'width: calc(100% - 24px) !important;' +
        'max-width: calc(100% - 24px) !important;' +
        'left: 12px !important;' +
        'right: 12px !important;' +
      '}' +
      '.zx-lead-body {' +
        'padding: 6px 8px 8px 8px;' +
      '}' +
      '.zx-lead-desc {' +
        'font-size: 0.75rem;' +
        'margin-bottom: 5px;' +
      '}' +
      '.zx-lead-grid {' +
        'grid-template-columns: 1fr;' +
        'gap: 4px;' +
      '}' +
      '.zx-lead-field-name, .zx-lead-field-phone, .zx-lead-field-email, .zx-lead-field-submit {' +
        'grid-column: 1 / 2;' +
      '}' +
      '.zx-lead-label {' +
        'font-size: 0.65rem;' +
        'margin-bottom: 1px;' +
      '}' +
      '.zx-lead-input {' +
        'height: 28px;' +
      '}' +
      '.zx-lead-btn {' +
        'height: 32px;' +
      '}' +
      '.zx-lead-status {' +
        'min-height: 16px;' +
        'font-size: 0.71875rem;' +
        'margin-top: 4px;' +
      '}' +
    '}';

  // 2. Build Card Element
  var card = document.createElement('div');
  card.id = 'zx-lead-card';
  card.className = 'zx-lead-card';
  card.setAttribute('role', 'region');
  card.setAttribute('aria-label', 'Quick Enquiry');
  card.setAttribute('aria-hidden', 'true');

  card.innerHTML =
    '<div class="zx-lead-titlebar">' +
      '<div class="zx-lead-title-left">' +
        '<span class="zx-lead-dots" aria-hidden="true"><span></span><span></span></span>' +
        '<span class="zx-lead-title-text">QUICK_ENQUIRY.EXE</span>' +
      '</div>' +
      '<button type="button" class="zx-lead-close" id="zx-lead-close-btn" aria-label="Close enquiry form">&times;</button>' +
    '</div>' +
    '<div class="zx-lead-body">' +
      '<p class="zx-lead-desc">Leave your details and we will get back to you.</p>' +
      '<form id="zx-lead-form" class="zx-lead-form">' +
        '<div class="zx-lead-hp" aria-hidden="true">' +
          '<label for="zx-lead-website">Website</label>' +
          '<input type="text" id="zx-lead-website" name="website" tabindex="-1" autocomplete="off">' +
        '</div>' +
        '<div class="zx-lead-grid">' +
          '<div class="zx-lead-field zx-lead-field-name">' +
            '<label for="zx-lead-name" class="zx-lead-label">Name</label>' +
            '<input type="text" id="zx-lead-name" name="name" class="zx-lead-input" required placeholder="Your name" autocomplete="name">' +
          '</div>' +
          '<div class="zx-lead-field zx-lead-field-phone">' +
            '<label for="zx-lead-phone" class="zx-lead-label">Phone</label>' +
            '<input type="tel" id="zx-lead-phone" name="phone" class="zx-lead-input" required pattern="[0-9]{10}" maxlength="10" inputmode="numeric" placeholder="10-digit number" autocomplete="tel">' +
          '</div>' +
          '<div class="zx-lead-field zx-lead-field-email">' +
            '<label for="zx-lead-email" class="zx-lead-label">Email</label>' +
            '<input type="email" id="zx-lead-email" name="email" class="zx-lead-input" required placeholder="you@example.com" autocomplete="email">' +
          '</div>' +
          '<div class="zx-lead-field zx-lead-field-submit">' +
            '<button type="submit" id="zx-lead-submit-btn" class="zx-lead-btn">Send</button>' +
          '</div>' +
        '</div>' +
        '<div id="zx-lead-status" class="zx-lead-status" role="status" aria-live="polite"></div>' +
      '</form>' +
    '</div>';

  // 3. Positioning Logic
  function findWhatsAppBtn() {
    var candidates = document.querySelectorAll(
      '.floating-whatsapp, [aria-label*="Chat on WhatsApp"], [data-wa-message]'
    );
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      var rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        var computed = window.getComputedStyle(el);
        if (computed.position === 'fixed') {
          return el;
        }
      }
    }
    return null;
  }

  function updatePosition() {
    if (!card) return;
    var isMobile = window.innerWidth < 768;
    var waBtn = findWhatsAppBtn();

    if (waBtn) {
      var waRect = waBtn.getBoundingClientRect();
      var bottomOffset = Math.max(0, window.innerHeight - waRect.top) + 12;
      card.style.bottom = bottomOffset + 'px';

      if (isMobile) {
        card.style.left = '12px';
        card.style.right = '12px';
      } else {
        var rightOffset = Math.max(0, document.documentElement.clientWidth - waRect.right);
        card.style.right = rightOffset + 'px';
        card.style.left = 'auto';
      }
    } else {
      card.style.bottom = '20px';
      if (isMobile) {
        card.style.left = '12px';
        card.style.right = '12px';
      } else {
        card.style.right = '20px';
        card.style.left = 'auto';
      }
    }
  }

  function showCard() {
    try {
      if (sessionStorage.getItem('zx_lead_dismissed') === '1') {
        return;
      }
    } catch (e) {}

    updatePosition();
    card.classList.add('zx-lead-visible');
    card.removeAttribute('aria-hidden');
  }

  function hideCard() {
    if (!card) return;
    card.classList.remove('zx-lead-visible');
    card.setAttribute('aria-hidden', 'true');
  }

  function dismissCard() {
    try {
      sessionStorage.setItem('zx_lead_dismissed', '1');
    } catch (e) {}
    hideCard();
  }

  // 4. Attach Event Listeners
  var closeBtn = card.querySelector('#zx-lead-close-btn');
  closeBtn.addEventListener('click', dismissCard);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') {
      if (card && card.classList.contains('zx-lead-visible')) {
        dismissCard();
      }
    }
  });

  window.addEventListener('resize', updatePosition);
  window.addEventListener('orientationchange', updatePosition);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', updatePosition);
  }

  var phoneInput = card.querySelector('#zx-lead-phone');
  phoneInput.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });

  var form = card.querySelector('#zx-lead-form');
  var nameInput = card.querySelector('#zx-lead-name');
  var emailInput = card.querySelector('#zx-lead-email');
  var submitBtn = card.querySelector('#zx-lead-submit-btn');
  var statusEl = card.querySelector('#zx-lead-status');
  var honeypot = card.querySelector('#zx-lead-website');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Check honeypot: silently skip if filled
    if (honeypot && honeypot.value.trim() !== '') {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      setTimeout(function () {
        statusEl.textContent = 'Thank you! We will contact you soon.';
        statusEl.className = 'zx-lead-status zx-lead-status-success';
        form.reset();
        setTimeout(function () {
          hideCard();
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send';
          statusEl.textContent = '';
          statusEl.className = 'zx-lead-status';
        }, 2500);
      }, 400);
      return;
    }

    var nameVal = nameInput.value.trim();
    var phoneVal = phoneInput.value.trim();
    var emailVal = emailInput.value.trim();

    // Field validations
    if (!nameVal) {
      statusEl.textContent = 'Please enter your name.';
      statusEl.className = 'zx-lead-status zx-lead-status-error';
      nameInput.focus();
      return;
    }

    if (!/^\d{10}$/.test(phoneVal)) {
      statusEl.textContent = 'Please enter a valid 10-digit phone number.';
      statusEl.className = 'zx-lead-status zx-lead-status-error';
      phoneInput.focus();
      return;
    }

    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      statusEl.textContent = 'Please enter a valid email address.';
      statusEl.className = 'zx-lead-status zx-lead-status-error';
      emailInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    statusEl.textContent = '';
    statusEl.className = 'zx-lead-status';

    var SHEET_URL = 'https://script.google.com/macros/s/AKfycbznCW9a_O_DDqAeAfxmMoG1d4oyo5lnNIVpcMH_FbfVH0wCzXy4HjEmMLUVpx5DHEz8/exec';

    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify({
          name: nameVal,
          phone: phoneVal,
          email: emailVal
        })
      });

      statusEl.textContent = 'Thank you! We will contact you soon.';
      statusEl.className = 'zx-lead-status zx-lead-status-success';
      submitBtn.textContent = 'Sent';
      form.reset();

      // Vanish after ~2.5 seconds without storing to sessionStorage
      setTimeout(function () {
        hideCard();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send';
        statusEl.textContent = '';
        statusEl.className = 'zx-lead-status';
      }, 2500);
    } catch (err) {
      statusEl.textContent = 'Something went wrong. Please try again.';
      statusEl.className = 'zx-lead-status zx-lead-status-error';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send';
    }
  });

  // 5. Mount and schedule appearance ~4 seconds after load
  function init() {
    if (!document.getElementById('zx-lead-style')) {
      document.head.appendChild(style);
    }
    if (!document.getElementById('zx-lead-card')) {
      document.body.appendChild(card);
    }
    setTimeout(showCard, 4000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
