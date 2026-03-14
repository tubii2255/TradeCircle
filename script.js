(function() {
  var BREVO_URL = '';

  var form  = document.getElementById('brevo-form');
  var btn   = document.getElementById('brevo-btn');
  var msg   = document.getElementById('brevo-msg');
  var input = document.getElementById('brevo-email');

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var email = input.value.trim();
    if (!email) return;

    btn.textContent = 'Joining...';
    btn.disabled = true;
    btn.style.opacity = '0.75';
    msg.style.display = 'none';

    /* Brevo embed forms accept a POST with EMAIL field via no-cors fetch */
    var body = new FormData();
    body.append('EMAIL', email);
    body.append('email_address_check', '');
    body.append('locale', 'en');

    fetch(BREVO_URL, { method: 'POST', body: body, mode: 'no-cors' })
      .then(function() {
        /* no-cors always resolves (opaque response) — treat as success */
        btn.textContent = '✓ You\'re on the list!';
        btn.style.background = '#00d4a0';
        btn.style.opacity = '1';
        input.value = '';
        input.disabled = true;

        msg.style.display = 'block';
        msg.style.color = '#00d4a0';
        msg.innerHTML = '🎉 Welcome to TradeCircle! Check your inbox for a confirmation email.';
      })
      .catch(function() {
        btn.textContent = 'Get access';
        btn.disabled = false;
        btn.style.opacity = '1';
        msg.style.display = 'block';
        msg.style.color = '#ff4d6a';
        msg.innerHTML = '⚠ Something went wrong. Please try again or email us directly.';
      });
  });
})();
</script>

<!-- FOOTER -->
<footer>
  <div class="footer-inner">
    <div class="footer-left">
      <a href="#" class="logo" style="font-size:16px">
        <span class="logo-dot"></span>TradeCircle
      </a>
      <span class="footer-copy">© 2026 TradeCircle Technologies Pvt. Ltd.</span>
    </div>
    <div class="footer-links">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">Disclaimer</a>
      <a href="#">Contact</a>
    </div>
    <div class="footer-sebi">
      <span class="sebi-dot"></span>
      Investment in securities market is subject to market risks. Read all related documents carefully.
    </div>
  </div>
</footer>

<script>
(function() {
  var BREVO_URL = 'https://93687e10.sibforms.com/serve/MUIFAIHOv0jR2fd-KGpE-Fd7OzSuL0bHH-_zfIkS16YBwfGI1YeL-kQluIwsREbAZmFMsnq72gh3hZBVxurmIQxJCcxRRk9zri6J5jgI-0PhUdR3eCbwzRoFyndfEfX1DXuMpxNqRgwp0F1Fkuxt77JCkYPNeDZcL9UboxmPyyYRBtc3WOsr7hSTrWx1Irai11UXKHgcIkvSV7e3tw==';
  var miniForm  = document.getElementById('nav-mini-form');
  var navBtn    = document.getElementById('nav-cta-btn');
  var waitlist  = document.getElementById('waitlist-section');

  /* Show mini form in nav after user scrolls past the hero waitlist section */
  window.addEventListener('scroll', function() {
    if (!waitlist) return;
    var rect = waitlist.getBoundingClientRect();
    if (rect.bottom < 0) {
      miniForm.classList.add('visible');
      navBtn.style.display = 'none';
    } else {
      miniForm.classList.remove('visible');
      navBtn.style.display = '';
    }
  }, { passive: true });

  window.submitNavEmail = function() {
    var input = document.getElementById('nav-email');
    var btn   = document.getElementById('nav-btn');
    var msg   = document.getElementById('nav-msg');
    var email = input.value.trim();
    if (!email || !email.includes('@')) { input.focus(); return; }

    btn.textContent = '...';
    btn.disabled = true;

    var body = new FormData();
    body.append('EMAIL', email);
    body.append('email_address_check', '');
    body.append('locale', 'en');

    fetch(BREVO_URL, { method: 'POST', body: body, mode: 'no-cors' })
      .then(function() {
        btn.style.display = 'none';
        input.style.display = 'none';
        msg.style.display = 'inline';
      })
      .catch(function() {
        btn.textContent = 'Join waitlist';
        btn.disabled = false;
      });
  };
})();
