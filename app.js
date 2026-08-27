/* ==========================================================================
   MEN MKT - Interactive Logic Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initStatsCounter();
  initPortfolioFilters();
  initCalculator();
  initFAQAccordion();
  initMobileNav();
});

/* Header Scroll Glassmorphism Effect */
function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* Counter Animation for Statistics Bar */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          if (isNaN(target)) return;

          let count = 0;
          const duration = 1500;
          const increment = Math.ceil(target / (duration / 30));

          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            if (stat.textContent.includes('+')) {
              stat.textContent = `+${count}`;
            } else if (stat.textContent.includes('%')) {
              stat.textContent = `${count}%`;
            } else {
              stat.textContent = `${count}`;
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsBar = document.querySelector('.stats-bar');
  if (statsBar) observer.observe(statsBar);
}

/* Portfolio Filter Tabs */
function initPortfolioFilters() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const reelCards = document.querySelectorAll('.reel-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      reelCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'todos' || cat === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* Reel Modal Functions */
function openReelModal(title, description, imgPath) {
  const modal = document.getElementById('reelModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalImg = document.getElementById('modalImg');

  modalTitle.textContent = title;
  modalDesc.textContent = description;
  if (imgPath) modalImg.src = imgPath;

  modal.classList.add('active');
}

function closeReelModal() {
  const modal = document.getElementById('reelModal');
  modal.classList.remove('active');
}

/* Shooting Day Plan Calculator Logic */
function initCalculator() {
  const typeBtns = document.querySelectorAll('#typeGroup .opt-btn');
  const goalBtns = document.querySelectorAll('#goalGroup .opt-btn');
  const freqBtns = document.querySelectorAll('#freqGroup .opt-btn');

  let state = {
    type: 'servicio',
    goal: 'ventas',
    freq: 'mensual'
  };

  function setupGroup(buttons, stateKey) {
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state[stateKey] = btn.getAttribute('data-value');
        updateCalculatorOutput();
      });
    });
  }

  setupGroup(typeBtns, 'type');
  setupGroup(goalBtns, 'goal');
  setupGroup(freqBtns, 'freq');

  function updateCalculatorOutput() {
    const calcBadge = document.getElementById('calcBadge');
    const calcTitle = document.getElementById('calcTitle');
    const calcVideos = document.getElementById('calcVideos');
    const calcBonus = document.getElementById('calcBonus');
    const calcWpBtn = document.getElementById('calcWpBtn');

    let title = "PLAN SHOOTING EXPRESS";
    let badge = "Recomendado";
    let videosCount = state.freq === 'mensual' ? 12 : 24;
    let videoText = `${videosCount} Reels/TikToks editados profesionales`;
    let bonusText = "Estrategia de Pauta Meta Ads orientada a Ventas";

    if (state.type === 'servicio') {
      badge = "Especial para Servicios & Consultoría";
      title = state.freq === 'mensual' ? "PLAN AUTORIDAD & LEADS" : "PLAN ESCALA TOTAL";
      bonusText = "Guiones de venta de alta conversión + embudo a WhatsApp";
    } else if (state.type === 'ecommerce') {
      badge = "Especial para E-Commerce / Productos";
      title = state.freq === 'mensual' ? "PLAN PRODUCTO VIRAL" : "PLAN CATÁLOGO EN VIDEO";
      bonusText = "Videos orientados a RoAS alto en Instagram Ads";
    } else if (state.type === 'marca') {
      badge = "Especial Marca Personal";
      title = "PLAN BRANDING AUDACIOSO";
      bonusText = "Creación de marca personal líder en tu nicho";
    } else {
      badge = "Especial Local Físico";
      title = "PLAN TRÁFICO AL LOCAL";
      bonusText = "Campañas de geolocalización e impacto regional";
    }

    calcBadge.textContent = badge;
    calcTitle.textContent = title;
    calcVideos.textContent = videoText;
    calcBonus.textContent = bonusText;

    const message = encodeURIComponent(`Hola MEN MKT! Me interesa el plan "${title}" (${videosCount} videos, frecuencia ${state.freq}). Me gustaría recibir más información.`);
    calcWpBtn.href = `https://wa.link/p8tq0l?text=${message}`;
  }

  updateCalculatorOutput();
}

/* FAQ Accordion Toggle */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* Mobile Nav Menu Drawer Toggle */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}
