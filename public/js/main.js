/**
 * Main application logic for Techgrova Global
 * Zero-dependency, clean vanilla JS
 * Full functionality across all pages
 */

// ══════════════════════════════════════════════════════════
// 1. GLOBAL HELPERS FOR TEMPLATE HANDLERS
// ══════════════════════════════════════════════════════════

/**
 * Toggle accordion items on Services & Startup pages (.da-accordion)
 * Called by onclick="daToggle(this)"
 */
window.daToggle = function(trigger) {
  const item = trigger.closest('.da-acc-item');
  if (!item) return;
  const isOpen = item.classList.contains('is-open');
  const accordion = item.closest('.da-accordion');
  if (accordion) {
    accordion.querySelectorAll('.da-acc-item').forEach(el => {
      el.classList.remove('is-open');
      const tr = el.querySelector('.da-trigger');
      if (tr) tr.setAttribute('aria-expanded', 'false');
    });
  }
  if (!isOpen) {
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  }
};

/**
 * Video Modal Player for Case Studies / Testimonials
 */
window.playTetiVideoV4 = function(playerId, url, btn) {
  const player = document.getElementById(playerId || 'cmn-ytplayer');
  const popup = document.getElementById('yt-player-pop');
  if (player && url) {
    player.src = url;
    player.style.display = 'block';
  }
  if (popup) {
    popup.style.display = 'block';
    popup.classList.add('active');
  }
};

window.closeYT_video = function() {
  const player = document.getElementById('cmn-ytplayer');
  const popup = document.getElementById('yt-player-pop');
  if (player) {
    player.src = '';
    player.style.display = 'none';
  }
  if (popup) {
    popup.style.display = 'none';
    popup.classList.remove('active');
  }
};

/**
 * Toggle extra cards in "Your Challenges. Our Solutions"
 * Called by onclick="_viewElm('help-grid', 3, this);"
 */
window._viewElm = function(containerClass, visibleCount, triggerBtn) {
  const container = document.querySelector('.' + containerClass);
  if (!container) return;
  const cards = container.querySelectorAll('.help-card');
  const isExpanded = triggerBtn.getAttribute('data-expanded') === 'true';

  if (!isExpanded) {
    cards.forEach((card, idx) => {
      if (idx >= visibleCount) {
        card.style.display = 'block';
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, (idx - visibleCount) * 60);
      }
    });
    triggerBtn.textContent = 'View Less';
    triggerBtn.setAttribute('data-expanded', 'true');
  } else {
    cards.forEach((card, idx) => {
      if (idx >= visibleCount) {
        card.style.display = 'none';
      }
    });
    triggerBtn.textContent = 'View All';
    triggerBtn.setAttribute('data-expanded', 'false');
    const helpSec = document.querySelector('.help-section');
    if (helpSec) {
      helpSec.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

/**
 * Exit Intent Popup Closer
 */
window.closeIntPopUp = function(popupId, bool) {
  const pop = document.getElementById(popupId);
  if (pop) {
    pop.classList.remove('visible');
  }
  try {
    sessionStorage.setItem('exitPopupDismissed', 'true');
  } catch (e) {}
};

/**
 * Scroll to consultation form from "Book A Call" CTA
 */
window.consultCTA_cb = function() {
  const formSec = document.getElementById('form') || document.getElementById('contact-form-section') || document.querySelector('.contact-us-section');
  if (formSec) {
    formSec.scrollIntoView({ behavior: 'smooth' });
    const nameInput = document.getElementById('cont_name') || formSec.querySelector('input[type="text"]');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 600);
    }
  }
};

// ══════════════════════════════════════════════════════════
// 2. FORM VALIDATION & CONSULTATION INTAKE
// ══════════════════════════════════════════════════════════

