// Netflix Clone JavaScript with Full Functionality - Fixed Version

class NetflixApp {
    constructor() {
        this.currentPage = 'login';
        this.isLoggedIn = false;
        this.currentProfile = null;
        this.searchActive = false;
        this.myList = ['stranger_things', 'the_crown', 'red_notice'];
        this.continueWatching = [
            { id: 'ozark', progress: 45, episode: 'S4 E7' },
            { id: 'bridgerton', progress: 23, episode: 'S2 E3' }
        ];

        // Sample content data
        this.contentData = {
            stranger_things: { title: 'Stranger Things', type: 'series', genre: 'Sci-Fi Horror', rating: 'TV-14', year: '2016', seasons: 4 },
            the_crown: { title: 'The Crown', type: 'series', genre: 'Drama', rating: 'TV-MA', year: '2016', seasons: 5 },
            red_notice: { title: 'Red Notice', type: 'movie', genre: 'Action', rating: 'PG-13', year: '2021', duration: '118 min' },
            wednesday: { title: 'Wednesday', type: 'series', genre: 'Comedy Horror', rating: 'TV-14', year: '2022', seasons: 1 },
            monster: { title: 'Monster', type: 'series', genre: 'Crime Drama', rating: 'TV-MA', year: '2022', seasons: 1 },
            dahmer: { title: 'Dahmer', type: 'series', genre: 'Crime Drama', rating: 'TV-MA', year: '2022', seasons: 1 },
            the_watcher: { title: 'The Watcher', type: 'series', genre: 'Drama Thriller', rating: 'TV-MA', year: '2022', seasons: 1 },
            blonde: { title: 'Blonde', type: 'movie', genre: 'Biography Drama', rating: 'NC-17', year: '2022', duration: '166 min' },
            the_witcher: { title: 'The Witcher', type: 'series', genre: 'Fantasy', rating: 'TV-MA', year: '2019', seasons: 3 },
            squid_game: { title: 'Squid Game', type: 'series', genre: 'Thriller', rating: 'TV-MA', year: '2021', seasons: 1 },
            money_heist: { title: 'Money Heist', type: 'series', genre: 'Crime Drama', rating: 'TV-MA', year: '2017', seasons: 5 },
            breaking_bad: { title: 'Breaking Bad', type: 'series', genre: 'Crime Drama', rating: 'TV-MA', year: '2008', seasons: 5 },
            friends: { title: 'Friends', type: 'series', genre: 'Comedy', rating: 'TV-14', year: '1994', seasons: 10 },
            the_office: { title: 'The Office', type: 'series', genre: 'Comedy', rating: 'TV-14', year: '2005', seasons: 9 },
            ozark: { title: 'Ozark', type: 'series', genre: 'Crime Drama', rating: 'TV-MA', year: '2017', seasons: 4 },
            bridgerton: { title: 'Bridgerton', type: 'series', genre: 'Drama Romance', rating: 'TV-MA', year: '2020', seasons: 2 }
        };

        this.init();
    }

