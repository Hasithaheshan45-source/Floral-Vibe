/**
 * Floral Vibe — Interactive Event Decoration Website Scripts
 * Handles navigation, event/package auto-selection, gallery filtering,
 * lightbox modal, and WhatsApp quotation formatting.
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '94741645230';

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const eventCards = document.querySelectorAll('.event-card');
  const packageButtons = document.querySelectorAll('.select-package-btn');
  const eventTypeSelect = document.getElementById('event-type');
  const packageSelect = document.getElementById('selected-package');

  const selectionToast = document.getElementById('selection-toast');
  const selectionToastText = document.getElementById('selection-toast-text');
  const closeToastBtn = document.getElementById('close-toast');

  const galleryTabs = document.querySelectorAll('.gallery-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  const quotationForm = document.getElementById('quotation-form');
  const formError = document.getElementById('form-error');
  const eventDateInput = document.getElementById('event-date');
  const currentYearSpan = document.getElementById('current-year');

  // --------------------------------------------------------------------------
  // 1. Footer Year & Minimum Event Date
  // --------------------------------------------------------------------------
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  if (eventDateInput) {
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.setAttribute('min', today);
  }

  // --------------------------------------------------------------------------
  // 2. Sticky Navbar Scroll Effect & Mobile Menu Toggle
  // --------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  function setMobileMenuState(isOpen) {
    if (!mobileMenu || !mobileMenuBtn || !menuIconOpen || !menuIconClose) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    menuIconOpen.classList.toggle('hidden', isOpen);
    menuIconClose.classList.toggle('hidden', !isOpen);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isCurrentlyHidden = mobileMenu.classList.contains('hidden');
      setMobileMenuState(isCurrentlyHidden);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  // --------------------------------------------------------------------------
  // 3. Toast Helper for Interactive Selection Feedback
  // --------------------------------------------------------------------------
  function showSelectionToast(message) {
    if (!selectionToast || !selectionToastText) return;
    selectionToastText.textContent = message;
    selectionToast.classList.remove('hidden');
  }

  if (closeToastBtn && selectionToast) {
    closeToastBtn.addEventListener('click', () => {
      selectionToast.classList.add('hidden');
    });
  }

  // --------------------------------------------------------------------------
  // 4. Event Type Card Click -> Select in Form & Smooth Scroll
  // --------------------------------------------------------------------------
  eventCards.forEach((card) => {
    card.addEventListener('click', () => {
      const selectedEvent = card.dataset.eventType;
      if (!selectedEvent || !eventTypeSelect) return;

      // Update active card visual state
      eventCards.forEach((c) => c.classList.remove('selected-card'));
      card.classList.add('selected-card');

      // Auto-select in quotation form
      eventTypeSelect.value = selectedEvent;
      showSelectionToast(`Selected Event: ${selectedEvent}. Now choose a package or complete your quote below!`);

      // Smoothly scroll to Packages section
      const packagesSection = document.getElementById('packages');
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. Package Card Click -> Select in Form & Smooth Scroll to Quote
  // --------------------------------------------------------------------------
  packageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedPkg = btn.dataset.package;
      if (!selectedPkg || !packageSelect) return;

      // Update active package card visual state
      document.querySelectorAll('.package-card').forEach((c) => c.classList.remove('selected-card'));
      const parentCard = btn.closest('.package-card');
      if (parentCard) parentCard.classList.add('selected-card');

      // Auto-select in quotation form
      packageSelect.value = selectedPkg;
      showSelectionToast(`Selected Package: ${selectedPkg}. Please fill in your event details below.`);

      // Smoothly scroll to Quotation Form
      const quoteSection = document.getElementById('quote');
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 6. Portfolio / Gallery Filtering
  // --------------------------------------------------------------------------
  galleryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter || 'all';

      galleryTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      galleryItems.forEach((item) => {
        const categories = (item.dataset.categories || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        item.classList.toggle('hidden-item', !shouldShow);
      });
    });
  });

  // --------------------------------------------------------------------------
  // 7. Gallery Lightbox Modal
  // --------------------------------------------------------------------------
  let visibleGalleryItems = [];
  let currentLightboxIndex = 0;

  function getVisibleGalleryItems() {
    return Array.from(galleryItems).filter((item) => !item.classList.contains('hidden-item'));
  }

  function renderLightboxItem(index) {
    if (!visibleGalleryItems.length) return;
    currentLightboxIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIndex];
    const img = item.querySelector('img');

    if (img && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || 'Event decoration photo';
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = item.dataset.title || '';
    }
    if (lightboxCategory) {
      lightboxCategory.textContent = item.dataset.categoryLabel || '';
    }
  }

  function openLightbox(clickedItem, customItemsList) {
    visibleGalleryItems = customItemsList || getVisibleGalleryItems();
    const index = visibleGalleryItems.indexOf(clickedItem);
    renderLightboxItem(index >= 0 ? index : 0);

    if (lightboxModal) {
      lightboxModal.classList.remove('hidden');
      lightboxModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderLightboxItem(currentLightboxIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderLightboxItem(currentLightboxIndex + 1));
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightboxItem(currentLightboxIndex - 1);
    if (e.key === 'ArrowRight') renderLightboxItem(currentLightboxIndex + 1);
  });

  // --------------------------------------------------------------------------
  // 8. Quotation Form Validation & WhatsApp Redirect
  // --------------------------------------------------------------------------
  if (quotationForm) {
    quotationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const customerName = document.getElementById('customer-name')?.value.trim() || '';
      const eventType = eventTypeSelect?.value.trim() || '';
      const selectedPackage = packageSelect?.value.trim() || '';
      const themeColors = document.getElementById('theme-colors')?.value.trim() || '';
      const eventDate = eventDateInput?.value.trim() || '';
      const eventLocation = document.getElementById('event-location')?.value.trim() || '';
      const additionalNotes = document.getElementById('additional-notes')?.value.trim() || '';

      // Validate required fields
      const missingFields = [];
      if (!customerName) missingFields.push('Customer Name');
      if (!eventType) missingFields.push('Event Type');
      if (!selectedPackage) missingFields.push('Selected Package');
      if (!eventDate) missingFields.push('Event Date');
      if (!eventLocation) missingFields.push('Event Location / Venue');

      if (missingFields.length > 0) {
        if (formError) {
          formError.textContent = `Please complete the required fields: ${missingFields.join(', ')}.`;
          formError.classList.remove('hidden');
        }
        return;
      }

      if (formError) {
        formError.classList.add('hidden');
        formError.textContent = '';
      }

      // Format clean, structured WhatsApp message
      const messageLines = [
        'Hello Floral Vibe! ✨',
        'I would like to request a custom event decoration quotation.',
        '',
        `*Customer Name:* ${customerName}`,
        `*Event Type:* ${eventType}`,
        `*Selected Package:* ${selectedPackage}`,
        `*Preferred Theme & Colors:* ${themeColors || 'Open to suggestions'}`,
        `*Event Date:* ${eventDate}`,
        `*Event Location / Venue:* ${eventLocation}`,
        `*Additional Notes / Budget:* ${additionalNotes || 'None'}`,
        '',
        '📸 I will attach my reference image right here!',
      ];

      const encodedMessage = encodeURIComponent(messageLines.join('\n'));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // --------------------------------------------------------------------------
  // 9. WhatsApp Review Screenshots Gallery (Fallback & Click-to-Zoom Lightbox)
  // --------------------------------------------------------------------------
  const feedbackShotCards = document.querySelectorAll('.feedback-shot-card');

  feedbackShotCards.forEach((card) => {
    const img = card.querySelector('.feedback-shot-img');
    const fallback = card.querySelector('.feedback-fallback');
    if (!img) return;

    const showFallback = () => {
      img.classList.add('hidden');
      if (fallback) fallback.classList.remove('hidden');
      card.dataset.loaded = 'false';
      card.classList.remove('cursor-pointer');
    };

    const markLoaded = () => {
      card.dataset.loaded = 'true';
    };

    img.addEventListener('error', showFallback);
    img.addEventListener('load', markLoaded);

    if (img.complete) {
      if (img.naturalWidth === 0) {
        showFallback();
      } else {
        markLoaded();
      }
    }

    card.addEventListener('click', () => {
      if (card.dataset.loaded !== 'true') return;
      const loadedShots = Array.from(feedbackShotCards).filter(
        (c) => c.dataset.loaded === 'true'
      );
      openLightbox(card, loadedShots);
    });
  });

  // --------------------------------------------------------------------------
  // 10. Customer Text Reviews, Star Rating & LocalStorage Persistence
  // --------------------------------------------------------------------------
  const REVIEWS_STORAGE_KEY = 'floralVibeReviews';
  const reviewsGrid = document.getElementById('reviews-grid');
  const reviewForm = document.getElementById('review-form');
  const reviewError = document.getElementById('review-error');
  const reviewSuccess = document.getElementById('review-success');
  const reviewWhatsappShare = document.getElementById('review-whatsapp-share');
  const reviewRatingInput = document.getElementById('review-rating');
  const starRatingLabel = document.getElementById('star-rating-label');
  const starButtons = document.querySelectorAll('.star-btn');

  const DEFAULT_REVIEWS = [
    {
      name: 'Nethmi Jayawardena',
      eventType: 'Engagement',
      rating: 5,
      comment:
        'Floral Vibe turned our engagement stage into a dreamy blush and champagne wonderland! Every guest asked who did the decor.',
    },
    {
      name: 'Kavinda & Sachini',
      eventType: 'Homecoming',
      rating: 5,
      comment:
        'Stunning artificial & fresh floral blend, punctual setup team, and 100% matched our reference photo. Truly worth every rupee!',
    },
    {
      name: 'Amaya Wickramasinghe',
      eventType: 'Birthday Parties',
      rating: 5,
      comment:
        'Ordered the Full Balloon Decoration package for my daughter’s 1st birthday — pastel colors were gorgeous and lasted all evening.',
    },
  ];

  function getSavedReviews() {
    try {
      const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUserReview(review) {
    try {
      const existing = getSavedReviews();
      existing.unshift(review);
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  function createReviewCard(review) {
    const card = document.createElement('article');
    card.className =
      'rounded-2xl bg-white border border-champagne-300/50 p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between';

    const top = document.createElement('div');

    // Star Rating Row
    const starsWrap = document.createElement('div');
    starsWrap.className = 'flex items-center gap-1 text-champagne-500 text-lg mb-3';
    starsWrap.setAttribute('aria-label', `${review.rating} out of 5 stars`);
    const safeRating = Math.min(5, Math.max(1, Number(review.rating) || 5));
    for (let i = 1; i <= 5; i += 1) {
      const star = document.createElement('span');
      star.textContent = '★';
      if (i > safeRating) star.className = 'text-champagne-300/50';
      starsWrap.appendChild(star);
    }

    // Comment
    const comment = document.createElement('p');
    comment.className = 'text-sm text-charcoal-700 leading-relaxed italic mb-5';
    comment.textContent = `"${review.comment}"`;

    top.appendChild(starsWrap);
    top.appendChild(comment);

    // Author & Event Type Footer
    const footer = document.createElement('div');
    footer.className = 'pt-4 border-t border-blush-100 flex items-center justify-between gap-2';

    const nameEl = document.createElement('p');
    nameEl.className = 'font-serif font-bold text-charcoal-900 text-base';
    nameEl.textContent = review.name;

    const badge = document.createElement('span');
    badge.className =
      'px-3 py-1 rounded-full bg-blush-100 text-champagne-600 text-[11px] font-semibold shrink-0';
    badge.textContent = review.eventType;

    footer.appendChild(nameEl);
    footer.appendChild(badge);

    card.appendChild(top);
    card.appendChild(footer);
    return card;
  }

  function renderAllReviews() {
    if (!reviewsGrid) return;
    reviewsGrid.innerHTML = '';
    const allReviews = [...getSavedReviews(), ...DEFAULT_REVIEWS];
    allReviews.forEach((rev) => {
      reviewsGrid.appendChild(createReviewCard(rev));
    });
  }

  function updateStarVisuals(rating) {
    starButtons.forEach((btn) => {
      const val = Number(btn.dataset.rating);
      btn.classList.toggle('inactive', val > rating);
    });
    if (starRatingLabel) {
      starRatingLabel.textContent = `${rating} / 5 ${rating === 1 ? 'Star' : 'Stars'}`;
    }
  }

  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rating = Number(btn.dataset.rating) || 5;
      if (reviewRatingInput) reviewRatingInput.value = String(rating);
      updateStarVisuals(rating);
    });

    btn.addEventListener('mouseenter', () => {
      updateStarVisuals(Number(btn.dataset.rating) || 5);
    });
  });

  const starRatingContainer = document.getElementById('star-rating-input');
  if (starRatingContainer) {
    starRatingContainer.addEventListener('mouseleave', () => {
      const current = Number(reviewRatingInput?.value) || 5;
      updateStarVisuals(current);
    });
  }

  renderAllReviews();

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('review-name')?.value.trim() || '';
      const eventType = document.getElementById('review-event-type')?.value.trim() || '';
      const rating = Number(reviewRatingInput?.value) || 5;
      const comment = document.getElementById('review-comment')?.value.trim() || '';

      if (!name || !eventType || !comment) {
        if (reviewError) {
          reviewError.textContent = 'Please enter your name, event type, and feedback.';
          reviewError.classList.remove('hidden');
        }
        return;
      }

      if (reviewError) {
        reviewError.classList.add('hidden');
        reviewError.textContent = '';
      }

      const newReview = { name, eventType, rating, comment };
      saveUserReview(newReview);
      renderAllReviews();

      // Prepare optional WhatsApp copy link
      if (reviewWhatsappShare) {
        const starsText = '⭐'.repeat(rating);
        const waText = [
          'Hello Floral Vibe! ✨ Here is my event review:',
          '',
          `*Name:* ${name}`,
          `*Event Type:* ${eventType}`,
          `*Rating:* ${starsText} (${rating}/5)`,
          `*Review:* "${comment}"`,
        ].join('\n');
        reviewWhatsappShare.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
      }

      if (reviewSuccess) {
        reviewSuccess.classList.remove('hidden');
      }

      reviewForm.reset();
      if (reviewRatingInput) reviewRatingInput.value = '5';
      updateStarVisuals(5);
    });
  }
});