const countries = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Anguilla","Antigua & Barbuda","Argentina",
  "Armenia","Aruba","Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados",
  "Belarus","Belgium","Belize","Benin","Bermuda","Bhutan","Bolivia","Bosnia & Herzegovina","Botswana",
  "Brazil","British Virgin Islands","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon",
  "Canada","Cape Verde","Cayman Islands","Central African Republic","Chad","Chile","China","Colombia",
  "Congo","Cook Islands","Costa Rica","Cote D'Ivoire","Croatia","Cuba","Cyprus","Czech Republic",
  "Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Estonia",
  "Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece",
  "Greenland","Grenada","Guatemala","Guyana","Haiti","Honduras","Hong Kong","Hungary","Iceland",
  "India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan",
  "Kazakhstan","Kenya","Kuwait","Latvia","Lebanon","Lithuania","Luxembourg","Malaysia","Maldives",
  "Malta","Mauritius","Mexico","Monaco","Morocco","Nepal","Netherlands","New Zealand","Nigeria",
  "Norway","Oman","Pakistan","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar",
  "Romania","Russia","Saudi Arabia","Singapore","Slovakia","Slovenia","South Africa","South Korea",
  "Spain","Sri Lanka","Sweden","Switzerland","Taiwan","Thailand","Turkey","Ukraine","United Arab Emirates",
  "United Kingdom","United States of America","Uruguay","Uzbekistan","Vietnam","Yemen","Zambia","Zimbabwe"
];

function initCountryAutocomplete(inp) {
  if (!inp) return;
  let currentFocus = -1;

  inp.addEventListener('input', function() {
    const val = this.value;
    closeAllLists();
    if (!val) return;

    currentFocus = -1;
    const list = document.createElement('div');
    list.setAttribute('id', this.id + '-autocomplete-list');
    list.setAttribute('class', 'autocomplete-items has-data');
    this.parentNode.appendChild(list);

    let matchCount = 0;
    const lowerVal = val.toLowerCase();
    for (let i = 0; i < countries.length; i++) {
      if (countries[i].toLowerCase().includes(lowerVal) && matchCount < 10) {
        matchCount++;
        const item = document.createElement('div');
        const matchIdx = countries[i].toLowerCase().indexOf(lowerVal);
        item.innerHTML = countries[i].substring(0, matchIdx) +
          '<strong>' + countries[i].substring(matchIdx, matchIdx + val.length) + '</strong>' +
          countries[i].substring(matchIdx + val.length);
        item.innerHTML += "<input type='hidden' value='" + countries[i] + "'>";

        item.addEventListener('click', function() {
          inp.value = this.getElementsByTagName('input')[0].value;
          closeAllLists();
          inp.dispatchEvent(new Event('input'));
          inp.dispatchEvent(new Event('change'));
        });
        list.appendChild(item);
      }
    }
  });

  inp.addEventListener('keydown', function(e) {
    let list = document.getElementById(this.id + '-autocomplete-list');
    if (list) list = list.getElementsByTagName('div');
    if (e.keyCode === 40) { // Down
      currentFocus++;
      addActive(list);
    } else if (e.keyCode === 38) { // Up
      currentFocus--;
      addActive(list);
    } else if (e.keyCode === 13) { // Enter
      if (currentFocus > -1 && list) {
        e.preventDefault();
        list[currentFocus].click();
      }
    } else if (e.keyCode === 27) { // Escape
      closeAllLists();
    }
  });

  function addActive(items) {
    if (!items || !items.length) return;
    for (let i = 0; i < items.length; i++) items[i].classList.remove('autocomplete-active');
    if (currentFocus >= items.length) currentFocus = 0;
    if (currentFocus < 0) currentFocus = items.length - 1;
    items[currentFocus].classList.add('autocomplete-active');
    items[currentFocus].scrollIntoView({ block: 'nearest' });
  }

  function closeAllLists(elmnt) {
    const lists = document.getElementsByClassName('autocomplete-items');
    for (let i = 0; i < lists.length; i++) {
      if (elmnt !== lists[i] && elmnt !== inp) {
        lists[i].parentNode.removeChild(lists[i]);
      }
    }
  }

  document.addEventListener('click', function(e) {
    closeAllLists(e.target);
  });
}

/**
 * Lightweight NiceSelect Dropdown Implementation
 */