    init() {
        console.log('Initializing Netflix App...');
        this.setupEventListeners();
        this.initAnimations();
        this.showPage('login');
        console.log('Netflix App initialized successfully!');
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Login form - Enhanced with multiple event handlers
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            console.log('Login form found, adding event listeners');
            loginForm.addEventListener('submit', (e) => {
                console.log('Login form submitted');
                this.handleLogin(e);
            });
            
            // Also handle button click directly
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.addEventListener('click', (e) => {
                    console.log('Login button clicked');
                    if (e.target.form) {
                        this.handleLogin(e);
                    }
                });
            }
        } else {
            console.log('Login form not found!');
        }

        // Enhanced input focus handling
        const loginInputs = document.querySelectorAll('#loginEmail, #loginPassword');
        loginInputs.forEach(input => {
            input.addEventListener('focus', () => {
                console.log('Input focused:', input.id);
                input.style.backgroundColor = 'rgba(51, 51, 51, 0.8)';
                input.style.borderColor = '#fff';
            });
            
            input.addEventListener('blur', () => {
                input.style.backgroundColor = '#333';
                input.style.borderColor = '#333';
            });
        });

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                console.log('Navigation clicked:', e.target.getAttribute('data-page'));
                this.handleNavigation(e);
            });
        });

        // Search functionality
        const searchToggle = document.querySelector('.search-toggle');
        const searchInput = document.querySelector('.search-input');
        
        if (searchToggle) {
            searchToggle.addEventListener('click', () => {
                console.log('Search toggle clicked');
                this.toggleSearch();
            });
        }
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
            searchInput.addEventListener('blur', () => {
                setTimeout(() => this.closeSearch(), 200);
            });
        }

        // Profile menu
        const signOutBtn = document.getElementById('signOutBtn');
        if (signOutBtn) {
            signOutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Sign out clicked');
                this.handleSignOut();
            });
        }

        // Carousel navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('carousel-btn') || e.target.closest('.carousel-btn')) {
                console.log('Carousel button clicked');
                this.handleCarouselNavigation(e);
            }
        });

        // Content cards
        document.addEventListener('click', (e) => {
            const card = e.target.closest('.content-card');
            if (card) {
                console.log('Content card clicked:', card.getAttribute('data-id'));
                this.openContentModal(card);
            }
        });

        // Modal close
        const modalClose = document.querySelector('.modal-close');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        if (modalClose) {
            modalClose.addEventListener('click', () => this.closeModal());
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', () => this.closeModal());
        }

        // My List buttons
        document.addEventListener('click', (e) => {
            if (e.target.textContent && (e.target.textContent.includes('My List'))) {
                console.log('My List button clicked');
                this.toggleMyList(e.target);
            }
        });

        // Hero buttons
        document.querySelectorAll('.hero-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                console.log('Hero button clicked');
                this.handleHeroButton(e);
            });
        });

        // View toggle buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleViewToggle(e));
        });

        // Genre filters
        const genreFilter = document.getElementById('genreFilter');
        const movieGenreFilter = document.getElementById('movieGenreFilter');
        
        if (genreFilter) {
            genreFilter.addEventListener('change', (e) => this.filterContent('tv', e.target.value));
        }
        
        if (movieGenreFilter) {
            movieGenreFilter.addEventListener('change', (e) => this.filterContent('movie', e.target.value));
        }

        // Header scroll effect
        window.addEventListener('scroll', () => this.handleHeaderScroll());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));

        console.log('Event listeners setup complete');
    }

    // Animation initialization
    initAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe content rows and cards
        document.querySelectorAll('.content-row, .content-card, .list-item').forEach(el => {
            observer.observe(el);
        });
    }

    // Login functionality - Enhanced and Fixed
    handleLogin(e) {
        console.log('handleLogin called');
        e.preventDefault();
        e.stopPropagation();
        
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        
        if (!emailInput || !passwordInput) {
            console.log('Login inputs not found');
            return;
        }
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        console.log('Login attempt with email:', email);
        
        if (!email || !password) {
            this.showNotification('Please enter both email and password', 'error');
            return;
        }

        // Basic email validation
        if (!email.includes('@')) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Show loading animation
        const submitBtn = e.target.tagName === 'FORM' ? 
            e.target.querySelector('button[type="submit"]') : 
            e.target.closest('form').querySelector('button[type="submit"]');
            
        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Signing In...';
            submitBtn.disabled = true;
            
            // Simulate login API call
            setTimeout(() => {
                console.log('Login successful, transitioning to main app');
                this.isLoggedIn = true;
                this.currentProfile = 'Main Profile';
                this.showPage('home');
                
                // Reset button
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                this.showNotification('Welcome back!', 'success');
            }, 1000);
        } else {
            // Fallback if button not found
            setTimeout(() => {
                console.log('Login successful (fallback), transitioning to main app');
                this.isLoggedIn = true;
                this.currentProfile = 'Main Profile';
                this.showPage('home');
                this.showNotification('Welcome back!', 'success');
            }, 1000);
        }
    }

    // Page navigation - Enhanced
    showPage(pageName) {
        console.log('Showing page:', pageName);
        
        // Hide all pages with animation
        document.querySelectorAll('.page').forEach(page => {
            page.classList.add('hidden');
        });

        // Show target page with delay for smooth transition
        setTimeout(() => {
            if (pageName === 'login') {
                const loginPage = document.getElementById('loginPage');
                if (loginPage) {
                    loginPage.classList.remove('hidden');
                    this.currentPage = 'login';
                    console.log('Login page displayed');
                }
            } else {
                const mainApp = document.getElementById('mainApp');
                if (mainApp) {
                    mainApp.classList.remove('hidden');
                    this.showContentPage(pageName);
                    this.currentPage = pageName;
                    console.log('Main app displayed, current page:', pageName);
                }
            }
        }, 300);
    }

    showContentPage(pageName) {
        console.log('Showing content page:', pageName);
        
        // Hide all content pages
        document.querySelectorAll('.content-page').forEach(page => {
            page.classList.remove('active');
        });

        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Show target content page
        const pageMap = {
            'home': 'homePage',
            'tv-shows': 'tvShowsPage',
            'movies': 'moviesPage',
            'new-popular': 'newPopularPage',
            'my-list': 'myListPage',
            'languages': 'languagesPage'
        };
        
        const targetPageId = pageMap[pageName] || 'homePage';
        const targetPage = document.getElementById(targetPageId);
        const targetNavLink = document.querySelector(`[data-page="${pageName}"]`);
        
        if (targetPage) {
            setTimeout(() => {
                targetPage.classList.add('active');
                if (targetNavLink) {
                    targetNavLink.classList.add('active');
                }

                // Populate page content based on type
                if (pageName === 'tv-shows') {
                    this.populateTVShows();
                } else if (pageName === 'movies') {
                    this.populateMovies();
                } else if (pageName === 'my-list') {
                    this.populateMyList();
                }
                
                console.log('Content page displayed:', targetPageId);
            }, 100);
        } else {
            console.log('Target page not found:', targetPageId);
        }
    }

    handleNavigation(e) {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        if (page) {
            console.log('Navigating to page:', page);
            this.showContentPage(page);
        }
    }

    // Search functionality
    toggleSearch() {
        const searchInput = document.querySelector('.search-input');
        this.searchActive = !this.searchActive;
        
        console.log('Search toggled:', this.searchActive);
        
        if (this.searchActive) {
            searchInput.classList.add('active');
            setTimeout(() => searchInput.focus(), 300);
        } else {
            searchInput.classList.remove('active');
            searchInput.value = '';
        }
    }

    closeSearch() {
        if (this.searchActive && !document.querySelector('.search-input:focus')) {
            this.toggleSearch();
        }
    }

    handleSearch(query) {
        if (query.length < 2) return;

        console.log('Searching for:', query);

        // Simple search implementation
        const results = Object.entries(this.contentData).filter(([id, content]) =>
            content.title.toLowerCase().includes(query.toLowerCase()) ||
            content.genre.toLowerCase().includes(query.toLowerCase())
        );

        console.log('Search results:', results);
        this.showNotification(`Found ${results.length} results for "${query}"`, 'info');
    }

    // Carousel functionality - Enhanced
    handleCarouselNavigation(e) {
        e.preventDefault();
        console.log('Handling carousel navigation');
        
        const btn = e.target.closest('.carousel-btn');
        if (!btn) return;
        
        const carousel = btn.closest('.content-carousel');
        const track = carousel.querySelector('.carousel-track');
        const cards = track.querySelectorAll('.content-card');
        
        if (cards.length === 0) return;
        
        const cardWidth = cards[0].offsetWidth + 8; // Include gap
        const isNext = btn.classList.contains('next-btn');
        
        let currentTransform = getComputedStyle(track).transform;
        let currentX = 0;
        
        if (currentTransform !== 'none') {
            const matrix = new DOMMatrix(currentTransform);
            currentX = matrix.e;
        }

        const containerWidth = carousel.querySelector('.carousel-container').offsetWidth;
        const maxScroll = -(track.scrollWidth - containerWidth);
        
        let newX;
        if (isNext) {
            newX = Math.max(currentX - (cardWidth * 3), maxScroll);
        } else {
            newX = Math.min(currentX + (cardWidth * 3), 0);
        }

        track.style.transform = `translateX(${newX}px)`;

        // Add momentum effect
        track.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        setTimeout(() => {
            track.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        }, 500);
        
        console.log('Carousel moved to:', newX);
    }

    // Content modal
    openContentModal(card) {
        const contentId = card.getAttribute('data-id');
        const content = this.contentData[contentId];
        
        console.log('Opening modal for:', contentId);
        
        if (!content) {
            console.log('Content not found:', contentId);
            return;
        }

        const modal = document.getElementById('contentModal');
        const title = modal.querySelector('.modal-title');
        const description = modal.querySelector('.modal-description');
        const meta = modal.querySelector('.modal-meta');
        
        // Populate modal content
        if (title) title.textContent = content.title;
        if (description) description.textContent = this.getContentDescription(contentId);
        
        // Update meta information
        const yearSpan = meta.querySelector('.year');
        const durationSpan = meta.querySelector('.duration');
        const ratingSpan = meta.querySelector('.rating');
        
        if (yearSpan) yearSpan.textContent = content.year;
        if (ratingSpan) ratingSpan.textContent = content.rating;
        if (durationSpan) {
            durationSpan.textContent = content.duration || `${content.seasons} Season${content.seasons > 1 ? 's' : ''}`;
        }

        // Update My List button
        const myListBtn = modal.querySelector('.btn--secondary');
        if (myListBtn) {
            myListBtn.textContent = this.myList.includes(contentId) ? '- My List' : '+ My List';
            myListBtn.setAttribute('data-content-id', contentId);
        }

        // Show modal with animation
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Animate modal appearance
        setTimeout(() => {
            const modalContent = modal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transform = 'scale(1)';
            }
        }, 50);
        
        console.log('Modal opened');
    }

    closeModal() {
        console.log('Closing modal');
        const modal = document.getElementById('contentModal');
        const modalContent = modal.querySelector('.modal-content');
        
        // Animate modal disappearance
        if (modalContent) {
            modalContent.style.transform = 'scale(0.9)';
        }
        
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }, 300);
    }

    // My List functionality
    toggleMyList(button) {
        const contentId = button.getAttribute('data-content-id');
        if (!contentId) return;

        console.log('Toggling my list for:', contentId);

        const isInList = this.myList.includes(contentId);
        
        if (isInList) {
            this.myList = this.myList.filter(id => id !== contentId);
            button.textContent = '+ My List';
            this.showNotification('Removed from My List', 'success');
        } else {
            this.myList.push(contentId);
            button.textContent = '- My List';
            this.showNotification('Added to My List', 'success');
        }

        // Update My List page if currently viewing
        if (this.currentPage === 'my-list') {
            this.populateMyList();
        }
    }

    // Hero button handlers
    handleHeroButton(e) {
        const buttonText = e.target.textContent.trim();
        
        console.log('Hero button clicked:', buttonText);
        
        if (buttonText.includes('Play')) {
            this.showNotification('Playing Stranger Things...', 'success');
        } else if (buttonText.includes('My List')) {
            e.target.setAttribute('data-content-id', 'stranger_things');
            this.toggleMyList(e.target);
        }
    }

    // View toggle functionality
    handleViewToggle(e) {
        const viewType = e.target.getAttribute('data-view');
        const container = e.target.closest('.page').querySelector('.content-grid');
        
        console.log('View toggle:', viewType);
        
        // Update button states
        e.target.parentElement.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Apply view type
        if (viewType === 'list') {
            container.style.gridTemplateColumns = '1fr';
            container.querySelectorAll('.content-card').forEach(card => {
                card.style.display = 'flex';
                card.style.height = '120px';
            });
        } else {
            container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
            container.querySelectorAll('.content-card').forEach(card => {
                card.style.display = 'block';
                card.style.height = 'auto';
            });
        }
    }

    // Content population
    populateTVShows() {
        console.log('Populating TV shows');
        const grid = document.getElementById('tvShowsGrid');
        if (!grid) return;
        
        const tvShows = Object.entries(this.contentData).filter(([id, content]) => content.type === 'series');
        
        grid.innerHTML = tvShows.map(([id, content]) => this.createContentCard(id, content)).join('');
        this.animateGridItems(grid);
    }

    populateMovies() {
        console.log('Populating movies');
        const grid = document.getElementById('moviesGrid');
        if (!grid) return;
        
        const movies = Object.entries(this.contentData).filter(([id, content]) => content.type === 'movie');
        
        grid.innerHTML = movies.map(([id, content]) => this.createContentCard(id, content)).join('');
        this.animateGridItems(grid);
    }

    populateMyList() {
        console.log('Populating my list');
        const grid = document.querySelector('.saved-grid');
        if (!grid) return;
        
        const savedContent = this.myList.map(id => [id, this.contentData[id]]).filter(([id, content]) => content);
        
        if (savedContent.length === 0) {
            grid.innerHTML = '<p class="empty-list" style="text-align: center; padding: 2rem; color: #757575;">Your list is empty. Add some titles to get started!</p>';
            return;
        }
        
        grid.innerHTML = savedContent.map(([id, content]) => this.createContentCard(id, content)).join('');
        this.animateGridItems(grid);
    }

    createContentCard(id, content) {
        const colors = ['var(--color-bg-1)', 'var(--color-bg-2)', 'var(--color-bg-3)', 'var(--color-bg-4)', 'var(--color-bg-5)'];
        const cardColor = colors[Math.floor(Math.random() * colors.length)];
        
        return `
            <div class="content-card" data-id="${id}">
                <div class="card-image" style="background: linear-gradient(135deg, ${cardColor}, var(--color-bg-8))"></div>
                <div class="card-info">
                    <h3>${content.title}</h3>
                    <p>${content.genre} • ${content.rating} • ${content.year}</p>
                </div>
            </div>
        `;
    }

    animateGridItems(container) {
        const items = container.querySelectorAll('.content-card');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }

    // Content filtering
    filterContent(type, genre) {
        console.log('Filtering content:', type, genre);
        const grid = type === 'tv' ? document.getElementById('tvShowsGrid') : document.getElementById('moviesGrid');
        if (!grid) return;
        
        const contentType = type === 'tv' ? 'series' : 'movie';
        
        let filteredContent = Object.entries(this.contentData).filter(([id, content]) => content.type === contentType);
        
        if (genre) {
            filteredContent = filteredContent.filter(([id, content]) => 
                content.genre.toLowerCase().includes(genre.toLowerCase())
            );
        }
        
        grid.innerHTML = filteredContent.map(([id, content]) => this.createContentCard(id, content)).join('');
        this.animateGridItems(grid);
    }

    // Header scroll effect
    handleHeaderScroll() {
        const header = document.querySelector('.main-header');
        if (!header) return;
        
        const scrolled = window.scrollY > 50;
        
        if (scrolled) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Keyboard navigation
    handleKeyboardNavigation(e) {
        // ESC to close modal
        if (e.key === 'Escape') {
            const modal = document.getElementById('contentModal');
            if (modal && !modal.classList.contains('hidden')) {
                this.closeModal();
            }
        }
        
        // Enter to open content
        if (e.key === 'Enter' && e.target.classList.contains('content-card')) {
            this.openContentModal(e.target);
        }
        
        // Space to play/pause (hero section)
        if (e.key === ' ' && e.target.classList.contains('hero-btn')) {
            e.preventDefault();
            this.handleHeroButton(e);
        }
    }

    // Sign out functionality
    handleSignOut() {
        console.log('Signing out');
        this.isLoggedIn = false;
        this.currentProfile = null;
        this.showPage('login');
        this.showNotification('You have been signed out', 'info');
    }

    // Utility functions
    getContentDescription(contentId) {
        const descriptions = {
            stranger_things: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
            the_crown: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
            red_notice: "An FBI profiler pursuing the world's most wanted art thief becomes his reluctant partner in crime to catch an elusive crook who's always one step ahead.",
            wednesday: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates murders while navigating her years as a student at Nevermore Academy.",
            monster: "The Jeffrey Dahmer Story. Between 1978 and 1991, Jeffrey Dahmer gruesomely took the lives of seventeen innocent victims.",
            dahmer: "This series examines the gruesome and horrific true crimes of Jeffrey Dahmer and the systemic failures that enabled one of America's most notorious serial killers.",
            the_watcher: "A married couple moves into their dream home, but when they begin receiving threatening letters from a stalker named 'The Watcher,' their idyllic life quickly turns into a living nightmare.",
            blonde: "A fictionalized chronicle of the inner life of Marilyn Monroe during her rise to fame and eventual downfall.",
            the_witcher: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
            squid_game: "Players who are deeply in debt accept an invitation to compete in children's games for a chance to win a huge cash prize. But the stakes are deadly."
        };
        
        return descriptions[contentId] || "No description available.";
    }

    showNotification(message, type = 'info') {
        console.log('Showing notification:', message, type);
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: ${type === 'error' ? '#E50914' : type === 'success' ? '#46d369' : '#333'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            max-width: 300px;
            font-size: 14px;
            font-family: var(--font-family-base);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing Netflix App');
    
    // Ensure all elements are ready before initializing
    setTimeout(() => {
        const app = new NetflixApp();
        
        // Make app globally accessible for debugging
        window.NetflixApp = app;
        
        console.log('Netflix Clone fully loaded and ready!');
    }, 100);
});

// Additional utility functions for enhanced user experience

// Smooth scrolling for better navigation
function smoothScrollTo(element) {
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Enhanced carousel with touch support for mobile
function addTouchSupport() {
    const carousels = document.querySelectorAll('.carousel-track');
    
    carousels.forEach(carousel => {
        let startX, currentX, isDragging = false;
        
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            carousel.style.transition = 'none';
        });
        
        carousel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
            const diff = startX - currentX;
            
            let currentTransform = getComputedStyle(carousel).transform;
            let currentTranslate = 0;
            
            if (currentTransform !== 'none') {
                const matrix = new DOMMatrix(currentTransform);
                currentTranslate = matrix.e;
            }
            
            carousel.style.transform = `translateX(${currentTranslate - diff}px)`;
        });
        
        carousel.addEventListener('touchend', () => {
            isDragging = false;
            carousel.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    });
}

// Initialize touch support after DOM loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(addTouchSupport, 500);
});

// Performance monitoring
function logPerformance() {
    if (window.performance) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
}

window.addEventListener('load', logPerformance);