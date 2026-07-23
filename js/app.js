// Main Client-Side Interactivity for Aurelia Luxury Estates Website

document.addEventListener('DOMContentLoaded', () => {
  // Locale detection
  const isFr = window.location.pathname.includes('/fr/');
  const lang = isFr ? 'fr' : 'en';

  // 1. Scrolled Header Effect
  const header = document.querySelector('.site-header');
  function checkScroll() {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }
  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // 2. Sliding Menu Panel Trigger
  const menuToggle = document.getElementById('menu-toggle-btn');
  const closeBtn = document.getElementById('close-menu-btn');
  const menuOverlay = document.getElementById('menu-overlay');
  const slidingMenu = document.getElementById('sliding-menu');

  if (menuToggle && slidingMenu && menuOverlay) {
    menuToggle.addEventListener('click', () => {
      slidingMenu.classList.add('open');
      menuOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn && slidingMenu && menuOverlay) {
    const closeMenu = () => {
      slidingMenu.classList.remove('open');
      menuOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    closeBtn.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && slidingMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // 3. Gallery Thumbnail Switcher
  const mainImg = document.getElementById('main-gallery-img');
  const thumbs = document.querySelectorAll('.thumb-item');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      if (mainImg) {
        mainImg.src = thumb.dataset.fullSrc;
      }
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // 4. Interactive Search Overlay & Real-time Properties Filtering
  const searchBtnHeader = document.getElementById('search-btn-header');
  const searchOverlay = document.getElementById('search-overlay');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const searchInput = document.getElementById('search-input');
  const searchForm = document.getElementById('search-form');
  const suggestionTags = document.querySelectorAll('.suggestion-tag');
  
  const filterRegion = document.getElementById('filter-region');
  const filterBeds = document.getElementById('filter-beds');
  const propertyCards = document.querySelectorAll('#properties-container .property-card-link');

  // Toggle Search Overlay
  if (searchBtnHeader && searchOverlay && closeSearchBtn) {
    searchBtnHeader.addEventListener('click', (e) => {
      e.preventDefault();
      searchOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        searchInput.focus();
      }
    });

    const closeSearch = () => {
      searchOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };

    closeSearchBtn.addEventListener('click', closeSearch);
    
    // Close on clicking outside container
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) {
        closeSearch();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
        closeSearch();
      }
    });
  }

  // Unified Filtering Function (incorporates Region, Beds, and Search Text)
  function filterProperties() {
    const region = filterRegion ? filterRegion.value : 'all';
    const beds = filterBeds ? filterBeds.value : 'all';
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    propertyCards.forEach(card => {
      const cardRegion = card.dataset.region;
      const cardBeds = parseInt(card.dataset.beds) || 0;
      
      // Match Region
      const matchRegion = region === 'all' || cardRegion === region;
      
      // Match Beds
      let matchBeds = true;
      if (beds !== 'all') {
        const val = parseInt(beds);
        if (val === 6) {
          matchBeds = cardBeds >= 6;
        } else {
          matchBeds = cardBeds === val;
        }
      }

      // Match Search text
      let matchSearch = true;
      if (query) {
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const location = card.querySelector('.card-location-overlay')?.textContent.toLowerCase() || '';
        // Decode description text
        let description = '';
        if (card.dataset.searchInfo) {
          try {
            description = decodeURIComponent(card.dataset.searchInfo).toLowerCase();
          } catch (e) {
            description = card.dataset.searchInfo.toLowerCase();
          }
        }
        matchSearch = title.includes(query) || location.includes(query) || description.includes(query) || cardRegion.toLowerCase().includes(query);
      }

      if (matchRegion && matchBeds && matchSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // Hook up filter listeners
  if (filterRegion) filterRegion.addEventListener('change', filterProperties);
  if (filterBeds) filterBeds.addEventListener('change', filterProperties);
  
  if (searchInput && propertyCards.length > 0) {
    searchInput.addEventListener('input', filterProperties);
  }

  // Search submission / Redirect logic
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput ? searchInput.value.trim() : '';
      if (!query) return;

      // If we are already on properties list page, just close search overlay and let real-time filter take care of it
      if (propertyCards.length > 0) {
        searchOverlay.classList.remove('open');
        document.body.style.overflow = '';
        return;
      }

      // Redirect cross-page
      const prefix = isFr ? '/fr/' : '/en/';
      let basePath = '';
      const idx = window.location.pathname.indexOf(prefix);
      if (idx !== -1) {
        basePath = window.location.pathname.substring(0, idx + prefix.length);
      } else {
        basePath = prefix;
      }
      window.location.href = basePath + 'properties/?search=' + encodeURIComponent(query);
    });
  }

  // Suggestion Tags clicks
  suggestionTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const query = tag.dataset.query;
      if (searchInput) {
        searchInput.value = query;
        // Trigger input event to update list in real-time
        searchInput.dispatchEvent(new Event('input'));
      }
      
      // Submit the form
      searchForm.dispatchEvent(new Event('submit'));
    });
  });

  // Extract ?search= URL parameters on load for properties page
  if (propertyCards.length > 0) {
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    const regionParam = urlParams.get('region');
    
    if (regionParam && filterRegion) {
      filterRegion.value = regionParam;
    }
    
    if (searchParam) {
      if (searchInput) searchInput.value = searchParam;
      // Pre-open the search overlay to show active search input
      if (searchOverlay) {
        searchOverlay.classList.add('open');
        searchInput.focus();
      }
    }
    filterProperties();
  }

  // 5. Currency Selection & Persisted Display Conversion
  const currencySelector = document.getElementById('currency-selector');
  const currencyCurrent = document.getElementById('currency-current');
  const currencyDropdown = document.getElementById('currency-dropdown');
  
  // Static Exchange Rates (EUR is base = 1.0)
  const rates = {
    EUR: 1.0,
    USD: 1.10,
    GBP: 0.85
  };

  const symbols = {
    EUR: '€',
    USD: '$',
    GBP: '£'
  };

  // Toggle Dropdown
  if (currencySelector && currencyDropdown) {
    currencySelector.addEventListener('click', (e) => {
      e.stopPropagation();
      currencySelector.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      currencySelector.classList.remove('active');
    });
  }

  // Format Currency Number
  function formatCurrency(amount, curr) {
    const symbol = symbols[curr];
    const formattedNum = Math.round(amount).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US');

    if (lang === 'fr') {
      return formattedNum + ' ' + symbol;
    } else {
      return symbol + formattedNum;
    }
  }

  // Update prices on the page
  function updatePrices(currency) {
    const rate = rates[currency];
    const priceElements = document.querySelectorAll('.price-val-converted');
    
    priceElements.forEach(el => {
      const baseEur = parseFloat(el.dataset.priceEur);
      if (isNaN(baseEur) || !baseEur) {
        el.textContent = lang === 'fr' ? 'Prix sur Demande' : 'Price on Request';
        return;
      }
      const converted = baseEur * rate;
      el.innerHTML = formatCurrency(converted, currency);
    });

    if (currencyCurrent) {
      currencyCurrent.textContent = currency;
    }
  }

  // Currency Selection Event
  if (currencyDropdown) {
    const items = currencyDropdown.querySelectorAll('.currency-dropdown-item');
    items.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const selected = item.dataset.currency;
        localStorage.setItem('selectedCurrency', selected);
        updatePrices(selected);
        currencySelector.classList.remove('active');
      });
    });
  }

  // Load Persisted Currency
  const persistedCurrency = localStorage.getItem('selectedCurrency') || 'EUR';
  updatePrices(persistedCurrency);

  // 6. Interactive Contact Forms Success Alert & Pre-fill
  const contactForm = document.querySelector('.contact-form-premium, #contact-form-premium');
  const projectInquiryForm = document.getElementById('project-inquiry-form');
  
  function handleFormSubmit(form, successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Replaces form with a premium feedback modal or banner
      const wrapper = form.parentElement;
      
      // Create elegant fade-in box
      const alertBox = document.createElement('div');
      alertBox.className = 'form-success-alert';
      alertBox.style.cssText = 'opacity: 0; transform: translateY(10px); transition: all 0.5s ease; background-color: #fcfbf9; border: 1px solid #1c1917; padding: 3rem 2rem; text-align: center; font-family: var(--font-serif);';
      
      alertBox.innerHTML = `
        <h3 style="font-size: 2rem; margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.05em; color: #1c1917;">Thank You</h3>
        <p style="font-family: var(--font-sans); font-size: 0.95rem; color: #666; line-height: 1.6;">${successMsg}</p>
        <button class="btn-premium" style="margin-top: 2rem; padding: 0.8rem 2rem;" onclick="location.reload()">OK</button>
      `;

      // Animate transition
      form.style.opacity = '0';
      form.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        form.style.display = 'none';
        wrapper.appendChild(alertBox);
        setTimeout(() => {
          alertBox.style.opacity = '1';
          alertBox.style.transform = 'translateY(0)';
        }, 50);
      }, 300);
    });
  }

  if (contactForm) {
    const success = lang === 'fr' 
      ? 'Merci pour votre message. Un conseiller Aurelia vous recontactera dans les plus brefs délais.'
      : 'Thank you for your message. An Aurelia advisor will contact you shortly.';
    handleFormSubmit(contactForm, success);
  }

  if (projectInquiryForm) {
    const success = lang === 'fr'
      ? 'Votre demande de brochure a bien été reçue. Nous vous l\'enverrons dans les plus brefs délais.'
      : 'Your inquiry has been received. We will send you the brochure and details shortly.';
    handleFormSubmit(projectInquiryForm, success);
  }

  // Pre-fill Subject parameter from URL
  const urlParams = new URLSearchParams(window.location.search);
  const subjectParam = urlParams.get('subject');
  if (subjectParam && contactForm) {
    const subjectInput = contactForm.querySelector('input[name="subject"], select[name="subject"], #subject');
    if (subjectInput) {
      subjectInput.value = subjectParam;
    } else {
      const msgArea = contactForm.querySelector('textarea, #message');
      if (msgArea) {
        msgArea.value = (lang === 'fr' ? 'Demande concernant : ' : 'Inquiry regarding: ') + subjectParam + '\n\n' + msgArea.value;
      }
    }
  }

  // 7. About Page Vertical Timeline Interactivity
  const timelineItems = document.querySelectorAll('.philosophy-item');
  const timelineImages = document.querySelectorAll('.philosophy-img');
  const captionText = document.getElementById('timeline-caption');
  
  if (timelineItems.length > 0 && timelineImages.length > 0) {
    timelineItems.forEach(item => {
      item.addEventListener('click', () => {
        const slideIndex = item.dataset.slide;
        
        timelineItems.forEach(t => t.classList.remove('active'));
        
        timelineImages.forEach(img => {
          img.classList.remove('active-img');
          img.classList.add('hidden-img');
        });
        
        item.classList.add('active');
        
        const activeImg = document.querySelector(`.philosophy-img[data-slide="${slideIndex}"]`);
        if (activeImg) {
          activeImg.classList.remove('hidden-img');
          activeImg.classList.add('active-img');
        }
        
        if (captionText) {
          captionText.textContent = item.dataset.caption;
        }
      });
    });
    
    const isDesktop = window.innerWidth >= 1024;
    if (isDesktop) {
      timelineItems.forEach((item, idx) => {
        const desc = item.querySelector('.philosophy-item-desc');
        if (desc) {
          if (idx === 0) {
            desc.style.maxHeight = '200px';
          } else {
            desc.style.maxHeight = '0px';
          }
        }
      });
      
      timelineItems.forEach(item => {
        item.addEventListener('click', () => {
          timelineItems.forEach(otherItem => {
            const desc = otherItem.querySelector('.philosophy-item-desc');
            if (desc) {
              if (otherItem === item) {
                desc.style.maxHeight = '200px';
              } else {
                desc.style.maxHeight = '0px';
              }
            }
          });
        });
      });
    }
  }
});
