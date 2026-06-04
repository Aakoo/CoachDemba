document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initEntranceAnimations();
  initActiveLinkSync();
  initWhatsAppForm();
});

/**
 * Mobile Navigation Menu Toggle
 */
function initMobileMenu() {
  const burgerBtn = document.getElementById('btn-mobile-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (!burgerBtn || !navMenu) return;

  burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    
    // Toggle menu icon between burger (☰) and close (✕)
    if (navMenu.classList.contains('open')) {
      burgerBtn.innerHTML = '&#x2715;'; // Unicode multiplication sign (X)
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    } else {
      burgerBtn.innerHTML = '&#x2630;'; // Unicode trigram for heaven (burger icon)
      document.body.style.overflow = '';
    }
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      burgerBtn.innerHTML = '&#x2630;';
      document.body.style.overflow = '';
    });
  });
}

/**
 * Shrinking Header fallback for older browsers
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  // Even if native CSS is supported, we can toggle the class for style hooks
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once on load
}

/**
 * Scroll Entrance Animations Fallback (IntersectionObserver)
 */
function initEntranceAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // Viewport
      rootMargin: '0px',
      threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Stop tracking after it animates
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => {
      observer.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported: show all immediately
    animatedElements.forEach(el => {
      el.classList.add('revealed');
    });
  }
}

/**
 * Active Navigation Link Sync on scroll
 */
function initActiveLinkSync() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (sections.length === 0 || navLinks.length === 0) return;

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120; // Offset for header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Dynamic WhatsApp Form compiler and redirection
 */
function initWhatsAppForm() {
  const form = document.getElementById('transformation-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('form-name');
    const goalInput = document.getElementById('form-goal');
    const msgInput = document.getElementById('form-message');

    if (!nameInput || !goalInput) return;

    const name = nameInput.value.trim();
    const goal = goalInput.value;
    const userMessage = msgInput ? msgInput.value.trim() : '';

    // Choose translation/french text based on dropdown choice
    let goalText = '';
    switch (goal) {
      case 'lose_weight':
        goalText = 'Perdre du poids & éliminer le gras';
        break;
      case 'get_toned':
        goalText = 'Se tonifier & dessiner ma silhouette';
        break;
      case 'get_fitter':
        goalText = 'Améliorer ma condition physique & mes performances';
        break;
      default:
        goalText = 'Commencer une transformation physique';
    }

    // Construct the WhatsApp message
    let welcomeText = `Bonjour Coach Demba, je m'appelle ${name}. Je souhaite commencer une transformation physique.`;
    let detailText = `\n\n🎯 Mon objectif principal : ${goalText}.`;
    
    if (userMessage) {
      detailText += `\n\n💬 Message : ${userMessage}`;
    }
    
    const finalMessage = welcomeText + detailText;

    // Base WhatsApp API URL provided by the user
    // User URL: https://api.whatsapp.com/send/?phone=33623524084&text=Bonjour+Coach+Demba%2C+je+souhaite+commencer+une+transformation.&type=phone_number&app_absent=0
    const phoneNumber = '33623524084';
    const encodedMessage = encodeURIComponent(finalMessage);
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=${phoneNumber}&text=${encodedMessage}&type=phone_number&app_absent=0`;

    // Redirect to WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  });
}
