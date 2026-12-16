(function () {
  var legacyHeader = document.querySelector('.container-fluid > header');
  var nav = document.querySelector('.mw-nav');

  if (!nav && legacyHeader) {
    var bodyStyle = getComputedStyle(document.body);
    var background = bodyStyle.getPropertyValue('--mw-case-bg').trim() || bodyStyle.backgroundColor;
    if (background === 'rgba(0, 0, 0, 0)') background = '#fff';
    legacyHeader.classList.add('mw-legacy-header');
    legacyHeader.style.setProperty('--mw-mobile-nav-bg', background);
    nav = document.createElement('nav');
    nav.className = 'mw-nav mw-nav--mobile-only';
    nav.setAttribute('aria-label', 'Main');
    nav.style.setProperty('--mw-mobile-nav-bg', background);
    nav.innerHTML = '<div class="mw-nav__inner">' +
      '<a href="work.html" class="mw-nav__brand" aria-label="Maggie Will Design work">' +
      '<img class="mw-logo mw-logo--light" src="../../images/logo.svg" alt="">' +
      '<img class="mw-logo mw-logo--light-hover" src="../../images/logohover.svg" alt="">' +
      '<img class="mw-logo mw-logo--dark" src="../../images/logo-dark.svg" alt="">' +
      '<img class="mw-logo mw-logo--dark-hover" src="../../images/logohover-dark.svg" alt=""></a>' +
      '<ul class="mw-nav__links" id="mw-mobile-menu"></ul>' +
      '<div class="mw-nav__utility"><button type="button" class="mw-nav__theme" aria-label="Toggle light / dark mode">' +
      '<svg class="mw-icon-moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
      '<svg class="mw-icon-sun" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l-1.42 1.42"/></svg></button></div></div>';
    var links = nav.querySelector('.mw-nav__links');
    legacyHeader.querySelectorAll('.navigation > li > a').forEach(function (link) {
      var item = document.createElement('li');
      var copy = link.cloneNode(true);
      if (copy.classList.contains('active')) copy.classList.add('is-active');
      item.appendChild(copy);
      links.appendChild(item);
    });
    document.body.prepend(legacyHeader);
    document.body.prepend(nav);
    nav.querySelector('.mw-nav__theme').addEventListener('click', function () {
      document.documentElement.classList.toggle('dark');
      if (window.Cookies) Cookies.set('dark', document.documentElement.classList.contains('dark') ? 'true' : 'false');
    });
  }

  if (!nav) return;
  nav.classList.add('mw-portfolio-nav');
  var pageName = location.pathname.split('/').pop();
  var isLegacyCase = /^work-single-x[1-8]\.html$/.test(pageName);
  if (isLegacyCase || pageName === 'about.html' || pageName === 'contact.html') {
    document.body.classList.add('mw-legacy-mobile-page');
    if (isLegacyCase) document.body.classList.add('mw-legacy-mobile-case');
    document.body.style.setProperty('--mw-mobile-nav-bg', nav.style.getPropertyValue('--mw-mobile-nav-bg') || '#fff');
    var pageTitle = document.createElement('span');
    pageTitle.className = 'mw-nav__page';
    pageTitle.textContent = 'Maggie Will Design';
    nav.querySelector('.mw-nav__brand').after(pageTitle);
    var footer = document.querySelector('footer:not(.bottom)');
    if (footer && isLegacyCase) {
      var originalForms = document.querySelectorAll('iframe[src*="docs.google.com/forms/"]');
      var feedbackUrl = originalForms.length ? originalForms[0].getAttribute('src') : 'https://docs.google.com/forms/d/e/1FAIpQLSfV-FBtcNsd7X-aTGZBU0tgrOkkSdIJivGW1TprAXkO8SjJKw/viewform?embedded=true';
      originalForms.forEach(function (frame) {
        frame.removeAttribute('src');
        frame.parentElement.classList.add('mw-legacy-original-feedback');
      });
      var feedback = document.createElement('section');
      feedback.className = 'mw-legacy-feedback';
      feedback.innerHTML = '<div class="container"><button type="button" class="mw-legacy-feedback__toggle" aria-expanded="false" aria-controls="mw-legacy-feedback-form">Feedback Form <span aria-hidden="true">+</span></button><div id="mw-legacy-feedback-form" hidden><iframe title="Feedback form" loading="lazy" width="100%" height="1400"></iframe></div></div>';
      footer.before(feedback);
      var feedbackButton = feedback.querySelector('button');
      var feedbackPanel = feedback.querySelector('#mw-legacy-feedback-form');
      feedbackButton.addEventListener('click', function () {
        var expanded = feedbackButton.getAttribute('aria-expanded') === 'true';
        feedbackButton.setAttribute('aria-expanded', String(!expanded));
        feedbackButton.querySelector('span').textContent = expanded ? '+' : '\u2212';
        feedbackPanel.hidden = expanded;
        var frame = feedbackPanel.querySelector('iframe');
        if (!expanded && !frame.hasAttribute('src')) frame.src = feedbackUrl;
      });
    }
    var backToTop = document.createElement('button');
    backToTop.type = 'button';
    backToTop.className = 'mw-legacy-back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.style.setProperty('--mw-mobile-nav-bg', nav.style.getPropertyValue('--mw-mobile-nav-bg') || '#fff');
    backToTop.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span>Top</span>';
    document.body.appendChild(backToTop);
    function updateBackToTop() {
      var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      var threshold = Math.min(window.innerHeight * 2, scrollableHeight / 2);
      backToTop.classList.toggle('is-visible', scrollableHeight > 0 && window.scrollY > threshold);
    }
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    window.addEventListener('resize', updateBackToTop);
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    updateBackToTop();
    if (isLegacyCase) {
      var legacyPagination = document.querySelector('.pagination');
      var caseNumber = Number(pageName.match(/x(\d+)/)[1]);
      var nextLink = legacyPagination && legacyPagination.querySelector('.next');
      var projectNavigation = document.createElement('nav');
      projectNavigation.className = 'mw-legacy-pagination';
      projectNavigation.setAttribute('aria-label', 'Project navigation');
      var previousNumber = caseNumber === 1 ? 9 : caseNumber - 1;
      var nextHref = nextLink ? nextLink.getAttribute('href') : 'work-single-x' + (caseNumber + 1) + '.html';
      projectNavigation.innerHTML = '<a href="work-single-x' + previousNumber + '.html"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg> Previous</a><a href="work.html" class="mw-legacy-pagination__work">Work</a><a href="' + nextHref + '">Next <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>';
      if (legacyPagination) {
        legacyPagination.replaceWith(projectNavigation);
      } else if (footer) {
        var navigationSection = document.createElement('div');
        navigationSection.className = 'mw-legacy-pagination-container container';
        navigationSection.appendChild(projectNavigation);
        footer.before(navigationSection);
      }
      var trigger = document.querySelector('.hero .arrow');
      var panel = trigger && trigger.nextElementSibling;
      if (panel && panel.classList.contains('accordion__body')) {
        var overview = document.createElement('button');
        overview.type = 'button';
        overview.className = 'mw-legacy-overview-toggle';
        overview.setAttribute('aria-expanded', 'false');
        panel.id = 'mw-legacy-overview';
        overview.setAttribute('aria-controls', panel.id);
        overview.innerHTML = 'Project Overview <span aria-hidden="true">+</span>';
        trigger.before(overview);
        overview.addEventListener('click', function () {
          var expanded = overview.getAttribute('aria-expanded') === 'true';
          overview.setAttribute('aria-expanded', String(!expanded));
          overview.querySelector('span').textContent = expanded ? '+' : '\u2212';
          jQuery(panel).stop(true, true).slideToggle(400);
        });
        window.matchMedia('(min-width: 768px)').addEventListener('change', function () {
          jQuery(panel).stop(true, true).removeAttr('style');
          overview.setAttribute('aria-expanded', 'false');
          overview.querySelector('span').textContent = '+';
        });
      }
    }
  }
  var menu = nav.querySelector('.mw-nav__links');
  if (!menu) return;
  menu.id = 'mw-mobile-menu';
  var toggle = nav.querySelector('.mw-nav__toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mw-nav__toggle';
    toggle.setAttribute('aria-controls', menu.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    toggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>';
    nav.querySelector('.mw-nav__inner').appendChild(toggle);
  }
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    menu.classList.remove('is-open');
  }
  toggle.addEventListener('click', function () {
    var open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
}());