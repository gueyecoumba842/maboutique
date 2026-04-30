// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initProductFilters();
    initCart();
    initScrollEffects();
    initForms();
    initAnimations();
});

// Navigation Mobile
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Product Filters
function initProductFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            productCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => card.classList.add('fade-in'), 10);
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => card.classList.add('fade-in'), 10);
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}

// Shopping Cart
function initCart() {
    let cart = [];
    let cartCount = 0;
    
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCountElement = document.querySelector('.cart-count');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('img').src;
            
            // Add to cart
            const product = {
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            };
            
            // Check if product already in cart
            const existingProduct = cart.find(item => item.name === productName);
            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push(product);
            }
            
            cartCount++;
            updateCartCount();
            showNotification(`${productName} ajouté au panier!`);
        });
    });
    
    function updateCartCount() {
        if (cartCountElement) {
            cartCountElement.textContent = cartCount;
        }
    }
    
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #d4af37;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Scroll Effects
function initScrollEffects() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Handling
function initForms() {
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Veuillez remplir tous les champs');
                return;
            }
            
            // Simulate form submission
            showNotification('Message envoyé avec succès!');
            this.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (!email) {
                showNotification('Veuillez entrer votre adresse email');
                return;
            }
            
            // Simulate newsletter subscription
            showNotification('Inscription à la newsletter réussie!');
            this.reset();
        });
    }
}

