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

  // Contact form: send to Formspree without leaving the page
  var form = document.querySelector('.contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      if (form.action.indexOf('YOUR_FORM_ID') !== -1) {
        e.preventDefault();
        status.className = 'form-status err';
        status.innerHTML = 'The contact form is not set up yet. Please email ' +
          '<a href="mailto:araya.kebede@ahaduconsulting.com">araya.kebede@ahaduconsulting.com</a>.';
        return;
      }
      if (!window.fetch) return; // old browsers: normal form post
      e.preventDefault();
      var button = form.querySelector('button');
      button.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        status.className = 'form-status ok';
        status.textContent = 'Thank you! Your message has been sent.';
      }).catch(function () {
        status.className = 'form-status err';
        status.innerHTML = 'Sorry, something went wrong. Please email us at ' +
          '<a href="mailto:araya.kebede@ahaduconsulting.com">araya.kebede@ahaduconsulting.com</a>.';
      }).then(function () {
        button.disabled = false;
      });
    });
  }
})();
