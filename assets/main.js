const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* Recorrido: scrollytelling */
const journeyData = [
  {
    region: 'Atacama',
    eyebrow: 'Explorar',
    heading: 'La innovación comienza con una pregunta.',
    desc: 'Exploramos nuevas tecnologías y desafíos reales para abrir posibilidades donde antes no las había.',
  },
  {
    region: 'Rapa Nui',
    eyebrow: 'Compartir',
    heading: 'El conocimiento crece cuando se comparte.',
    desc: 'Construimos comunidad, identidad y colaboración respetuosa con los territorios.',
  },
  {
    region: 'Zona Central',
    eyebrow: 'Conectar',
    heading: 'Las soluciones nacen cuando conectamos capacidades.',
    desc: 'Acercamos talento, universidades, pymes, instituciones y comunidades para crear valor en conjunto.',
  },
  {
    region: 'Sur',
    eyebrow: 'Crear',
    heading: 'Transformamos conocimiento en acción.',
    desc: 'Formación, experimentación y prototipos convierten las ideas en soluciones que se pueden probar.',
  },
  {
    region: 'Patagonia',
    eyebrow: 'Descentralizar',
    heading: 'El talento no depende de la distancia.',
    desc: 'Impulsamos oportunidades y redes más allá de los centros tradicionales de innovación.',
  },
  {
    region: 'Antártica',
    eyebrow: 'Proyectar',
    heading: 'Cooperamos para enfrentar los desafíos del futuro.',
    desc: 'Ciencia, sostenibilidad y tecnología orientadas a un futuro que se construye con mirada de largo plazo.',
  },
];

const journeyWrapper = document.getElementById('journey-wrapper');

if (journeyWrapper) {
  const slides = document.querySelectorAll('.journey-slide');
  const trackLabels = document.querySelectorAll('.journey-track-labels span');
  const numEl = document.getElementById('journey-num');
  const regionEl = document.getElementById('journey-region-name');
  const eyebrowEl = document.getElementById('journey-eyebrow');
  const headingEl = document.getElementById('journey-heading');
  const descEl = document.getElementById('journey-desc');
  const barActiveEl = document.getElementById('journey-bar-active');
  const trackFillEl = document.getElementById('journey-track-fill');
  const trackDotEl = document.getElementById('journey-track-dot');
  const journeyContentEl = document.querySelector('.journey-content');

  let currentIndex = -1;
  let ticking = false;

  function renderSlide(index) {
    if (index === currentIndex) return;
    currentIndex = index;

    const data = journeyData[index];

    journeyContentEl.classList.add('is-changing');
    window.setTimeout(() => {
      numEl.textContent = String(index + 1).padStart(2, '0');
      regionEl.textContent = data.region;
      eyebrowEl.textContent = data.eyebrow;
      headingEl.textContent = data.heading;
      descEl.textContent = data.desc;
      barActiveEl.textContent = data.region;
      journeyContentEl.classList.remove('is-changing');
    }, 220);

    slides.forEach((slide) => {
      const slideIndex = Number(slide.dataset.index);
      slide.classList.toggle('is-active', slideIndex === index);
      slide.classList.toggle('is-past', slideIndex < index);
    });
    trackLabels.forEach((label) => {
      label.classList.toggle('is-active', Number(label.dataset.index) === index);
    });
  }

  function updateJourney() {
    ticking = false;

    const rect = journeyWrapper.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const wrapperHeight = journeyWrapper.offsetHeight;
    const maxScroll = wrapperHeight - viewportHeight;
    const scrolled = -rect.top;
    let progress = maxScroll > 0 ? scrolled / maxScroll : 0;
    progress = Math.min(Math.max(progress, 0), 1);

    trackFillEl.style.width = `${progress * 100}%`;
    trackDotEl.style.left = `${progress * 100}%`;

    const slideCount = journeyData.length;
    let index = Math.floor(progress * slideCount);
    index = Math.min(index, slideCount - 1);

    renderSlide(index);
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateJourney);
    }
  }

  updateJourney();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

/* Trayectoria: scrollytelling horizontal */
const trayectoriaWrapper = document.getElementById('trayectoria-wrapper');

if (trayectoriaWrapper) {
  const lineFillEl = document.getElementById('trayectoria-line-fill');
  const milestones = Array.from(trayectoriaWrapper.querySelectorAll('.trayectoria-milestone'));

  const x1 = parseFloat(lineFillEl.getAttribute('x1'));
  const y1 = parseFloat(lineFillEl.getAttribute('y1'));
  const x2End = parseFloat(lineFillEl.getAttribute('x2'));
  const y2End = parseFloat(lineFillEl.getAttribute('y2'));

  function updateTrayectoria() {
    const rect = trayectoriaWrapper.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const wrapperHeight = trayectoriaWrapper.offsetHeight;
    const maxScroll = wrapperHeight - viewportHeight;
    const scrolled = -rect.top;
    let progress = maxScroll > 0 ? scrolled / maxScroll : 0;
    progress = Math.min(Math.max(progress, 0), 1);

    const progressPct = progress * 100;
    lineFillEl.setAttribute('x2', x1 + (x2End - x1) * progress);
    lineFillEl.setAttribute('y2', y1 + (y2End - y1) * progress);

    milestones.forEach((milestone) => {
      const milestonePct = parseFloat(milestone.style.left);
      milestone.classList.toggle('is-active', progressPct >= milestonePct - 1);
    });
  }

  window.addEventListener('scroll', updateTrayectoria, { passive: true });
  window.addEventListener('resize', updateTrayectoria);
  updateTrayectoria();
}

/* Participa: selector de próximo paso */
const participateData = {
  persona: {
    title: 'Aprende, crea y aporta desde tu experiencia.',
    desc: 'Súmate a la conversación, participa en encuentros y encuentra espacios para colaborar en proyectos.',
    cta: 'Entrar a Discord',
    href: 'https://discord.gg/sUpWey4U',
  },
  organizacion: {
    title: 'Conectemos capacidades para un desafío común.',
    desc: 'Podemos explorar formación, innovación abierta, transferencia tecnológica o colaboración institucional.',
    cta: 'Conversemos',
    href: 'https://linktr.ee/web3chile',
  },
  apoyo: {
    title: 'Ayuda a ampliar el alcance de la comunidad.',
    desc: 'Comparte redes, conocimiento, mentoría, espacios o recursos para habilitar nuevas oportunidades.',
    cta: 'Unirme a WhatsApp',
    href: 'https://chat.whatsapp.com/IU38ZwHD8MIFMrB11WbNxt',
  },
};

const participateLayout = document.getElementById('participate-layout');

if (participateLayout) {
  const tabs = participateLayout.querySelectorAll('.participate-tab');
  const titleEl = document.getElementById('participate-title');
  const descEl = document.getElementById('participate-desc');
  const ctaEl = document.getElementById('participate-cta');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = participateData[tab.dataset.key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      ctaEl.textContent = data.cta;
      ctaEl.href = data.href;
    });
  });
}
