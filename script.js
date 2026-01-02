// script.js - Complete JavaScript for KEC Hostel Portal
document.addEventListener('DOMContentLoaded', function () {
    // Initialize the portal
    initPortal();
});

function initPortal() {
    // Hide welcome animation and show main content after 2.5 seconds
    setTimeout(() => {
        const welcomeScreen = document.getElementById('welcomeScreen');
        const mainContent = document.getElementById('mainContent');

        if (welcomeScreen) {
            welcomeScreen.style.animation = 'fadeOut 0.5s ease forwards';

            setTimeout(() => {
                welcomeScreen.style.display = 'none';
                if (mainContent) {
                    mainContent.style.display = 'block';
                    document.body.style.overflow = 'auto';

                    // Initialize all other functionalities
                    initMobileMenu();
                    initImageAnimation();
                    initDayTabs();
                    updateCurrentDate();
                    simulateRoomUpdates();
                    initSmoothScrolling();
                    initActiveNav();
                    initFeatureCards();
                    initEmojiAnimations();
                }
            }, 500);
        } else {
            // If no welcome screen, show content immediately
            if (mainContent) {
                mainContent.style.display = 'block';
                document.body.style.overflow = 'auto';
                initMobileMenu();
                initImageAnimation();
                initDayTabs();
                updateCurrentDate();
                simulateRoomUpdates();
                initSmoothScrolling();
                initActiveNav();
                initFeatureCards();
                initEmojiAnimations();
            }
        }
    }, 2500);

    // Mobile menu functionality
    function initMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelectorAll('.nav-link');

        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                navbar.classList.toggle('active');
                this.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                navbar.classList.remove('active');
                if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function (event) {
            if (!navbar.contains(event.target) && !mobileMenuBtn?.contains(event.target)) {
                navbar.classList.remove('active');
                if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
            }
        });
    }

    // Image click animation
    function initImageAnimation() {
        const imageContainer = document.getElementById('imageContainer');
        const mainImage = document.querySelector('.main-image');

        if (imageContainer && mainImage) {
            let currentEffect = 0;
            const effects = [
                { transform: 'scale(1.1) rotate(3deg)', filter: 'brightness(1.2)' },
                { transform: 'scale(1.05) rotate(-3deg)', filter: 'sepia(0.6)' },
                { transform: 'scale(1.15)', filter: 'hue-rotate(180deg)' },
                { transform: 'scale(0.95) rotate(0deg)', filter: 'saturate(2) contrast(1.2)' },
                { transform: 'scale(1.1) rotate(5deg)', filter: 'blur(2px) brightness(1.1)' }
            ];

            imageContainer.addEventListener('click', function () {
                // Reset image
                mainImage.style.transition = 'all 0.5s ease';
                mainImage.style.transform = 'scale(1) rotate(0)';
                mainImage.style.filter = 'none';

                // Apply new effect after a brief delay
                setTimeout(() => {
                    const effect = effects[currentEffect];
                    mainImage.style.transform = effect.transform;
                    mainImage.style.filter = effect.filter;

                    // Add bounce animation
                    imageContainer.style.animation = 'none';
                    setTimeout(() => {
                        imageContainer.style.animation = 'bounce 0.5s ease';
                    }, 10);

                    // Cycle to next effect
                    currentEffect = (currentEffect + 1) % effects.length;

                    // Reset after 3 seconds
                    setTimeout(() => {
                        mainImage.style.transform = 'scale(1) rotate(0)';
                        mainImage.style.filter = 'none';
                    }, 3000);
                }, 50);
            });

            // Add bounce animation keyframes
            const style = document.createElement('style');
            style.textContent = `
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Day tabs functionality (for food menu page)
    function initDayTabs() {
        const dayTabs = document.querySelectorAll('.day-tab');
        const dailyMenus = document.querySelectorAll('.daily-menu');

        if (dayTabs.length > 0) {
            dayTabs.forEach(tab => {
                tab.addEventListener('click', function () {
                    // Remove active class from all tabs
                    dayTabs.forEach(t => t.classList.remove('active'));

                    // Add active class to clicked tab
                    this.classList.add('active');

                    // Hide all menus
                    dailyMenus.forEach(menu => {
                        menu.classList.remove('active');
                        menu.style.display = 'none';
                    });

                    // Show selected menu with animation
                    const day = this.getAttribute('data-day');
                    const selectedMenu = document.getElementById(day);
                    if (selectedMenu) {
                        selectedMenu.style.display = 'block';
                        setTimeout(() => {
                            selectedMenu.classList.add('active');
                        }, 10);
                    }
                });
            });
        }
    }

    // Update current date
    function updateCurrentDate() {
        const dateElement = document.getElementById('currentDate');
        const dateElementAlt = document.querySelector('.date');

        if (dateElement || dateElementAlt) {
            const now = new Date();
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

            const dayName = days[now.getDay()];
            const date = now.getDate();
            const month = months[now.getMonth()];
            const year = now.getFullYear();

            const dateString = `${dayName}, ${date} ${month} ${year}`;

            if (dateElement) {
                dateElement.textContent = dateString;
            }

            if (dateElementAlt) {
                dateElementAlt.textContent = `(${dayName}, ${date} ${month} ${year})`;
            }

            // Automatically select current day tab on food menu page
            if (document.querySelector('.day-tabs')) {
                const currentDay = dayName.toLowerCase();
                const dayTab = document.querySelector(`.day-tab[data-day="${currentDay}"]`);
                if (dayTab && !dayTab.classList.contains('active')) {
                    dayTab.click();
                }
            }
        }
    }

    // Simulate room status updates
    function simulateRoomUpdates() {
        const allottedElement = document.querySelector('.allotted');
        const emptyElement = document.querySelector('.empty');

        if (allottedElement && emptyElement) {
            let allotted = 120;
            let empty = 30;

            setInterval(() => {
                // Random changes (simulating check-ins/check-outs)
                if (Math.random() > 0.7 && empty > 0) {
                    // New allocation
                    allotted++;
                    empty--;

                    // Animate the change
                    allottedElement.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        allottedElement.style.transform = 'scale(1)';
                    }, 300);
                } else if (Math.random() > 0.8 && allotted > 100) {
                    // Room vacated
                    allotted--;
                    empty++;

                    // Animate the change
                    emptyElement.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        emptyElement.style.transform = 'scale(1)';
                    }, 300);
                }

                allottedElement.textContent = allotted;
                emptyElement.textContent = empty;
            }, 8000); // Update every 8 seconds
        }
    }

    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                // Skip if it's just "#" or external link
                if (href === '#' || href === '#!' || href.startsWith('http')) return;

                e.preventDefault();

                const targetId = href;
                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    // Calculate offset for header height
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    const navbar = document.querySelector('.navbar');
                    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                    if (navbar && navbar.classList.contains('active')) {
                        navbar.classList.remove('active');
                        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
                    }
                }
            });
        });
    }

    // Active navigation link highlighting
    function initActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        if (sections.length > 0 && navLinks.length > 0) {
            window.addEventListener('scroll', function () {
                let current = '';
                const scrollPosition = window.pageYOffset + 100;

                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;

                    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href');
                    if (href === `#${current}` || (current === '' && href === '#home')) {
                        link.classList.add('active');
                    }
                });
            });
        }
    }

    // Feature cards animation
    function initFeatureCards() {
        const featureCards = document.querySelectorAll('.feature-card');

        featureCards.forEach((card, index) => {
            // Add animation delay for floating effect
            card.style.animationDelay = `${index * 0.2}s`;
        });
    }

    // Emoji animations
    function initEmojiAnimations() {
        const emojis = document.querySelectorAll('.item-emoji');

        // Add initial animation
        emojis.forEach((emoji, index) => {
            emoji.style.animationDelay = `${index * 0.1}s`;
        });
    }

    // Add click sound effect for image (optional)
    const imageContainer = document.getElementById('imageContainer');
    if (imageContainer) {
        imageContainer.addEventListener('click', function () {
            // Create a subtle click sound effect using Web Audio API
            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.value = 800;
                oscillator.type = 'sine';

                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
            } catch (e) {
                // Audio not supported, continue silently
            }
        });
    }

    // Initialize dropdown hover effects
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function () {
            const menu = this.querySelector('.dropdown-menu');
            if (menu) {
                menu.style.display = 'block';
            }
        });

        dropdown.addEventListener('mouseleave', function () {
            const menu = this.querySelector('.dropdown-menu');
            if (menu) {
                setTimeout(() => {
                    if (!this.matches(':hover')) {
                        menu.style.display = 'none';
                    }
                }, 200);
            }
        });
    });

    // Add scroll progress indicator
    window.addEventListener('scroll', function () {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        // Create or update progress bar
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            progressBar.style.position = 'fixed';
            progressBar.style.top = '0';
            progressBar.style.left = '0';
            progressBar.style.height = '3px';
            progressBar.style.background = 'var(--royal-blue)';
            progressBar.style.zIndex = '1000';
            progressBar.style.transition = 'width 0.3s';
            document.body.appendChild(progressBar);
        }

        progressBar.style.width = scrolled + '%';
    });

    // Add letter color animation
    const letters = document.querySelectorAll('.letter');
    letters.forEach(letter => {
        setInterval(() => {
            const hue = Math.floor(Math.random() * 360);
            letter.style.setProperty('--color', `hsl(${hue}, 70%, 60%)`);
        }, 3000);
    });
}