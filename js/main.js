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

  // Contact form: send via FormSubmit's AJAX endpoint without leaving the page
  var form = document.querySelector('.contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) return; // old browsers: normal form post
      e.preventDefault();
      var button = form.querySelector('button');
      button.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';
      var data = new FormData(form);
      // Use the visitor's subject line in the email when they typed one
      var subj = form.querySelector('[name="subject"]').value.trim();
      if (subj) data.set('_subject', subj + ' (ahaduconsulting.com)');
      fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      }).then(function (json) {
        if (json && String(json.success) === 'false') throw new Error(json.message || 'Failed');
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
