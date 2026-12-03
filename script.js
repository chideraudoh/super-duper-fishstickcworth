(() => {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    const finishLoading = async () => {
      const eagerImages = Array.from(document.images).filter((image) => image.loading !== 'lazy');
      await Promise.allSettled([
        document.fonts?.ready,
        ...eagerImages.map((image) => image.decode?.())
      ]);
      document.body.classList.remove('is-loading');
      loader.classList.add('is-hidden');
      window.setTimeout(() => loader.remove(), 450);
    };

    if (document.readyState === 'complete') finishLoading();
    else window.addEventListener('load', finishLoading, { once: true });
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('.announcement').forEach((bar) => {
    if (bar.querySelector('.announcement-phones')) return;
    const phones = document.createElement('div');
    phones.className = 'announcement-phones';
    phones.innerHTML = '<a href="tel:+2348161838933"><span aria-hidden="true">☎</span> 0816 183 8933</a><a href="tel:+2349078844635"><span aria-hidden="true">☎</span> 0907 884 4635</a>';
    bar.insertBefore(phones, bar.querySelector('a'));
  });

  document.querySelectorAll('.footer-address').forEach((footer) => {
    const address = footer.querySelector('p');
    if (address) address.innerHTML = 'Shop B191, Alaba Int’l Market<br>Lagos State, Nigeria';
    if (!footer.querySelector('.footer-contact')) {
      const contact = document.createElement('p');
      contact.className = 'footer-contact';
      contact.innerHTML = '<a class="contact-row" href="tel:+2348161838933"><span class="contact-icon">☎</span><span>0816 183 8933</span></a><a class="contact-row" href="tel:+2349078844635"><span class="contact-icon">☎</span><span>0907 884 4635</span></a><a class="contact-row" href="https://wa.me/2348161838933"><span class="whatsapp-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.5-1.3A9.7 9.7 0 1 0 12 2Zm0 17.6a7.8 7.8 0 0 1-4-.0l-.4-.2-3.2.8.8-3.1-.2-.4A7.8 7.8 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1s-.6.8-.8.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.6 2.5 3.8 3.4 1.3.5 1.8.6 2.4.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1s-.2-.2-.4-.3Z"/></svg></span><span>WhatsApp 0816 183 8933</span></a><a class="contact-row" href="https://wa.me/2349078844635"><span class="whatsapp-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.5-1.3A9.7 9.7 0 1 0 12 2Zm0 17.6a7.8 7.8 0 0 1-4-.0l-.4-.2-3.2.8.8-3.1-.2-.4A7.8 7.8 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1s-.6.8-.8.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.6 2.5 3.8 3.4 1.3.5 1.8.6 2.4.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1s-.2-.2-.4-.3Z"/></svg></span><span>WhatsApp 0907 884 4635</span></a><a class="contact-row email-row" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=cworthenergyalabaoffice@gmail.com" target="_blank" rel="noopener"><span class="gmail-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M3 6.5 5.4 8.3V19H3a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z"/><path fill="#34A853" d="M18.6 8.3 21 6.5a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-2.4V8.3Z"/><path fill="#EA4335" d="M3 6.5 12 13l9-6.5-1.4-1.3a2 2 0 0 0-2.5-.1L12 9 6.9 5.1a2 2 0 0 0-2.5.1L3 6.5Z"/><path fill="#C5221F" d="M3 6.5V8.3l9 6.4 9-6.4V6.5l-9 6.4-9-6.4Z"/></svg></span><span>cworthenergyalabaoffice@gmail.com</span></a>';
      footer.append(contact);
    }
    if (!footer.querySelector('.social-links')) {
      const social = document.createElement('div');
      social.className = 'social-links';
      social.innerHTML = '<a href="https://www.facebook.com/share/19GWGSeDF1/" target="_blank" rel="noopener"><span class="social-icon facebook-icon" aria-hidden="true">f</span><span>Facebook</span></a><a href="https://www.instagram.com/cworthenergyalaba/" target="_blank" rel="noopener"><span class="social-icon instagram-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle class="insta-dot" cx="17.5" cy="6.7" r="1"></circle></svg></span><span>Instagram</span></a><a href="https://www.tiktok.com/@cworth.energy.lag?_r=1&amp;_t=ZS-9AlfV9plJSS" target="_blank" rel="noopener"><span class="social-icon tiktok-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19.6 8.2a7.3 7.3 0 0 1-4.5-1.5v7.1a5.5 5.5 0 1 1-5.5-5.5c.4 0 .8 0 1.2.1v3a2.6 2.6 0 1 0 1.4 2.3V2.5h3a4.4 4.4 0 0 0 4.4 4.4v3c.1 0 .1-1.7 0-1.7Z"/></svg></span><span>TikTok</span></a>';
      footer.append(social);
    }
  });

  document.querySelectorAll('main').forEach((main) => {
    if (main.nextElementSibling?.classList.contains('quick-contact')) return;
    const footerSocials = document.querySelector('.site-footer .social-links');
    const quickContact = document.createElement('aside');
    quickContact.className = 'quick-contact';
    quickContact.setAttribute('aria-label', 'Contact and social media');
    quickContact.innerHTML = '<div class="quick-contact-copy"><span class="quick-contact-label">HERE WHEN YOU NEED US</span><h2>Let’s talk about your power needs.</h2><p>Get a quick response from our team or follow Cworth Energy for updates.</p><div class="quick-socials-label">FOLLOW CWORTH ENERGY</div></div>';
    if (footerSocials) {
      const socialLinks = footerSocials.cloneNode(true);
      const whatsapp = document.createElement('a');
      whatsapp.href = 'https://wa.me/2348161838933';
      whatsapp.setAttribute('aria-label', 'WhatsApp 0816 183 8933');
      whatsapp.innerHTML = '<span class="social-icon whatsapp-social-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.5-1.3A9.7 9.7 0 1 0 12 2Zm0 17.6a7.8 7.8 0 0 1-4-.0l-.4-.2-3.2.8.8-3.1-.2-.4A7.8 7.8 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.5.1s-.6.8-.8.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-1.9-1.2 7.2 7.2 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.6 2.5 3.8 3.4 1.3.5 1.8.6 2.4.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1s-.2-.2-.4-.3Z"/></svg></span><span>WhatsApp</span>';
      socialLinks.prepend(whatsapp);
      quickContact.append(socialLinks);
    }
    main.after(quickContact);
  });

  const homeHero = document.querySelector('.hero-bg');
  if (homeHero && document.querySelector('.hero')) {
    const heroImages = [
      new URL('./img 5.jpeg', import.meta.url).href,
      new URL('./img 1.jpg', import.meta.url).href,
      new URL('./img 2.jpg', import.meta.url).href,
      new URL('./img 3.jpg', import.meta.url).href,
      new URL('./img 4.jpg', import.meta.url).href,
    ];
    const slides = heroImages.map((src, index) => {
      const slide = document.createElement('span');
      slide.className = `hero-slide${index === 0 ? ' is-active' : ''}`;
      slide.setAttribute('aria-hidden', 'true');
      slide.style.backgroundImage = `linear-gradient(90deg,rgba(5,18,36,.84),rgba(5,18,36,.48) 54%,rgba(5,18,36,.15)),linear-gradient(0deg,rgba(4,15,29,.3),transparent 30%),url('${src}')`;
      homeHero.append(slide);
      return slide;
    });
    let activeSlide = 0;
    window.setInterval(() => {
      const leavingSlide = slides[activeSlide];
      leavingSlide.classList.remove('is-active');
      leavingSlide.classList.add('is-leaving');
      activeSlide = (activeSlide + 1) % slides.length;
      slides[activeSlide].classList.add('is-active');
      window.setTimeout(() => leavingSlide.classList.remove('is-leaving'), 350);
    }, 3000);
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        nav.classList.remove('is-open');
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const product = params.get('product') || params.get('service');
  const select = document.querySelector('#product-select');
  if (product && select) {
    const option = Array.from(select.options).find((item) =>
      item.value.toLowerCase() === product.toLowerCase() || item.text.toLowerCase() === product.toLowerCase()
    );
    if (option) select.value = option.value;
  }

  const revealTargets = document.querySelectorAll('.product-card, .service-row');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -24px 0px' });

    revealTargets.forEach((item) => {
      item.classList.add('scroll-reveal');
      revealObserver.observe(item);
    });
  }
})();

