/**
 * ============================================
 * PORTFOLIO WEBSITE - MAIN JAVASCRIPT
 * Jagadishwor Dulal | Senior Web Developer
 * ============================================
 */

document.addEventListener('DOMContentLoaded', function () {

    // ========== CUSTOM CURSOR ==========
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 80);
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorFollower.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            cursorFollower.style.opacity = '1';
        });
    }

    // ========== NAVIGATION ==========
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    const sections = document.querySelectorAll('section[id]');
    document.body.classList.add('spa-mode');

    function showSection(sectionId, updateHash = true) {
        const targetId = document.getElementById(sectionId) ? sectionId : 'home';

        sections.forEach(section => {
            section.classList.remove('active-section');
        });

        const activeEl = document.getElementById(targetId);
        if (activeEl) {
            activeEl.classList.add('active-section');
        }
        // Show Certifications alongside Experience
        if (targetId === 'experience') {
            document.getElementById('certifications')?.classList.add('active-section');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${targetId}`) {
                link.classList.add('active');
            }
        });

        if (targetId === 'skills') {
            document.querySelectorAll('.skill-fill').forEach(fill => {
                fill.style.width = fill.getAttribute('data-width');
            });
        }

        document.querySelectorAll('section.active-section .animate-on-scroll').forEach(el => {
            el.classList.add('animated');
        });

        if (updateHash) {
            history.replaceState(null, '', `#${targetId}`);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ========== TYPEWRITER EFFECT ==========
    const typewriterElement = document.getElementById('typewriter');

    if (typewriterElement) {
        const roles = [
            'AI & Full-Stack Architect',
            'Python & Database Engineer',
            'Next.js & Electron Developer',
            'UX/UI & Product Designer',
            'Enterprise Systems & QA Expert'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isWaiting = false;

        function typeWriter() {
            const currentRole = roles[roleIndex];

            if (!isDeleting && !isWaiting) {
                typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentRole.length) {
                    isWaiting = true;
                    setTimeout(() => {
                        isWaiting = false;
                        isDeleting = true;
                        typeWriter();
                    }, 2000);
                    return;
                }
            } else if (isDeleting) {
                typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            const speed = isDeleting ? 50 : 100;
            setTimeout(typeWriter, speed);
        }

        setTimeout(typeWriter, 1000);
    }

    // ========== SKILL BARS ANIMATION ==========
    const skillFills = document.querySelectorAll('.skill-fill');
    let skillsAnimated = false;

    function animateSkillBars() {
        if (skillsAnimated) return;

        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        const sectionTop = skillsSection.offsetTop;
        const sectionHeight = skillsSection.offsetHeight;
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;

        if (scrollY + windowHeight > sectionTop + sectionHeight * 0.3 && scrollY < sectionTop + sectionHeight) {
            skillFills.forEach(fill => {
                const targetWidth = fill.getAttribute('data-width');
                fill.style.width = targetWidth;
            });
            skillsAnimated = true;
        }
    }

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars();

    // ========== PROJECT FILTERING ==========
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    // ========== PROJECT DETAIL MODAL ==========
    const projectModal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    const modalCloseSecondary = document.getElementById('modalCloseSecondary');
    const modalMainImage = document.getElementById('modalMainImage');
    const modalThumbs = document.getElementById('modalThumbs');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalTags = document.getElementById('modalTags');
    const modalInquireBtn = document.getElementById('modalInquireBtn');

    function openProjectModal(card) {
        if (!projectModal) return;

        const title = card.querySelector('.project-title')?.textContent?.trim() || '';
        const category = card.querySelector('.project-category')?.textContent?.trim() || '';
        const desc = card.querySelector('.project-desc')?.textContent?.trim() || '';
        const tags = Array.from(card.querySelectorAll('.project-tags span')).map(s => s.textContent.trim());
        const galleryAttr = card.getAttribute('data-gallery') || '';
        const fallbackImg = card.querySelector('.project-image img')?.getAttribute('src') || '';
        const images = galleryAttr
            ? galleryAttr.split(',').map(s => s.trim()).filter(Boolean)
            : (fallbackImg ? [fallbackImg] : []);

        modalCategory.textContent = category;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        modalTags.innerHTML = '';
        tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        modalThumbs.innerHTML = '';
        if (images.length > 0) {
            modalMainImage.src = images[0];
            modalMainImage.alt = title;
            if (images.length > 1) {
                images.forEach((src, idx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'modal-thumb-btn' + (idx === 0 ? ' active' : '');
                    btn.setAttribute('aria-label', `View screenshot ${idx + 1} of ${title}`);
                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = `${title} screenshot ${idx + 1}`;
                    btn.appendChild(img);
                    btn.addEventListener('click', () => {
                        modalMainImage.src = src;
                        modalThumbs.querySelectorAll('.modal-thumb-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                    });
                    modalThumbs.appendChild(btn);
                });
            }
        }

        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove('open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (projectModal) {
        projectCards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.overlay-link')) return;
                openProjectModal(card);
            });
        });

        modalClose?.addEventListener('click', closeProjectModal);
        modalCloseSecondary?.addEventListener('click', closeProjectModal);

        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && projectModal.classList.contains('open')) {
                closeProjectModal();
            }
        });

        modalInquireBtn?.addEventListener('click', () => {
            const subjectInput = document.getElementById('subject');
            if (subjectInput && modalTitle.textContent) {
                subjectInput.value = `Inquiry: ${modalTitle.textContent}`;
            }
            closeProjectModal();
        });
    }

    // ========== CONTACT FORM (WITH ANTI-SPAM & HUMAN VERIFICATION) ==========
    const contactForm = document.getElementById('contactForm');
    const captchaQuestionEl = document.getElementById('captchaQuestion');
    const captchaRefreshBtn = document.getElementById('captchaRefresh');
    const captchaAnswerInput = document.getElementById('captchaAnswer');
    const formFeedbackEl = document.getElementById('formFeedback');
    let expectedCaptcha = 0;
    const formLoadedAt = Date.now();

    function generateCaptcha() {
        if (!captchaQuestionEl) return;
        const a = Math.floor(Math.random() * 9) + 2; // 2..10
        const b = Math.floor(Math.random() * 9) + 1; // 1..9
        const useAdd = Math.random() > 0.35;
        if (useAdd) {
            expectedCaptcha = a + b;
            captchaQuestionEl.textContent = `${a} + ${b} = ?`;
        } else {
            const max = Math.max(a, b);
            const min = Math.min(a, b);
            expectedCaptcha = max - min;
            captchaQuestionEl.textContent = `${max} - ${min} = ?`;
        }
        if (captchaAnswerInput) captchaAnswerInput.value = '';
    }

    if (contactForm) {
        generateCaptcha();
        captchaRefreshBtn?.addEventListener('click', () => {
            generateCaptcha();
            if (formFeedbackEl) formFeedbackEl.textContent = '';
        });

        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            if (formFeedbackEl) formFeedbackEl.textContent = '';

            // 1. Honeypot check
            const honey = document.getElementById('_honey')?.value.trim() || '';
            if (honey !== '') {
                return;
            }

            // 2. Minimum human fill-time check (3 seconds)
            if (Date.now() - formLoadedAt < 3000) {
                if (formFeedbackEl) formFeedbackEl.textContent = 'Please take a moment to complete the form before submitting.';
                return;
            }

            // 3. Rate-limit check (60s cooldown between submissions)
            const lastSent = Number(localStorage.getItem('jdulal_contact_last_sent') || 0);
            const elapsedSec = Math.floor((Date.now() - lastSent) / 1000);
            if (lastSent && elapsedSec < 60) {
                if (formFeedbackEl) formFeedbackEl.textContent = `Please wait ${60 - elapsedSec}s before sending another message.`;
                return;
            }

            // 4. Math CAPTCHA verification
            const userCaptcha = parseInt(captchaAnswerInput?.value.trim() || '', 10);
            if (Number.isNaN(userCaptcha) || userCaptcha !== expectedCaptcha) {
                if (formFeedbackEl) formFeedbackEl.textContent = 'Incorrect verification answer. Please try again.';
                generateCaptcha();
                captchaAnswerInput?.focus();
                return;
            }

            const submitBtn = contactForm.querySelector('.btn-submit');
            submitBtn.classList.add('loading');

            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const subject = document.getElementById('subject')?.value.trim() || 'Portfolio Inquiry';
            const message = document.getElementById('message')?.value.trim() || '';

            try {
                const res = await fetch('https://formsubmit.co/ajax/dulaljagadish@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        _honey: honey,
                        _replyto: email,
                        _subject: `Portfolio Contact: ${subject}`,
                        subject,
                        message
                    })
                });

                if (!res.ok) throw new Error('FormSubmit failed');

                localStorage.setItem('jdulal_contact_last_sent', String(Date.now()));
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                contactForm.reset();
                generateCaptcha();

                setTimeout(() => {
                    submitBtn.classList.remove('success');
                }, 4000);
            } catch (err) {
                submitBtn.classList.remove('loading');
                const mailtoBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
                window.location.href = `mailto:dulaljagadish@gmail.com?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;
            }
        });
    }

    // ========== BACK TO TOP BUTTON ==========
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // ========== SCROLL ANIMATIONS ==========
    const animatedElements = document.querySelectorAll(
        '.skill-card, .project-card, .contact-card, .timeline-item, .cert-card'
    );

    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
    });

    function checkScrollAnimations() {
        animatedElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight * 0.9) {
                el.classList.add('animated');
            }
        });
    }

    window.addEventListener('scroll', checkScrollAnimations);
    checkScrollAnimations();

    // ========== SINGLE-PAGE MENU NAVIGATION ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const targetId = href.slice(1);
            if (document.getElementById(targetId)) {
                e.preventDefault();
                showSection(targetId);
            }
        });
    });

    window.addEventListener('hashchange', () => {
        const hashId = window.location.hash.replace('#', '') || 'home';
        showSection(hashId, false);
    });

    const initialSection = window.location.hash.replace('#', '') || 'home';
    showSection(initialSection, false);

    // ========== ADD KEYFRAME ANIMATION ==========
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    console.log('🚀 Portfolio initialized - Jagadishwor Dulal | Senior Web Developer');
    console.log('💼 19+ years at Nepalese Army | Microsoft Certified Professional');
    console.log('📍 Kathmandu, Nepal');
});