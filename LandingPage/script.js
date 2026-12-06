/* ========================================
   PIZZARIA DELIVERY - LANDING PAGE SCRIPTS
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // UTILITY FUNCTIONS
    // ========================================

    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    };

    const throttle = (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // ========================================
    // MOBILE NAVIGATION
    // ========================================

    function initMobileNav() {
        const navToggle = $('#nav-toggle');
        const navMenu = $('#nav-menu');
        const navLinks = $$('.nav__link');

        if (!navToggle || !navMenu) return;

        const toggleMenu = () => {
            const isOpen = navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', isOpen);
            navMenu.setAttribute('aria-hidden', !isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        };

        navToggle.addEventListener('click', toggleMenu);

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !navToggle.contains(e.target)) {
                toggleMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    }

    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================

    function initHeaderScroll() {
        const header = $('#header');
        if (!header) return;

        const handleScroll = throttle(() => {
            const isDark = document.documentElement.classList.contains('dark-mode');
            if (window.scrollY > 20) {
                header.style.boxShadow = 'var(--shadow-md)';
                header.style.background = isDark
                    ? 'rgba(15, 15, 15, 0.95)'
                    : 'rgba(255, 255, 255, 0.95)';
            } else {
                header.style.boxShadow = 'none';
                header.style.background = isDark
                    ? 'rgba(15, 15, 15, 0.9)'
                    : 'rgba(255, 255, 255, 0.9)';
            }
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================

    function initSmoothScroll() {
        $$('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = $(targetId);
                if (target) {
                    e.preventDefault();
                    const headerHeight = $('#header')?.offsetHeight || 72;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update URL without scrolling
                    history.pushState(null, '', targetId);
                }
            });
        });
    }

    // ========================================
    // THEME TOGGLE (DARK/LIGHT MODE)
    // ========================================

    function initThemeToggle() {
        const themeToggle = $('#theme-toggle');
        if (!themeToggle) return;

        // Check localStorage for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldUseDark = savedTheme ? savedTheme === 'dark' : prefersDark;

        // Apply initial theme
        if (shouldUseDark) {
            document.documentElement.classList.add('dark-mode');
        }

        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');

            // Update header scroll effect immediately
            const header = $('#header');
            if (header && window.scrollY > 20) {
                header.style.background = isDark
                    ? 'rgba(15, 15, 15, 0.95)'
                    : 'rgba(255, 255, 255, 0.95)';
            } else if (header) {
                header.style.background = isDark
                    ? 'rgba(15, 15, 15, 0.9)'
                    : 'rgba(255, 255, 255, 0.9)';
            }
        });

        // Listen for system theme changes (only if user hasn't set a preference)
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                if (e.matches) {
                    document.documentElement.classList.add('dark-mode');
                } else {
                    document.documentElement.classList.remove('dark-mode');
                }
            }
        });
    }

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================

    function initScrollAnimations() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with animation classes
        $$('[data-animate]').forEach(el => observer.observe(el));

        // Auto-add data-animate to common elements
        $$('.feature-card, .platform-card, .download-card, .tech__category, .stat').forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            el.dataset.animate = 'true';
            observer.observe(el);
        });

        // Add animate-in class styles dynamically
        const style = document.createElement('style');
        style.textContent = `
            [data-animate].animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // ========================================
    // DOWNLOAD BUTTONS (PLACEHOLDER)
    // ========================================

    function initDownloadButtons() {
        const downloadButtons = $$('.download-btn');

        downloadButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const platform = btn.dataset.platform;
                const action = btn.dataset.action;

                if (btn.disabled && !action) {
                    e.preventDefault();
                    showToast(`${platform === 'mobile' ? 'App Mobile' : 'Sistema Desktop'} ainda não disponível para download.`, 'info');
                    return;
                }

                if (action === 'qr') {
                    e.preventDefault();
                    showQRCodeModal(platform);
                } else if (action === 'github') {
                    e.preventDefault();
                    window.open('https://github.com/Augusto2025/Pizzaria', '_blank', 'noopener,noreferrer');
                }
            });
        });
    }

    function showToast(message, type = 'info') {
        // Remove existing toasts
        $$('.toast').forEach(t => t.remove());

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');
        toast.innerHTML = `
            <span class="toast__message">${message}</span>
            <button class="toast__close" aria-label="Fechar">&times;</button>
        `;

        // Add styles if not present
        if (!$('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    position: fixed;
                    bottom: 24px;
                    right: 24px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 16px 20px;
                    background: var(--color-surface-elevated);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-xl);
                    z-index: 2000;
                    animation: toastIn 0.3s ease;
                    max-width: 400px;
                }
                .toast--info { border-left: 4px solid var(--color-info); }
                .toast--success { border-left: 4px solid var(--color-success); }
                .toast--error { border-left: 4px solid var(--color-error); }
                .toast__message { flex: 1; font-size: var(--font-size-sm); }
                .toast__close {
                    background: none;
                    border: none;
                    font-size: 20px;
                    color: var(--color-text-muted);
                    cursor: pointer;
                    padding: 0;
                    line-height: 1;
                }
                .toast__close:hover { color: var(--color-text-primary); }
                @keyframes toastIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(toast);

        // Auto dismiss
        const dismissTimeout = setTimeout(() => dismissToast(toast), 5000);

        // Manual dismiss
        toast.querySelector('.toast__close').addEventListener('click', () => {
            clearTimeout(dismissTimeout);
            dismissToast(toast);
        });
    }

    function dismissToast(toast) {
        toast.style.animation = 'toastIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }

    function showQRCodeModal(platform) {
        // Remove existing modal
        $$('.qr-modal').forEach(m => m.remove());

        const modal = document.createElement('div');
        modal.className = 'qr-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'qr-modal-title');
        modal.innerHTML = `
            <div class="qr-modal__overlay"></div>
            <div class="qr-modal__content">
                <header class="qr-modal__header">
                    <h3 id="qr-modal-title" class="qr-modal__title">
                        Escanear para baixar ${platform === 'mobile' ? 'App Mobile' : 'Sistema Desktop'}
                    </h3>
                    <button class="qr-modal__close" aria-label="Fechar">&times;</button>
                </header>
                <div class="qr-modal__body">
                    <div class="qr-modal__placeholder">
                        <div class="qr-modal__qr-code" aria-label="QR Code placeholder">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="7" y="7" width="3" height="3"/><rect x="14" y="7" width="3" height="3"/><rect x="7" y="14" width="3" height="3"/></svg>
                        </div>
                        <p class="qr-modal__text">QR Code será gerado quando o build estiver disponível</p>
                    </div>
                    <p class="qr-modal__note">
                        ${platform === 'mobile'
                            ? 'Disponível na Play Store e App Store após aprovação.'
                            : 'Disponível no GitHub Releases após build assinado.'
                        }
                    </p>
                </div>
            </div>
        `;

        // Add styles if not present
        if (!$('#qr-modal-styles')) {
            const style = document.createElement('style');
            style.id = 'qr-modal-styles';
            style.textContent = `
                .qr-modal {
                    position: fixed;
                    inset: 0;
                    z-index: 3000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 24px;
                }
                .qr-modal__overlay {
                    position: absolute;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.6);
                    backdrop-filter: blur(4px);
                    animation: fadeIn 0.2s ease;
                }
                .qr-modal__content {
                    position: relative;
                    background: var(--color-surface-elevated);
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-xl);
                    padding: 24px;
                    max-width: 360px;
                    width: 100%;
                    box-shadow: var(--shadow-xl);
                    animation: slideUp 0.3s ease;
                }
                .qr-modal__header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 20px;
                }
                .qr-modal__title {
                    font-size: var(--font-size-lg);
                    font-weight: 600;
                }
                .qr-modal__close {
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: var(--radius-full);
                    background: var(--color-surface);
                    font-size: 24px;
                    color: var(--color-text-secondary);
                    transition: all var(--transition-fast);
                }
                .qr-modal__close:hover {
                    background: var(--color-border-light);
                    color: var(--color-text-primary);
                }
                .qr-modal__placeholder {
                    text-align: center;
                }
                .qr-modal__qr-code {
                    width: 200px;
                    height: 200px;
                    margin: 0 auto 16px;
                    background: repeating-conic-gradient(
                        var(--color-border) 0% 25%,
                        var(--color-surface-elevated) 25% 50%
                    );
                    border-radius: var(--radius-md);
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .qr-modal__qr-code svg {
                    width: 64px;
                    height: 64px;
                    color: var(--color-text-muted);
                }
                .qr-modal__text {
                    font-size: var(--font-size-sm);
                    color: var(--color-text-secondary);
                    margin-bottom: 16px;
                }
                .qr-modal__note {
                    font-size: var(--font-size-xs);
                    color: var(--color-text-muted);
                    text-align: center;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Focus trap
        const closeBtn = modal.querySelector('.qr-modal__close');
        const overlay = modal.querySelector('.qr-modal__overlay');
        const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        firstFocusable?.focus();

        const handleKeydown = (e) => {
            if (e.key === 'Escape') closeModal();
            if (e.key === 'Tab') {
                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        };

        const closeModal = () => {
            modal.style.animation = 'fadeIn 0.2s ease reverse';
            modal.querySelector('.qr-modal__content').style.animation = 'slideUp 0.2s ease reverse';
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
                document.removeEventListener('keydown', handleKeydown);
            }, 200);
        };

        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        document.addEventListener('keydown', handleKeydown);
    }

    // ========================================
    // NOTIFY BUTTON
    // ========================================

    function initNotifyButton() {
        const notifyBtn = $('#notify-btn');
        if (!notifyBtn) return;

        notifyBtn.addEventListener('click', () => {
            const email = prompt('Digite seu email para ser notificado:');
            if (email && email.includes('@')) {
                // In a real app, this would send to a backend
                console.log('Notify request for:', email);
                showToast('Obrigado! Você será notificado quando os downloads estiverem disponíveis.', 'success');
            } else if (email) {
                showToast('Por favor, insira um email válido.', 'error');
            }
        });
    }

    // ========================================
    // PARALLAX EFFECT ON HERO (Subtle for illustration cards)
    // ========================================

    function initParallax() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const heroVisual = $('.hero__visual');
        const cards = $$('.illustration__card');
        if (!heroVisual || cards.length === 0) return;

        const handleScroll = throttle(() => {
            const scrolled = window.scrollY;
            const rate = scrolled * -0.05;

            cards.forEach((card, index) => {
                const direction = index % 2 === 0 ? 1 : -1;
                card.style.transform = `translateY(${rate * direction}px)`;
            });
        }, 16);

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    // ========================================
    // LAZY LOAD IMAGES (if any added later)
    // ========================================

    function initLazyLoad() {
        if (!('IntersectionObserver' in window)) return;

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        $$('img[data-src]').forEach(img => imageObserver.observe(img));
    }

    // ========================================
    // PERFORMANCE: PASSIVE EVENT LISTENERS
    // ========================================

    // Already using { passive: true } where appropriate

    // ========================================
    // INITIALIZATION
    // ========================================

    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all modules
        initMobileNav();
        initHeaderScroll();
        initThemeToggle();
        initSmoothScroll();
        initScrollAnimations();
        initDownloadButtons();
        initNotifyButton();
        initParallax();
        initLazyLoad();

        // Log initialization
        console.log('Pizzaria Delivery Landing Page initialized');
        console.log('Mobile & Desktop download buttons are placeholders');
    }

    // Start initialization
    init();

    // ========================================
    // EXPOSE FOR DEBUGGING (development only)
    // ========================================

    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.PizzariaLanding = {
            showToast,
            showQRCodeModal,
            // Helper to test animations
            reanimate: () => {
                $$('[data-animate]').forEach(el => {
                    el.classList.remove('animate-in');
                    // Force reflow
                    el.offsetHeight;
                    el.classList.add('animate-in');
                });
            }
        };
    }

})();