/* -------------------------------------------------------------
 * JAVASCRIPT MAIN - ASTRA CORPORATE DMAIC PRESENTATION (VERSI 2)
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.presentation-container');
  const slides = document.querySelectorAll('.slide-section');
  const progressBar = document.querySelector('.progress-bar');
  const dotsNav = document.getElementById('dots-nav');
  const sidebarNavList = document.getElementById('sidebar-nav-list');
  const sidebarToggle = document.querySelector('.sidebar-toggle');
  const sidebarDrawer = document.querySelector('.sidebar-drawer');
  
  let currentSlideIndex = 0;
  let isScrolling = false;

  // Initialize Navigation Elements
  function initNavigation() {
    slides.forEach((slide, index) => {
      // 1. Create floating dot for each slide
      const dot = document.createElement('div');
      dot.className = `dot-item ${index === 0 ? 'active' : ''}`;
      dot.title = slide.dataset.title || `Slide ${index + 1}`;
      dot.addEventListener('click', () => scrollToSlide(index));
      dotsNav.appendChild(dot);

      // 2. Create sidebar item for each slide
      const li = document.createElement('li');
      li.className = `sidebar-nav-item ${index === 0 ? 'active' : ''}`;
      
      const phase = slide.dataset.phase || 'info';
      const indicator = document.createElement('span');
      indicator.className = `phase-indicator ${phase}`;
      indicator.textContent = phase;
      
      const titleText = document.createTextNode(` ${slide.dataset.title || 'Slide ' + (index + 1)}`);
      
      li.appendChild(indicator);
      li.appendChild(titleText);
      li.addEventListener('click', () => {
        scrollToSlide(index);
        sidebarDrawer.classList.remove('open');
      });
      sidebarNavList.appendChild(li);
    });
  }

  // Scroll to slide by index
  function scrollToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    isScrolling = true;
    currentSlideIndex = index;
    slides[index].scrollIntoView({ behavior: 'smooth' });
    updateActiveStates(index);
    
    // Allow scrolling after smooth animation finishes
    setTimeout(() => {
      isScrolling = false;
    }, 800);
  }

  // Update states of navigation indicators
  function updateActiveStates(index) {
    // Update dots
    const dots = document.querySelectorAll('.dot-item');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    // Update sidebar items
    const sidebarItems = document.querySelectorAll('.sidebar-nav-item');
    sidebarItems.forEach((item, idx) => {
      item.classList.toggle('active', idx === index);
    });

    // Update progress bar
    const progressPercent = ((index + 1) / slides.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Add active class to slide to trigger CSS transitions
    slides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.add('active');
        // Trigger specific JS transitions for this slide if they exist
        triggerSlideCallbacks(idx);
      } else {
        slide.classList.remove('active');
      }
    });
  }

  // Callback dispatcher for slide-specific animations
  function triggerSlideCallbacks(slideIndex) {
    const activeSlide = slides[slideIndex];
    
    // Trigger count-up numbers in current slide
    const counters = activeSlide.querySelectorAll('.count-up-number');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target || 0, 10);
      const suffix = counter.dataset.suffix || '';
      animateCount(counter, 0, target, 1500, suffix);
    });

    // Initialize/Animate charts on current slide if function exists
    if (window.animateSlideCharts) {
      window.animateSlideCharts(slideIndex);
    }
  }

  // Count up animations logic
  function animateCount(element, start, end, duration, suffix = '') {
    let startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const val = Math.floor(progress * (end - start) + start);
      
      // Format money values nicely if they represent rupiah amounts
      if (end >= 1000000) {
        element.textContent = 'Rp' + val.toLocaleString('id-ID') + suffix;
      } else {
        element.textContent = val.toLocaleString('id-ID') + suffix;
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    window.requestAnimationFrame(step);
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      scrollToSlide(currentSlideIndex + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(currentSlideIndex - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  // Mouse wheel snap override helper
  let scrollTimeout = null;
  container.addEventListener('scroll', () => {
    if (isScrolling) return;
    
    // Detect which slide is currently in view using scroll position
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const scrollPosition = container.scrollTop;
      const height = window.innerHeight;
      const index = Math.round(scrollPosition / height);
      if (index !== currentSlideIndex && index >= 0 && index < slides.length) {
        currentSlideIndex = index;
        updateActiveStates(index);
      }
    }, 100);
  });

  // Toggle Fullscreen Mode
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }

  // Sidebar toggle behavior
  sidebarToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebarDrawer.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (sidebarDrawer.classList.contains('open') && !sidebarDrawer.contains(e.target) && e.target !== sidebarToggle) {
      sidebarDrawer.classList.remove('open');
    }
  });

  // Initialize
  initNavigation();
  updateActiveStates(0);
});