window.NiceSelect = {
  bind: function(selectEl, opts) {
    if (!selectEl) return;
    const placeholder = (opts && opts.placeholder) || 'Select one';
    selectEl.style.display = 'none';

    // Remove existing wrapper if already bound
    const existing = selectEl.parentNode.querySelector('.nice-select');
    if (existing) existing.remove();

    const wrapper = document.createElement('div');
    wrapper.className = 'nice-select wide';
    wrapper.setAttribute('tabindex', '0');

    const currentSpan = document.createElement('span');
    currentSpan.className = 'current';
    const selectedOption = selectEl.options[selectEl.selectedIndex];
    currentSpan.textContent = (selectedOption && selectedOption.value) ? selectedOption.textContent : placeholder;
    wrapper.appendChild(currentSpan);

    const dropdown = document.createElement('div');
    dropdown.className = 'nice-select-dropdown';

    const ul = document.createElement('ul');
    ul.className = 'list';

    // Build options from original select (including optgroups)
    Array.from(selectEl.children).forEach(child => {
      if (child.tagName === 'OPTGROUP') {
        const groupLi = document.createElement('li');
        groupLi.className = 'optgroup';
        groupLi.textContent = child.label;
        ul.appendChild(groupLi);

        Array.from(child.children).forEach(opt => {
          const optLi = document.createElement('li');
          optLi.className = 'option' + (opt.selected ? ' selected focus' : '');
          optLi.dataset.value = opt.value;
          optLi.textContent = opt.textContent;
          optLi.addEventListener('click', (e) => {
            e.stopPropagation();
            selectEl.value = opt.value;
            currentSpan.textContent = opt.textContent;
            ul.querySelectorAll('.option').forEach(o => o.classList.remove('selected', 'focus'));
            optLi.classList.add('selected', 'focus');
            wrapper.classList.remove('open');
            selectEl.dispatchEvent(new Event('change'));
          });
          ul.appendChild(optLi);
        });
      } else if (child.tagName === 'OPTION') {
        if (!child.value) return; // skip default blank option
        const optLi = document.createElement('li');
        optLi.className = 'option' + (child.selected ? ' selected focus' : '');
        optLi.dataset.value = child.value;
        optLi.textContent = child.textContent;
        optLi.addEventListener('click', (e) => {
          e.stopPropagation();
          selectEl.value = child.value;
          currentSpan.textContent = child.textContent;
          ul.querySelectorAll('.option').forEach(o => o.classList.remove('selected', 'focus'));
          optLi.classList.add('selected', 'focus');
          wrapper.classList.remove('open');
          selectEl.dispatchEvent(new Event('change'));
        });
        ul.appendChild(optLi);
      }
    });

    dropdown.appendChild(ul);
    wrapper.appendChild(dropdown);
    selectEl.parentNode.insertBefore(wrapper, selectEl.nextSibling);

    wrapper.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = wrapper.classList.contains('open');
      document.querySelectorAll('.nice-select.open').forEach(s => s.classList.remove('open'));
      if (!isOpen) wrapper.classList.add('open');
    });

    document.addEventListener('click', () => {
      wrapper.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') wrapper.classList.remove('open');
    });
  }
};

/**
 * Main form validation logic
 */
