// Navigation and Page Switching
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is authenticated
    const isAuthenticated = localStorage.getItem('tdl_authenticated') === 'true';
    const currentUser = JSON.parse(localStorage.getItem('tdl_user') || '{}');
    
    // Get all navigation links and page sections
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');
    const loginPage = document.getElementById('login');

    // Function to check authentication and redirect if needed
    function requireAuthentication() {
        if (!isAuthenticated) {
            // Show login page and hide others
            pageSections.forEach(section => {
                section.classList.remove('active');
            });
            loginPage.classList.add('active');
            
            // Update nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            document.querySelector('[data-page="login"]').classList.add('active');
            
            return false;
        }
        return true;
    }

    // Function to switch pages
    function switchPage(targetPage) {
        // Check if authentication is required (all pages except login)
        if (targetPage !== 'login' && !requireAuthentication()) {
            return;
        }

        // Hide all pages
        pageSections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show target page
        const targetSection = document.getElementById(targetPage);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Add active class to clicked nav link
        const targetLink = document.querySelector(`[data-page="${targetPage}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }
    }

    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            switchPage(targetPage);
        });
    });

    // Initialize with login page if not authenticated, otherwise home
    if (isAuthenticated) {
        switchPage('home');
        updateUIForAuthenticatedUser();
    } else {
        switchPage('login');
    }

    // Discord Authentication Function
    window.initiateDiscordAuth = function() {
        const authStatus = document.getElementById('auth-status');
        const discordLogin = document.querySelector('.discord-login');
        
        // Show loading state
        discordLogin.style.display = 'none';
        authStatus.style.display = 'block';
        
        // Discord OAuth configuration
        const clientId = 'YOUR_DISCORD_CLIENT_ID'; // Replace with your actual Discord Client ID
        const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
        const scopes = encodeURIComponent('identify guilds');
        
        // For this demo, we'll simulate the OAuth flow
        setTimeout(() => {
            simulateDiscordAuth();
        }, 2000);
        
        // In production, you would redirect to Discord:
        // window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scopes}`;
    };

    // Simulate Discord authentication (for demo purposes)
    function simulateDiscordAuth() {
        // Simulate API call to your backend
        setTimeout(() => {
            const mockUser = {
                id: '123456789',
                username: 'DemoUser',
                discriminator: '1234',
                avatar: 'avatar_hash',
                guilds: [
                    { id: 'tdl_smp_guild', name: 'TDL SMP', owner: false, permissions: 0 }
                ],
                verified: true,
                authenticated: true
            };
            
            // Check if user is in TDL SMP Discord and meets requirements
            const isInTdlSmp = mockUser.guilds.some(guild => guild.name === 'TDL SMP');
            const isVerified = mockUser.verified;
            
            if (isInTdlSmp && isVerified) {
                // Authentication successful
                localStorage.setItem('tdl_authenticated', 'true');
                localStorage.setItem('tdl_user', JSON.stringify(mockUser));
                
                // Redirect to home page
                switchPage('home');
                updateUIForAuthenticatedUser();
                
                // Show success message
                showNotification('Successfully authenticated with Discord!', 'success');
            } else {
                // Authentication failed
                showNotification('Authentication failed. You must be a member of TDL SMP Discord server.', 'error');
                resetAuthUI();
            }
        }, 1500);
    }

    // Update UI for authenticated user
    function updateUIForAuthenticatedUser() {
        const user = JSON.parse(localStorage.getItem('tdl_user') || '{}');
        
        // Update login button to show user info
        const loginLink = document.querySelector('[data-page="login"]');
        if (loginLink && user.username) {
            loginLink.textContent = `${user.username}#${user.discriminator}`;
            loginLink.style.color = '#00ff00';
        }
        
        // Add logout functionality
        loginLink.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            if (confirm('Logout from TDL SMP?')) {
                logout();
            }
        });
    }

    // Logout function
    function logout() {
        localStorage.removeItem('tdl_authenticated');
        localStorage.removeItem('tdl_user');
        location.reload();
    }

    // Reset authentication UI
    function resetAuthUI() {
        const authStatus = document.getElementById('auth-status');
        const discordLogin = document.querySelector('.discord-login');
        
        authStatus.style.display = 'none';
        discordLogin.style.display = 'grid';
    }

    // Show notification
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            z-index: 10000;
            background: ${type === 'success' ? '#00ff00' : '#ff0000'};
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Store functionality (only works if authenticated)
    const cart = {
        items: [],
        total: 0,

        addItem: function(item, quantity, price) {
            if (!isAuthenticated) {
                showNotification('Please login to add items to cart', 'error');
                switchPage('login');
                return;
            }

            const existingItem = this.items.find(cartItem => cartItem.name === item);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                this.items.push({
                    name: item,
                    quantity: quantity,
                    price: price
                });
            }
            
            this.updateCart();
        },

        removeItem: function(itemName) {
            this.items = this.items.filter(item => item.name !== itemName);
            this.updateCart();
        },

        updateCart: function() {
            this.calculateTotal();
            this.renderCart();
            this.updateCartCount();
        },

        calculateTotal: function() {
            this.total = this.items.reduce((total, item) => {
                return total + (item.price * item.quantity);
            }, 0);
        },

        renderCart: function() {
            const cartItemsContainer = document.getElementById('cart-items');
            const cartTotal = document.querySelector('.cart-total span');
            const checkoutBtn = document.querySelector('.checkout-btn');

            if (this.items.length === 0) {
                cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
                checkoutBtn.disabled = true;
            } else {
                cartItemsContainer.innerHTML = this.items.map(item => `
                    <div class="cart-item">
                        <div class="cart-item-details">
                            <span class="cart-item-name">${item.name}</span>
                            <span class="cart-item-quantity">x${item.quantity}</span>
                            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <button class="btn-remove-item" data-item="${item.name}">Remove</button>
                    </div>
                `).join('');

                // Add remove event listeners
                document.querySelectorAll('.btn-remove-item').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const itemName = this.getAttribute('data-item');
                        cart.removeItem(itemName);
                    });
                });

                checkoutBtn.disabled = false;
            }

            cartTotal.textContent = `Total: $${this.total.toFixed(2)}`;
        },

        updateCartCount: function() {
            const cartCountElement = document.querySelector('.cart-count');
            const totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    };

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!isAuthenticated) {
                showNotification('Please login to add items to cart', 'error');
                switchPage('login');
                return;
            }

            const storeItem = this.closest('.store-item');
            const itemName = storeItem.querySelector('h3').textContent;
            const quantity = parseInt(storeItem.querySelector('.quantity-input').value);
            const priceText = storeItem.querySelector('.item-price').textContent;
            const price = parseFloat(priceText.replace('$', ''));

            cart.addItem(itemName, quantity, price);
            
            // Visual feedback
            this.textContent = 'Added!';
            this.style.backgroundColor = '#00ff00';
            setTimeout(() => {
                this.textContent = 'Add to cart';
                this.style.backgroundColor = '#ff0000';
            }, 1000);
        });
    });

    // Checkout functionality
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.items.length > 0 && isAuthenticated) {
                alert(`Checkout functionality would be implemented here. Total: $${cart.total.toFixed(2)}`);
                // Here you would integrate with a payment system
                // For now, we'll just clear the cart
                cart.items = [];
                cart.updateCart();
            } else if (!isAuthenticated) {
                showNotification('Please login to checkout', 'error');
                switchPage('login');
            }
        });
    }

    // Login form functionality (removed for Discord auth)
    // The old login form is now replaced with Discord authentication

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add some interactive animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-card, .store-item, .info-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add hover effects to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Quantity input validation
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('input', function() {
            if (this.value < 1) {
                this.value = 1;
            }
            if (this.value > 99) {
                this.value = 99;
            }
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any modals or reset forms
            document.querySelectorAll('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });

    // Dynamic year in footer (if you add one)
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });
});

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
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

// Example of how you could extend the cart functionality
function saveCartToLocalStorage() {
    localStorage.setItem('tdlSmpCart', JSON.stringify(cart.items));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('tdlSmpCart');
    if (savedCart) {
        cart.items = JSON.parse(savedCart);
        cart.updateCart();
    }
}

// You could call these functions when the page loads/unloads
window.addEventListener('beforeunload', saveCartToLocalStorage);
window.addEventListener('load', loadCartFromLocalStorage);
