// Ahadu Consulting – small enhancements (site works without JavaScript)
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Keep the copyright year current
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Scroll-to-top button
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });
  }

  // Contact form: plain POST to FormSubmit, which redirects back here with ?sent=1
  var form = document.querySelector('.contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    var subject = form.querySelector('[name="subject"]');
    var hiddenSubject = form.querySelector('[name="_subject"]');
    form.addEventListener('submit', function () {
      // Use the visitor's subject line in the email when they typed one
      if (subject && hiddenSubject && subject.value.trim()) {
        hiddenSubject.value = subject.value.trim() + ' (ahaduconsulting.com)';
      }
      form.querySelector('button').disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
    });
    if (/[?&]sent=1/.test(location.search)) {
      status.className = 'form-status ok';
      status.textContent = 'Thank you! Your message has been sent.';
      if (history.replaceState) history.replaceState(null, '', location.pathname + '#contact');
    }
  }
})();
