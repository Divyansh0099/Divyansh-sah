(() => {
  'use strict';

  const EMAIL = 'divyanshsah015@gmail.com';

  const PROJECTS = {
    'crimson-noir': {
      kicker: 'MOTION & WEB · 2026',
      title: 'Crimson Noir — Scroll Cinema',
      desc: 'An interactive scroll-driven portrait study built with a 200-frame offscreen canvas cache, sub-frame optical blending, and Lenis-inspired wheel momentum for effortless 120Hz scrubbing.',
      tags: ['HTML5 Canvas', 'Sub-Frame Blending', 'Damped Wheel Physics', '4K Color Grading'],
      hasVideo: true
    },
    'obsidian-atelier': {
      kicker: 'BRAND IDENTITY · 2026',
      title: 'Obsidian Atelier Identity',
      desc: 'Complete luxury fashion and studio identity crafted around sharp serif typography, crimson foil accents, and dramatic low-key campaign photography.',
      tags: ['Brand Strategy', 'Monogram Crest', 'Editorial Print', 'Art Direction'],
      thumbClass: 'thumb-art-1',
      graphicTitle: 'OBSIDIAN'
    },
    'velvet-pulse': {
      kicker: 'UI / UX SYSTEMS · 2025',
      title: 'Velvet Pulse Synth Suite',
      desc: 'Spatial audio control interface tailored for dark mastering rooms, combining low-glare glass panels with tactile rotary telemetry.',
      tags: ['Design System', 'Audio UI', 'Dark Mode', 'Interactive Prototype'],
      thumbClass: 'thumb-art-2',
      graphicTitle: 'VELVET PULSE'
    },
    'noir-lookbook': {
      kicker: 'INTERACTIVE STORY · 2025',
      title: 'After Hours Lookbook',
      desc: 'Editorial digital release featuring horizontal marquee parallax, split-title reveals, and chiaroscuro portrait framing.',
      tags: ['Creative Dev', 'Kinetic Type', 'Editorial Web', 'Motion'],
      thumbClass: 'thumb-art-3',
      graphicTitle: 'AFTER HOURS'
    },
    'apex-telemetry': {
      kicker: 'PRODUCT DESIGN · 2025',
      title: 'Apex Telemetry Workspace',
      desc: 'High-density dark-mode analytics workspace built around keyboard-first navigation, crisp monospace readouts, and modular component tokens.',
      tags: ['SaaS UI', 'Design Tokens', 'Data Visualization', 'Front-End'],
      thumbClass: 'thumb-art-4',
      graphicTitle: 'APEX OS'
    },
    'scarlet-type': {
      kicker: 'VISUAL DIRECTION · 2025',
      title: 'Signal 09 Exhibition',
      desc: 'Typographic poster collection and motion teasers inspired by volumetric scarlet studio smoke and sharp geometric grid systems.',
      tags: ['Poster Design', 'Typography', 'Motion Teasers', 'Direction'],
      thumbClass: 'thumb-art-5',
      graphicTitle: 'SIGNAL 09'
    }
  };

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`Copied ${EMAIL} to clipboard`);
    } catch {
      showToast(`Email: ${EMAIL}`);
    }
  }

  document.getElementById('copy-email-hero').addEventListener('click', copyEmail);
  document.getElementById('copy-email-contact').addEventListener('click', copyEmail);
  document.getElementById('copy-email-footer')?.addEventListener('click', copyEmail);

  // Subtle 3D parallax on hero portrait & 4K backdrop
  const heroCard = document.getElementById('hero-card');
  const portraitFrame = document.getElementById('portrait-frame');
  const backdropImg = document.querySelector('.backdrop-img');

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    if (portraitFrame) {
      portraitFrame.style.transform = `translate3d(${nx * -8}px, ${ny * -6}px, 0)`;
    }
    if (backdropImg) {
      backdropImg.style.transform = `scale(1.06) translate3d(${nx * -12}px, ${ny * -10}px, 0)`;
    }
  }, { passive: true });

  // Sticky floating navbar on scroll + active link highlight
  const stickyNav = document.getElementById('sticky-nav');
  const sections = ['home', 'about', 'portfolio', 'testimonials', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const allNavLinks = Array.from(document.querySelectorAll('.nav-link'));

  function onScroll() {
    if (heroCard) {
      const rect = heroCard.getBoundingClientRect();
      stickyNav.classList.toggle('visible', rect.bottom < 120);
    }

    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let currentId = 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    allNavLinks.forEach((link) => {
      const target = link.getAttribute('href').slice(1);
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));

  // Portfolio Category Filter
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Case Study Modal
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalMedia = document.getElementById('modal-media');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTags = document.getElementById('modal-tags');
  const modalCta = document.getElementById('modal-cta');

  function openProjectModal(key) {
    const data = PROJECTS[key];
    if (!data) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalTags.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');

    if (data.hasVideo) {
      modalMedia.innerHTML = `<video src="assets/reel.mp4" controls autoplay loop muted playsinline></video>`;
    } else {
      modalMedia.innerHTML = `
        <div class="thumb-art ${data.thumbClass}" style="width:100%;height:100%">
          <div class="thumb-graphic">
            <span class="tg-kicker">${data.kicker}</span>
            <strong style="font-size:clamp(2rem,5vw,3.4rem)">${data.graphicTitle}</strong>
          </div>
        </div>
      `;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalMedia.innerHTML = '';
  }

  projectCards.forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
  });

  modalClose.addEventListener('click', closeProjectModal);
  modalCta.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal();
  });

  // Contact Inquiry Form -> opens pre-filled mailto to divyanshsah015@gmail.com
  const contactForm = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const sender = document.getElementById('c-email').value.trim();
    const scope = document.getElementById('c-scope').value;
    const msg = document.getElementById('c-msg').value.trim();

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${scope} — ${name}`);
    const body = encodeURIComponent(
      `Hi Divyansh,\n\nName: ${name}\nReply Email: ${sender}\nProject Type: ${scope}\n\n${msg}`
    );

    formNote.textContent = `Opening email draft to ${EMAIL}…`;
    showToast(`Draft ready for ${EMAIL}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });
})();
