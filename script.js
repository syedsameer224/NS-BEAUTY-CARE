/**
 * NS Beauty Care - Main JavaScript (Advanced Luxury UI Edition)
 * Handles Navigation, Slideshow, Dynamic Staggered Portfolio Gallery, Lightbox, 
 * Scroll-Reveal Observer, Phone Formatting, Form Validation, & WhatsApp Redirection API.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Salon Configuration
    const WHATSAPP_NUMBER = '918095523887'; // Indian country code prefix + phone number

    // ----------------------------------------------------
    // 1. STICKY NAV & MOBILE MENU
    // ----------------------------------------------------
    const header = document.getElementById('header');
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveLink();
    });

    // Mobile nav toggle click
    mobileNavToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileNavToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileNavToggle.querySelector('i').classList.remove('fa-xmark');
            mobileNavToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // Highlight active section link on scroll
    const sections = document.querySelectorAll('section');
    function highlightActiveLink() {
        let scrollPosition = window.scrollY + 150; // offset for sticky header

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ----------------------------------------------------
    // 2. HERO SLIDESHOW (Using real salon images)
    // ----------------------------------------------------
    const heroSlides = [
        'WhatsApp Image 2026-06-17 at 1.49.28 PM.jpeg',
        'WhatsApp Image 2026-06-17 at 1.49.25 PM.jpeg',
        'WhatsApp Image 2026-06-17 at 1.49.31 PM.jpeg',
        'WhatsApp Image 2026-06-17 at 1.49.34 PM.jpeg',
        'WhatsApp Image 2026-06-17 at 1.49.35 PM.jpeg'
    ];
    
    const heroSlideshow = document.getElementById('hero-slideshow');
    let currentSlideIndex = 0;

    function changeHeroBackground() {
        if (heroSlideshow && heroSlides.length > 0) {
            const imgPath = heroSlides[currentSlideIndex];
            heroSlideshow.style.backgroundImage = `linear-gradient(rgba(26, 26, 26, 0.55), rgba(26, 26, 26, 0.55)), url('${imgPath}')`;
            currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
        }
    }
    
    setInterval(changeHeroBackground, 5000);
    changeHeroBackground();


    // ----------------------------------------------------
    // 3. SCROLL REVEAL OBSERVER (Advanced UI Micro-Animations)
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ----------------------------------------------------
    // 4. SOCIAL PROOF DYNAMIC PORTFOLIO GALLERY (Staggered Grid)
    // ----------------------------------------------------
    const galleryImages = [
        { name: "WhatsApp Image 2026-06-17 at 1.44.39 PM (1).jpeg", category: "styling", title: "Soft Layered Haircut & Styling" },
        { name: "WhatsApp Image 2026-06-17 at 1.44.39 PM.jpeg", category: "styling", title: "Bouncy Curls Style" },
        { name: "WhatsApp Image 2026-06-17 at 1.44.40 PM.jpeg", category: "styling", title: "Hair Spa Nourishing Treatment" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.19 PM (1).jpeg", category: "mehendi", title: "Bridal Mehendi Palm Patterns" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.19 PM.jpeg", category: "mehendi", title: "Classic Floral Henna Work" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.20 PM (1).jpeg", category: "mehendi", title: "Detailed Finger Patterns" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.20 PM (2).jpeg", category: "mehendi", title: "Intricate Back-Hand Mandala" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.20 PM.jpeg", category: "mehendi", title: "Full Bridal Arm Mehendi" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.21 PM (1).jpeg", category: "mehendi", title: "Symmetrical Back-Hand Design" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.21 PM (2).jpeg", category: "mehendi", title: "Elegant Arabic Bel Vine" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.21 PM.jpeg", category: "mehendi", title: "Minimalist Henna Art" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.22 PM (1).jpeg", category: "mehendi", title: "Traditional Rajasthani Bridal Henna" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.22 PM (2).jpeg", category: "mehendi", title: "Grand Wedding Celebrations Mehendi" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.22 PM.jpeg", category: "mehendi", title: "Delicate Net/Jali Work Design" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.24 PM.jpeg", category: "styling", title: "Gorgeous Blowout Transformation" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.25 PM.jpeg", category: "styling", title: "Ultra Smooth Keratin Treatment" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.26 PM (1).jpeg", category: "mehendi", title: "Detailed Lotus Motif Bridal Art" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.26 PM.jpeg", category: "mehendi", title: "Bridal Foot Mehendi Detailing" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.27 PM.jpeg", category: "mehendi", title: "Full Arm Royal Bridal Style" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.28 PM (1).jpeg", category: "mehendi", title: "Beautiful Groom & Bride Portrait Henna" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.28 PM.jpeg", category: "mehendi", title: "Bridal Forearm Symmetrical Art" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.29 PM (1).jpeg", category: "mehendi", title: "Chic Modern Geometric Henna" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.29 PM.jpeg", category: "mehendi", title: "Traditional Hand Pattern Stain" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.30 PM.jpeg", category: "mehendi", title: "Organic Henna Stain Stain Preview" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.31 PM.jpeg", category: "styling", title: "Warm Global Highlights & Coloring" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.33 PM (1).jpeg", category: "mehendi", title: "Elegant Arabic Floral Vines" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.33 PM.jpeg", category: "mehendi", title: "Intricate Peacock Bridal Style" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.34 PM.jpeg", category: "styling", title: "Silky Blowout & Styling" },
        { name: "WhatsApp Image 2026-06-17 at 1.49.35 PM.jpeg", category: "styling", title: "Elegant Party Hair Updo" }
    ];

    const galleryGrid = document.getElementById('gallery-grid');
    const galleryFilters = document.getElementById('gallery-filters');
    const loadMoreBtn = document.getElementById('load-more-btn');

    let activeFilter = 'all';
    let visibleImagesCount = 8;
    let filteredImages = [...galleryImages];

    function initGallery() {
        renderGallery();
        
        galleryFilters.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                galleryFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');

                activeFilter = e.target.dataset.filter;
                visibleImagesCount = 8;
                
                if (activeFilter === 'all') {
                    filteredImages = [...galleryImages];
                } else {
                    filteredImages = galleryImages.filter(img => img.category === activeFilter);
                }

                renderGallery();
            }
        });

        loadMoreBtn.addEventListener('click', () => {
            visibleImagesCount += 8;
            renderGallery();
        });
    }

    function renderGallery() {
        galleryGrid.innerHTML = '';
        
        const imagesToDisplay = filteredImages.slice(0, visibleImagesCount);

        imagesToDisplay.forEach((imgData, index) => {
            const item = document.createElement('div');
            
            // Assign size styles dynamically for staggered editorial look (masonry)
            let sizeClass = '';
            if (activeFilter === 'all') {
                if (index === 1 || index === 6) {
                    sizeClass = 'tall';
                } else if (index === 3 || index === 8) {
                    sizeClass = 'wide';
                }
            } else {
                if (index === 1 || index === 5) {
                    sizeClass = 'tall';
                } else if (index === 3) {
                    sizeClass = 'wide';
                }
            }

            item.className = `gallery-item ${sizeClass}`;
            item.dataset.index = index;
            item.innerHTML = `
                <img src="${imgData.name}" alt="${imgData.title}" loading="lazy">
                <div class="gallery-item-overlay">
                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                    <span>Zoom Photo</span>
                </div>
            `;
            
            item.addEventListener('click', () => {
                openLightbox(index);
            });

            galleryGrid.appendChild(item);
        });

        if (visibleImagesCount >= filteredImages.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-block';
        }
    }

    // ----------------------------------------------------
    // 5. GALLERY LIGHTBOX MODAL
    // ----------------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentLightboxIndex = 0;

    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function updateLightboxContent() {
        const imageObj = filteredImages[currentLightboxIndex];
        if (imageObj) {
            lightboxImage.style.opacity = 0;
            setTimeout(() => {
                lightboxImage.src = imageObj.name;
                lightboxImage.alt = imageObj.title;
                lightboxCaption.textContent = imageObj.title;
                lightboxImage.style.opacity = 1;
            }, 150);
        }
    }

    function navigateLightbox(direction) {
        if (direction === 'next') {
            currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
        } else if (direction === 'prev') {
            currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
        }
        updateLightboxContent();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });

    initGallery();


    // ----------------------------------------------------
    // 6. BOOKING FORM & WHATSAPP REDIRECTION
    // ----------------------------------------------------
    const form = document.getElementById('appointment-form');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');
    const serviceInput = document.getElementById('booking-service');
    const dateInput = document.getElementById('booking-date');

    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); 
        if (value.length > 10) value = value.substring(0, 10); 
        
        if (value.length > 5) {
            e.target.value = value.substring(0, 5) + ' ' + value.substring(5);
        } else {
            e.target.value = value;
        }
    });

    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1;
        let dd = today.getDate();

        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;

        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    function validateField(input, validationFn) {
        const value = input.value.replace(/\s/g, '').trim(); 
        const parent = input.closest('.form-group');
        const isValid = validationFn(value);

        if (!isValid) {
            parent.classList.add('has-error');
        } else {
            parent.classList.remove('has-error');
        }
        return isValid;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateField(nameInput, (val) => {
            return val.length >= 2 && /^[a-zA-Z\s]+$/.test(nameInput.value.trim());
        });

        const isPhoneValid = validateField(phoneInput, (val) => {
            return val.length === 10 && /^\d+$/.test(val);
        });

        const isServiceValid = validateField(serviceInput, (val) => {
            return val !== '';
        });

        const isDateValid = validateField(dateInput, (val) => {
            if (val === '') return false;
            
            const selectedDate = new Date(val);
            const today = new Date();
            today.setHours(0,0,0,0);
            
            return selectedDate >= today;
        });

        if (isNameValid && isPhoneValid && isServiceValid && isDateValid) {
            const name = nameInput.value.trim();
            const phone = phoneInput.value.trim(); 
            const service = serviceInput.value;
            const date = dateInput.value;

            const messageText = 
`Hello NS Beauty Care!

I would like to book an appointment.

APPOINTMENT DETAILS:
- Service: ${service}
- Preferred Date: ${date}

MY DETAILS:
- Name: ${name}
- Phone: ${phone}

Please let me know if you have a slot open. Thanks!`;

            // Percent-encode asterisks (* to %2A) to prevent URL parsing corruption on mobile clients
            const encodedMessage = encodeURIComponent(messageText)
                .replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16));
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

            // Disable submit button to prevent double-clicking
            const submitBtn = document.getElementById('submit-booking-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Redirecting...';
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Confirm on WhatsApp';
                }, 3000); // Re-enable after 3 seconds
            }

            // Open WhatsApp in a new tab for stability
            window.open(whatsappUrl, '_blank');
        }
    });

    nameInput.addEventListener('input', () => {
        nameInput.closest('.form-group').classList.remove('has-error');
    });
    phoneInput.addEventListener('input', () => {
        phoneInput.closest('.form-group').classList.remove('has-error');
    });
    serviceInput.addEventListener('change', () => {
        serviceInput.closest('.form-group').classList.remove('has-error');
    });
    dateInput.addEventListener('change', () => {
        dateInput.closest('.form-group').classList.remove('has-error');
    });
});