window.vcCmnFormValidation = function(hasQuiz) {
  const form = document.getElementById('contact-form-section') || document.querySelector('form.contact-form-section');
  if (!form) return false;

  const nameInput = form.querySelector('#cont_name') || form.querySelector('input[name="user-name"]');
  const emailInput = form.querySelector('#cont_email') || form.querySelector('input[name="user-email"]');
  const countryInput = form.querySelector('#cont_country') || form.querySelector('input[name="user-country"]');
  const serviceSelect = form.querySelector('#select-wehelp') || form.querySelector('select[name="we-help"]');
  const reqInput = form.querySelector('#user-req') || form.querySelector('textarea[name="user-req"]');
  const submitBtn = form.querySelector('#submitButton') || form.querySelector('input[type="submit"]');

  let isValid = true;

  const showError = (input, msg) => {
    if (!input) return;
    const parent = input.closest('.user-input') || input.parentElement;
    parent.classList.remove('success');
    parent.classList.add('verror');
    const small = parent.querySelector('small');
    if (small) {
      small.textContent = msg;
      small.style.visibility = 'visible';
      small.style.display = 'block';
    }
    isValid = false;
  };

  const showSuccess = (input) => {
    if (!input) return;
    const parent = input.closest('.user-input') || input.parentElement;
    parent.classList.remove('verror');
    parent.classList.add('success');
    const small = parent.querySelector('small');
    if (small) {
      small.style.visibility = 'hidden';
      small.style.display = 'none';
    }
  };

  // Name check
  if (!nameInput || nameInput.value.trim().length < 3) {
    showError(nameInput, 'Name must be at least 3 characters');
  } else {
    showSuccess(nameInput);
  }

  // Email check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
    showError(emailInput, 'Please enter a valid business email');
  } else {
    showSuccess(emailInput);
  }

  // Country check
  if (!countryInput || countryInput.value.trim().length < 2) {
    showError(countryInput, 'Please select your country');
  } else {
    showSuccess(countryInput);
  }

  // Service check
  if (serviceSelect && serviceSelect.value === '') {
    showError(serviceSelect, 'Please select a service');
  } else if (serviceSelect) {
    showSuccess(serviceSelect);
  }

  // Requirements check
  if (!reqInput || reqInput.value.trim().length < 3) {
    showError(reqInput, 'Please share your project brief or requirements');
  } else {
    showSuccess(reqInput);
  }

  if (!isValid) return false;

  // Submit Feedback
  if (submitBtn) {
    submitBtn.value = 'Submitting...';
    submitBtn.disabled = true;
  }

  setTimeout(() => {
    if (submitBtn) {
      submitBtn.value = '✓ Consultation Booked!';
      submitBtn.style.backgroundColor = '#16a34a';
    }
    alert('Thank you! Your consultation request has been received. Our team will reach out within 8 business hours.');
    form.reset();
    form.querySelectorAll('.user-input').forEach(u => u.classList.remove('success', 'verror'));
    const niceSelectCurrent = form.querySelector('.nice-select .current');
    if (niceSelectCurrent) niceSelectCurrent.textContent = 'Select one';
    if (submitBtn) {
      submitBtn.value = 'Enquire Now';
      submitBtn.style.backgroundColor = '';
      submitBtn.disabled = false;
    }
  }, 900);

  return false;
};

/**
 * File upload preview & remove
 */
window.handleFiles = function(files) {
  const gallery = document.getElementById('gallery') || document.getElementById('sbgallery');
  const errorContainer = document.getElementById('file-type-error') || document.getElementById('sb-file-type-error');
  if (errorContainer) errorContainer.textContent = '';
  if (!files || !files.length || !gallery) return;

  const count = files.length;
  if (count > 10) {
    if (errorContainer) errorContainer.textContent = 'You cannot upload more than 10 files.';
    return;
  }

  Array.from(files).forEach(file => {
    if (file.size > 20 * 1024 * 1024) {
      if (errorContainer) errorContainer.textContent = 'File exceeds maximum 20MB limit.';
      return;
    }

    const chip = document.createElement('div');
    chip.style.display = 'inline-flex';
    chip.style.alignItems = 'center';
    chip.style.gap = '8px';
    chip.style.margin = '4px';
    chip.style.padding = '6px 12px';
    chip.style.background = '#f1f5f9';
    chip.style.border = '1px solid #cbd5e1';
    chip.style.borderRadius = '20px';
    chip.style.fontSize = '12px';
    chip.style.color = '#334155';

    chip.innerHTML = `<span>📎 ${file.name.substring(0, 18)}...</span>
      <button type="button" style="background:none;border:none;color:#ef4444;font-weight:bold;cursor:pointer;padding:0 4px;">×</button>`;

    chip.querySelector('button').addEventListener('click', () => chip.remove());
    gallery.appendChild(chip);
  });
};

// ══════════════════════════════════════════════════════════
// 3. MAIN DOM READY CONTROLLERS
// ══════════════════════════════════════════════════════════

