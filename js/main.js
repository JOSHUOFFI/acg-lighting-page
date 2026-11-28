(() => {
  const themeKey = 'acg-lightning-theme';
  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const pageLoader = document.querySelector('.page-loader');
  if (pageLoader) {
    let revealTimer;
    let failSafeTimer;
    const dismissLoader = () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(failSafeTimer);
      pageLoader.hidden = true;
      pageLoader.setAttribute('aria-hidden', 'true');
    };
    if (document.readyState === 'complete') {
      dismissLoader();
    } else {
      revealTimer = window.setTimeout(() => {
        if (document.readyState !== 'complete') {
          pageLoader.hidden = false;
          pageLoader.setAttribute('aria-hidden', 'false');
        }
      }, 220);
      failSafeTimer = window.setTimeout(dismissLoader, 8000);
      window.addEventListener('load', dismissLoader, {once: true});
    }
  }
  const updateTheme = theme => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (themeMeta) themeMeta.content = theme === 'dark' ? '#121212' : '#f7f5f0';
    document.querySelectorAll('.site-header .brand-logo').forEach(logo => {
      logo.src = theme === 'dark' ? 'assets/images/branding/acg-lightning-logo-light.svg' : 'assets/images/branding/acg-lightning-logo.svg';
    });
    const loaderLogo = document.querySelector('.loader-logo');
    if (loaderLogo) loaderLogo.src = theme === 'dark' ? 'assets/images/branding/acg-lightning-logo-light.svg' : 'assets/images/branding/acg-lightning-logo.svg';
    document.querySelectorAll('.theme-toggle').forEach(button => {
      const target = theme === 'dark' ? 'light' : 'dark';
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', `Switch to ${target} mode`);
      button.title = `Switch to ${target} mode`;
    });
  };
  const readSavedTheme = () => {
    try {
      const saved = localStorage.getItem(themeKey);
      return saved === 'light' || saved === 'dark' ? saved : '';
    } catch { return ''; }
  };
  updateTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  const setImageState = (image, state) => {
    const frame = image.closest('.image-frame');
    image.classList.toggle('is-loaded', state === 'loaded');
    if (frame) {
      frame.classList.toggle('image-pending', state === 'pending');
      frame.classList.toggle('image-failed', state === 'failed');
    }
  };
  const trackImage = image => {
    if (!image.matches('.content-image')) return;
    if (!image.complete) {
      setImageState(image, 'pending');
    } else {
      setImageState(image, image.naturalWidth ? 'loaded' : 'failed');
    }
  };
  document.querySelectorAll('.content-image').forEach(trackImage);
  document.addEventListener('load', event => {
    if (event.target instanceof HTMLImageElement && event.target.matches('.content-image')) setImageState(event.target, 'loaded');
  }, true);
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement && event.target.matches('.content-image')) setImageState(event.target, 'failed');
  }, true);

  document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateTheme(theme);
    try { localStorage.setItem(themeKey, theme); } catch {}
  }));
  if (typeof window.matchMedia === 'function') {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = event => {
      if (!readSavedTheme()) updateTheme(event.matches ? 'dark' : 'light');
    };
    if (systemTheme.addEventListener) systemTheme.addEventListener('change', followSystem);
    else if (systemTheme.addListener) systemTheme.addListener(followSystem);
  }

  const contact = window.ACG_CONTACT || {};
  const icon = {
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.76L4 20l1.78-4.16A7.45 7.45 0 0 1 5 12.5 7.5 7.5 0 0 1 12.5 5H13a7 7 0 0 1 7 6.5Z"/><path d="M9 12h.01M12.5 12h.01M16 12h.01"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.48 0 .1 5.38.1 12c0 2.1.55 4.16 1.6 5.97L0 24l6.2-1.62a12 12 0 0 0 5.88 1.5h.01c6.62 0 12-5.38 12-12 0-3.2-1.25-6.2-3.57-8.4Zm-8.43 18.36h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.69.97.98-3.6-.23-.37a9.84 9.84 0 0 1-1.52-5.24c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.99c0 5.44-4.43 9.87-9.88 9.87Zm5.42-7.39c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.08-.79.38c-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.07 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="icon-fill" cx="17.5" cy="6.8" r="1"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="icon-fill" d="M13.4 21v-8.2h2.8l.42-3.2H13.4V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.12c-.3-.04-1.34-.12-2.55-.12-2.52 0-4.25 1.54-4.25 4.37V9.6H7.05v3.2H9.9V21h3.5Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4.5-1-1.1 2.2a15.3 15.3 0 0 1-7.1-7.1L10.5 10 9.5 5.5 7 3Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m4 7 8 6 8-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
  };

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    const closeMenu = () => {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('open');
      document.body.classList.remove('menu-open');
    };
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      toggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !expanded);
      document.body.classList.toggle('menu-open', !expanded);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  }

  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', updateHeader, {passive: true});
    updateHeader();
  }

  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const navSections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
      });
    }, {rootMargin: '-20% 0px -65% 0px', threshold: [0.05, 0.25, 0.5]});
    navSections.forEach(section => navObserver.observe(section));
  }

  document.querySelectorAll('[data-enquiry]').forEach(link => {
    link.addEventListener('click', event => {
      const raw = window.ACG_CONTACT?.whatsappNumber || '';
      const digits = raw.replace(/\D/g, '');
      if (!/^\d{8,15}$/.test(digits)) return;
      event.preventDefault();
      const subject = link.dataset.enquiry || 'a lighting enquiry';
      const message = encodeURIComponent(`Hello ACG Lightning, I would like to make an enquiry about ${subject}.`);
      window.open(`https://wa.me/${digits}?text=${message}`, '_blank', 'noopener,noreferrer');
    });
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const safeAnchor = (label, href, iconName, external = false, className = '') => {
    const link = document.createElement('a');
    link.className = `contact-channel ${className}`.trim();
    link.href = href;
    link.setAttribute('aria-label', label);
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.innerHTML = `${icon[iconName]}<span>${label}</span>`;
    return link;
  };

  const configuredChannels = () => {
    const channels = [];
    const rawWhatsapp = typeof contact.whatsappNumber === 'string' ? contact.whatsappNumber.trim() : '';
    const whatsappNumber = rawWhatsapp.replace(/\D/g, '');
    if (/^\d{8,15}$/.test(whatsappNumber) && !/placeholder|number/i.test(rawWhatsapp)) {
      const message = encodeURIComponent('Hello ACG Lightning, I found your website and would like to make an enquiry.');
      channels.push({label: 'WhatsApp', href: `https://wa.me/${whatsappNumber}?text=${message}`, icon: 'whatsapp', external: true, featured: true});
    }

    const social = (value, host) => {
      if (typeof value !== 'string' || !value.trim()) return '';
      const entry = value.trim();
      if (/^https:\/\//i.test(entry)) {
        try {
          const parsed = new URL(entry);
          return [host, `www.${host}`].includes(parsed.hostname.toLowerCase()) ? parsed.href : '';
        } catch { return ''; }
      }
      return /^[A-Za-z0-9._]+$/.test(entry.replace(/^@/, '')) ? `https://${host}/${entry.replace(/^@/, '')}` : '';
    };
    const instagram = social(contact.instagram, 'instagram.com');
    const facebook = social(contact.facebook, 'facebook.com');
    if (instagram) channels.push({label: 'Instagram', href: instagram, icon: 'instagram', external: true});
    if (facebook) channels.push({label: 'Facebook', href: facebook, icon: 'facebook', external: true});

    if (typeof contact.phone === 'string' && contact.phone.trim()) {
      const phone = contact.phone.trim();
      const dial = phone.replace(/[^\d+]/g, '');
      if (dial.replace(/\D/g, '').length >= 7) channels.push({label: phone, href: `tel:${dial}`, icon: 'phone'});
    }
    if (typeof contact.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      const email = contact.email.trim();
      channels.push({label: email, href: `mailto:${email}`, icon: 'email'});
    }
    return channels;
  };

  const channels = configuredChannels();
  document.querySelectorAll('[data-contact-list]').forEach(list => {
    channels.forEach(channel => list.append(safeAnchor(channel.label, channel.href, channel.icon, channel.external)));
    if (!channels.length) list.hidden = true;
  });
  document.querySelectorAll('[data-footer-contact]').forEach(list => {
    channels.forEach(channel => list.append(safeAnchor(channel.label, channel.href, channel.icon, channel.external)));
    if (!channels.length) list.hidden = true;
  });
  document.querySelectorAll('[data-social-list]').forEach(list => {
    channels.filter(channel => channel.icon === 'instagram' || channel.icon === 'facebook')
      .forEach(channel => list.append(safeAnchor(channel.label, channel.href, channel.icon, true)));
    if (!list.childElementCount) list.hidden = true;
  });

  const widget = document.createElement('aside');
  widget.className = 'contact-widget';
  widget.innerHTML = `<div class="contact-panel" id="contact-panel" role="region" aria-label="Contact options" aria-hidden="true"><div class="contact-panel-heading"><div><span class="eyebrow">ACG Lightning</span><h2>Let’s talk.</h2></div><button class="contact-panel-close" type="button" aria-label="Close contact options">${icon.close}</button></div><div class="contact-panel-links"></div><p class="contact-empty" hidden>Verified contact options will appear here once ACG Lightning adds them.</p></div><button class="contact-launcher" type="button" aria-label="Open contact options" aria-controls="contact-panel" aria-expanded="false" data-tooltip="Contact options">${icon.chat}</button>`;
  document.body.append(widget);

  const launcher = widget.querySelector('.contact-launcher');
  const panel = widget.querySelector('.contact-panel');
  const panelLinks = widget.querySelector('.contact-panel-links');
  const emptyState = widget.querySelector('.contact-empty');
  const closeButton = widget.querySelector('.contact-panel-close');
  channels.forEach(channel => panelLinks.append(safeAnchor(channel.label, channel.href, channel.icon, channel.external, channel.featured ? 'is-featured' : '')));
  emptyState.hidden = channels.length > 0;

  const setOpen = (open, returnFocus = false) => {
    widget.classList.toggle('is-open', open);
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Close contact options' : 'Open contact options');
    panel.setAttribute('aria-hidden', String(!open));
    if (open) closeButton.focus();
    else if (returnFocus) launcher.focus();
  };
  launcher.addEventListener('click', () => setOpen(!widget.classList.contains('is-open')));
  closeButton.addEventListener('click', () => setOpen(false, true));
  document.addEventListener('click', event => {
    if (widget.classList.contains('is-open') && !widget.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && widget.classList.contains('is-open')) setOpen(false, true);
  });

  const footer = document.querySelector('.site-footer');
  if (footer && 'IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(entries => {
      const footerVisible = entries.some(entry => entry.isIntersecting);
      widget.classList.toggle('footer-visible', footerVisible);
      if (footerVisible && widget.classList.contains('is-open')) setOpen(false);
    }, {threshold: 0.01});
    footerObserver.observe(footer);
  }

  document.addEventListener('focusin', event => {
    if (event.target.closest('.enquiry-form')) document.body.classList.add('form-active');
  });
  document.addEventListener('focusout', event => {
    if (event.target.closest('.enquiry-form')) {
      window.setTimeout(() => {
        if (!document.activeElement?.closest('.enquiry-form')) document.body.classList.remove('form-active');
      }, 0);
    }
  });

  const enableScrollReveals = () => {
    if (!('IntersectionObserver' in window) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;

    const revealTargets = document.querySelectorAll([
      '.page-intro > *',
      '.intro-mark',
      '.intro-copy',
      '.intro-body',
      '.value-strip > div',
      '.section-heading',
      '.category-card',
      '.product-card',
      '.center-action',
      '.benefits-heading',
      '.benefit-list article',
      '.application-card',
      '.gallery-grid figure',
      '.location-copy',
      '.location-visual',
      '.contact-copy',
      '.contact-details',
      '.editorial-image',
      '.editorial-copy',
      '.wholesale-image',
      '.wholesale-content',
      '.visit-copy',
      '.visit-visual',
      '.wholesale-details > *',
      '.wholesale-audience > div',
      '.contact-layout > *',
      '.footer-main > *',
      '.footer-bottom'
    ].join(','));
    if (!revealTargets.length) return;

    revealTargets.forEach(element => {
      const imageReveal = element.matches('.editorial-image,.wholesale-image,.visit-visual');
      element.dataset.motionReveal = imageReveal ? 'image' : 'content';
      const siblingIndex = Array.prototype.indexOf.call(element.parentElement.children, element);
      element.style.setProperty('--motion-index', String(Math.min(siblingIndex, 3)));
    });

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, {rootMargin: '0px 0px -7% 0px', threshold: 0.08});

    revealTargets.forEach(element => revealObserver.observe(element));
    document.documentElement.classList.add('motion-ready');
  };
  if (document.readyState !== 'complete') {
    document.addEventListener('DOMContentLoaded', enableScrollReveals, {once: true});
  } else {
    enableScrollReveals();
  }
})();