// Animations on Scroll
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .product-card, .collection-card, .stat');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Quick View Modal
function initQuickView() {
    const quickViewBtns = document.querySelectorAll('.quick-view');
    
    quickViewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            const productImage = productCard.querySelector('img').src;
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'quick-view-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <div class="modal-product">
                        <div class="modal-image">
                            <img src="${productImage}" alt="${productName}">
                        </div>
                        <div class="modal-info">
                            <h2>${productName}</h2>
                            <p class="modal-price">${productPrice}</p>
                            <div class="modal-description">
                                <p>Découvrez ce magnifique bijou, pièce unique qui allie élégance et modernité. Parfait pour toutes les occasions.</p>
                            </div>
                            <div class="modal-actions">
                                <button class="btn-primary add-to-cart-modal">Ajouter au panier</button>
                                <button class="btn-secondary">Voir détails</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            // Add modal styles
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            `;
            
            const modalContent = modal.querySelector('.modal-content');
            modalContent.style.cssText = `
                background: white;
                border-radius: 15px;
                max-width: 800px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                transform: scale(0.8);
                transition: transform 0.3s ease;
            `;
            
            document.body.appendChild(modal);
            
            // Show modal
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.style.visibility = 'visible';
                modalContent.style.transform = 'scale(1)';
            }, 100);
            
            // Close modal
            const closeBtn = modal.querySelector('.close-modal');
            closeBtn.style.cssText = `
                position: absolute;
                top: 15px;
                right: 15px;
                font-size: 2rem;
                cursor: pointer;
                color: #333;
                background: none;
                border: none;
            `;
            
            function closeModal() {
                modal.style.opacity = '0';
                modal.style.visibility = 'hidden';
                modalContent.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            }
            
            closeBtn.addEventListener('click', closeModal);
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeModal();
                }
            });
            
            // Add modal styles for product layout
            const modalProduct = modal.querySelector('.modal-product');
            modalProduct.style.cssText = `
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 2rem;
                padding: 2rem;
            `;
            
            const modalImage = modal.querySelector('.modal-image');
            modalImage.style.cssText = `
                border-radius: 10px;
                overflow: hidden;
            `;
            
            modalImage.querySelector('img').style.cssText = `
                width: 100%;
                height: auto;
                object-fit: cover;
            `;
            
            const modalInfo = modal.querySelector('.modal-info');
            modalInfo.style.cssText = `
                display: flex;
                flex-direction: column;
                justify-content: center;
            `;
            
            modal.querySelector('.modal-price').style.cssText = `
                font-size: 1.5rem;
                font-weight: 700;
                color: #d4af37;
                margin: 1rem 0;
            `;
            
            modal.querySelector('.modal-description').style.cssText = `
                margin: 1rem 0;
                color: #666;
                line-height: 1.6;
            `;
            
            modal.querySelector('.modal-actions').style.cssText = `
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
            `;
            
            modal.querySelector('.modal-actions button').style.cssText = `
                padding: 1rem 2rem;
                border: none;
                border-radius: 50px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            `;
        });
    });
}

// Search functionality
function initSearch() {
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create search modal
            const searchModal = document.createElement('div');
            searchModal.className = 'search-modal';
            searchModal.innerHTML = `
                <div class="search-content">
                    <span class="close-search">&times;</span>
                    <div class="search-container">
                        <input type="text" placeholder="Rechercher des bijoux..." class="search-input">
                        <button class="search-btn">Rechercher</button>
                    </div>
                    <div class="search-results"></div>
                </div>
            `;
            
            // Add styles
            searchModal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: flex-start;
                justify-content: center;
                padding-top: 100px;
                z-index: 10000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            `;
            
            const searchContent = searchModal.querySelector('.search-content');
            searchContent.style.cssText = `
                background: white;
                border-radius: 15px;
                max-width: 600px;
                width: 90%;
                padding: 2rem;
                position: relative;
                transform: translateY(-20px);
                transition: transform 0.3s ease;
            `;
            
            document.body.appendChild(searchModal);
            
            // Show modal
            setTimeout(() => {
                searchModal.style.opacity = '1';
                searchModal.style.visibility = 'visible';
                searchContent.style.transform = 'translateY(0)';
            }, 100);
            
            // Focus input
            const searchInput = searchModal.querySelector('.search-input');
            searchInput.focus();
            
            // Close modal
            const closeBtn = searchModal.querySelector('.close-search');
            closeBtn.style.cssText = `
                position: absolute;
                top: 15px;
                right: 15px;
                font-size: 2rem;
                cursor: pointer;
                color: #333;
                background: none;
                border: none;
            `;
            
            function closeSearch() {
                searchModal.style.opacity = '0';
                searchModal.style.visibility = 'hidden';
                searchContent.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    document.body.removeChild(searchModal);
                }, 300);
            }
            
            closeBtn.addEventListener('click', closeSearch);
            searchModal.addEventListener('click', function(e) {
                if (e.target === searchModal) {
                    closeSearch();
                }
            });
            
            // Search functionality
            const searchBtn = searchModal.querySelector('.search-btn');
            searchBtn.style.cssText = `
                padding: 0.8rem 1.5rem;
                background: #d4af37;
                color: white;
                border: none;
                border-radius: 25px;
                cursor: pointer;
                font-weight: 600;
                margin-left: 1rem;
            `;
            
            searchInput.style.cssText = `
                flex: 1;
                padding: 0.8rem 1rem;
                border: 2px solid #e0e0e0;
                border-radius: 25px;
                font-family: 'Poppins', sans-serif;
                font-size: 1rem;
            `;
            
            searchModal.querySelector('.search-container').style.cssText = `
                display: flex;
                margin-bottom: 1rem;
            `;
            
            searchBtn.addEventListener('click', performSearch);
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });
            
            function performSearch() {
                const query = searchInput.value.trim();
                if (query) {
                    const resultsDiv = searchModal.querySelector('.search-results');
                    resultsDiv.innerHTML = `
                        <p style="text-align: center; color: #666; padding: 2rem;">
                            Recherche pour "${query}" - Résultats à venir...
                        </p>
                    `;
                }
            }
        });
    }
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initQuickView();
    initSearch();
});

// Utility functions
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
const optimizedScroll = debounce(function() {
    // Scroll-related optimizations
}, 10);

window.addEventListener('scroll', optimizedScroll);