(function(fn){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fn);}else{fn();}})(() => {

  // A. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question') || item;
    question.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      faqItems.forEach(el => el.classList.remove('active'));
      if (!wasActive) {
        item.classList.add('active');
      }
    });
  });

  // B. Back to Top Floating Button
  const topIcon = document.querySelector('.fixed_top_icon');
  if (topIcon) {
    const handleScrollTop = () => {
      if (window.scrollY > 350) {
        topIcon.classList.add('active');
      } else {
        topIcon.classList.remove('active');
      }
    };
    window.addEventListener('scroll', handleScrollTop, { passive: true });
    handleScrollTop();

    const topBtn = topIcon.querySelector('.back-to-top-btn') || topIcon;
    topBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // C. AI Production Loop Auto-Rotation
  const initAiProductionLoop = () => {
    const aiSection = document.querySelector('.ai-production-loop');
    const aiItems = document.querySelectorAll('.ai-list .ai-item');
    if (!aiItems.length) return;

    let currentIndex = 0;
    let isPaused = false;
    let progress = 0;
    const duration = 5000; // 5 seconds per item
    let lastTime = performance.now();

    const setActive = (idx) => {
      currentIndex = idx;
      progress = 0;
      aiItems.forEach((item, i) => {
        item.classList.toggle('active', i === currentIndex);
        const prog = item.querySelector('.progress');
        if (prog) prog.style.width = '0%';
      });
    };

    const animateLoop = (now) => {
      const dt = now - lastTime;
      lastTime = now;

      if (!isPaused) {
        progress += (dt / duration) * 100;
        const currentItem = aiItems[currentIndex];
        if (currentItem) {
          const prog = currentItem.querySelector('.progress');
          if (prog) {
            prog.style.width = Math.min(progress, 100) + '%';
          }
        }

        if (progress >= 100) {
          setActive((currentIndex + 1) % aiItems.length);
        }
      }

      requestAnimationFrame(animateLoop);
    };

    aiItems.forEach((item, idx) => {
      item.addEventListener('click', () => {
        setActive(idx);
      });
    });

    if (aiSection) {
      aiSection.addEventListener('mouseenter', () => { isPaused = true; });
      aiSection.addEventListener('mouseleave', () => { isPaused = false; lastTime = performance.now(); });
    }

    setActive(0);
    requestAnimationFrame(animateLoop);
  };
  initAiProductionLoop();

  // D. Client Testimonials Swiper
  if (typeof Swiper !== 'undefined') {
    try {
      const sliderEl = document.querySelector('.feedback-slider') || document.querySelector('.feedbackSlider') || document.querySelector('.client-feedback .swiper');
      if (sliderEl) {
        new Swiper(sliderEl, {
          loop: true,
          centeredSlides: true,
          slidesPerView: 1.35,
          spaceBetween: 30,
          autoplay: {
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
          navigation: {
            nextEl: '.feedback-slider .swiper-button-next, .client-feedback .swiper-button-next',
            prevEl: '.feedback-slider .swiper-button-prev, .client-feedback .swiper-button-prev'
          },
          pagination: {
            el: '.feedback-slider .swiper-pagination, .client-feedback .swiper-pagination',
            clickable: true
          },
          breakpoints: {
            1200: { slidesPerView: 1.35, spaceBetween: 30 },
            768: { slidesPerView: 1.1, spaceBetween: 20 },
            0: { slidesPerView: 1, spaceBetween: 15 }
          }
        });
      }
    } catch (err) {
      console.warn('Swiper init info:', err);
    }
  }

  // D2. Testimonial Glider v10 ("What Our Clients Have to Say About Us")
  const initTestimonialGlider = () => {
    const testimonialSection = document.getElementById("testimonial-section-v10") || document.querySelector(".testimonial-section-v9");
    if (!testimonialSection) return;

    const el = testimonialSection.querySelector('.testimonial-cards.glider') || testimonialSection.querySelector('.testimonial-cards');
    const dotsContainer = testimonialSection.querySelector('#dots') || testimonialSection.querySelector('.glider-dots');

    if (el && typeof Glider !== 'undefined') {
      try {
        new Glider(el, {
          slidesToShow: 1,
          draggable: true,
          dots: dotsContainer || '#dots',
          scrollLock: true,
          centerMode: true,
          duration: 0.5
        });

        const avatars = [
          '/assets/dev-img/testimonails-v10/05-sm.webp',
          '/assets/dev-img/testimonails-v10/03-sm.webp',
          '/assets/dev-img/testimonails-v10/04-sm.webp',
          '/assets/dev-img/testimonails-v10/02-sm.webp',
          '/assets/dev-img/testimonails-v10/01-sm.webp'
        ];

        const applyDotImages = () => {
          const dots = dotsContainer ? dotsContainer.querySelectorAll('.glider-dot') : [];
          if (!dots || !dots.length) return;

          dots.forEach((dot, index) => {
            if (avatars[index]) {
              dot.style.cssText = `
                background-image: url(${avatars[index]});
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
              `;
              dot.textContent = '';
            }
          });
        };

        const observer = new MutationObserver(() => {
          applyDotImages();
        });

        if (dotsContainer) {
          observer.observe(dotsContainer, {
            childList: true,
            subtree: true
          });
        }

        applyDotImages();
      } catch (err) {
        console.warn('Testimonial Glider init:', err);
      }
    }
  };
  initTestimonialGlider();

  // E. Industries We Cater To Carousel / Scroll Controller
  const initIndustrySliders = () => {
    const sections = document.querySelectorAll('.industries-section, #cp-industry-v10, .indcater-section');
    sections.forEach(section => {
      const track = section.querySelector('.glider');
      if (!track) return;
      const prevBtn = section.querySelector('.glider-prev, .ind-prev');
      const nextBtn = section.querySelector('.glider-next, .ind-next');

      const getScrollStep = () => {
        const item = track.querySelector('.industry-item, .ind-box');
        if (item) {
          const style = window.getComputedStyle(track);
          const gap = parseFloat(style.columnGap || style.gap) || 24;
          return item.offsetWidth + gap;
        }
        return 340;
      };

      const updateNavButtons = () => {
        if (!prevBtn && !nextBtn) return;
        const maxScrollLeft = track.scrollWidth - track.clientWidth - 8;
        const currentScroll = track.scrollLeft;

        if (prevBtn) {
          if (currentScroll <= 6) {
            prevBtn.classList.add('at-start');
          } else {
            prevBtn.classList.remove('at-start');
          }
        }

        if (nextBtn) {
          if (currentScroll >= maxScrollLeft) {
            nextBtn.classList.add('at-end');
          } else {
            nextBtn.classList.remove('at-end');
          }
        }
      };

      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const maxScrollLeft = track.scrollWidth - track.clientWidth - 8;
          if (track.scrollLeft >= maxScrollLeft) {
            // Loop back to start
            track.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
          }
          setTimeout(updateNavButtons, 400);
        });
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (track.scrollLeft <= 6) {
            // Loop forward to end
            track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
          } else {
            track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
          }
          setTimeout(updateNavButtons, 400);
        });
      }

      track.addEventListener('scroll', updateNavButtons, { passive: true });
      window.addEventListener('resize', updateNavButtons, { passive: true });
      updateNavButtons();

      // Drag to scroll
      let isDown = false;
      let startX = 0;
      let scrollLeft = 0;
      let dragDistance = 0;

      track.addEventListener('mousedown', (e) => {
        isDown = true;
        dragDistance = 0;
        track.classList.add('is-dragging');
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
      });

      const stopDrag = () => {
        if (isDown) {
          isDown = false;
          track.classList.remove('is-dragging');
          updateNavButtons();
        }
      };

      window.addEventListener('mouseup', stopDrag);
      track.addEventListener('mouseleave', stopDrag);

      track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        dragDistance = Math.abs(walk);
        track.scrollLeft = scrollLeft - walk;
      });

      track.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
          if (dragDistance > 6) {
            e.preventDefault();
            e.stopPropagation();
            dragDistance = 0;
          }
        });
      });
    });
  };
  initIndustrySliders();

  // F. Country Autocomplete Initialization
  initCountryAutocomplete(document.getElementById('cont_country'));
  initCountryAutocomplete(document.getElementById('cont_country_sb'));

  // G. NiceSelect Dropdown Initialization
  document.querySelectorAll('select.selectize, #select-wehelp').forEach(sel => {
    if (window.NiceSelect) {
      window.NiceSelect.bind(sel, { placeholder: 'Select one' });
    }
  });

  // H. Drag and drop file drop area
  const dropAreas = document.querySelectorAll('#drop-area, #sbdrop-area');
  dropAreas.forEach(dropArea => {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.add('highlight');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropArea.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropArea.classList.remove('highlight');
      }, false);
    });

    dropArea.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files) {
        window.handleFiles(dt.files);
      }
    }, false);
  });

  // I. Exit Intent Detection
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0) {
      try {
        if (!sessionStorage.getItem('exitPopupDismissed')) {
          const popup = document.getElementById('intentPopup');
          if (popup) popup.classList.add('visible');
        }
      } catch (err) {}
    }
  });

  // J. Smooth Anchor Scrolling for page links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // ══════════════════════════════════════════════════════════
  // TECH STACK FILTER TABS
  // ══════════════════════════════════════════════════════════
  (function initTechStackFilter() {
    const tabContainer = document.querySelector('.tech-filter-tabs');
    if (!tabContainer) return;

    const tabs = tabContainer.querySelectorAll('.tech-tab');
    const grid = document.getElementById('tech-grid');
    if (!grid) return;
    const cards = grid.querySelectorAll('.vco-card');

    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        // Update active tab
        tabs.forEach(function(t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        var filter = tab.getAttribute('data-filter');

        // Filter cards with animation
        cards.forEach(function(card) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.classList.remove('tech-hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(function() {
              requestAnimationFrame(function() {
                card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              });
            });
          } else {
            card.classList.add('tech-hidden');
          }
        });
      });
    });
  })();

  // ══════════════════════════════════════════════════════════
  // COMPARISON SECTION ACCORDION & REVEAL (.vc-cs)
  // ══════════════════════════════════════════════════════════
  const vcCsRoot = document.querySelector('.vc-cs');
  if (vcCsRoot) {
    function vcCsToggle(item) {
      const accordion = item.closest('.vc-cs__accordion');
      if (!accordion) return;
      const isOpen = item.classList.contains('is-open');
      accordion.querySelectorAll('.vc-cs__acc-item').forEach(el => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.vc-cs__acc-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        const btn = item.querySelector('.vc-cs__acc-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
    }

    vcCsRoot.querySelectorAll('.vc-cs__acc-trigger').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        vcCsToggle(btn.closest('.vc-cs__acc-item'));
      });
      btn.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          vcCsToggle(btn.closest('.vc-cs__acc-item'));
        }
      });
    });

    if ('IntersectionObserver' in window) {
      const vcCsIO = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            vcCsIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      vcCsRoot.querySelectorAll('.vc-cs__reveal, [class*="vc-cs__reveal--"]').forEach(el => vcCsIO.observe(el));
    } else {
      vcCsRoot.querySelectorAll('.vc-cs__reveal, [class*="vc-cs__reveal--"]').forEach(el => el.classList.add('is-visible'));
    }
  }

  // ══════════════════════════════════════════════════════════
  // HIRE PAGE SCROLL REVEALS (.what-they-build & .how-to-evaluate)
  // ══════════════════════════════════════════════════════════
  if ('IntersectionObserver' in window) {
    const wtbRevealItems = document.querySelectorAll('.what-they-build .reveal');
    if (wtbRevealItems.length > 0) {
      const wtbIo = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); wtbIo.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      wtbRevealItems.forEach(el => wtbIo.observe(el));
    }

    const hteRevealItems = document.querySelectorAll('.how-to-evaluate .reveal');
    if (hteRevealItems.length > 0) {
      const hteIo = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); hteIo.unobserve(e.target); }
        });
      }, { threshold: 0.08 });
      hteRevealItems.forEach(el => hteIo.observe(el));
    }
  }
});

