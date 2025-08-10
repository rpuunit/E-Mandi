// Sample vegetable data with price ranges
const vegetables = [
    { name: 'Tomatoes', price: 40, minPrice: 35, maxPrice: 45, quantity: '1 kg', trend: 'stable' },
    { name: 'Potatoes', price: 25, minPrice: 20, maxPrice: 30, quantity: '1 kg', trend: 'stable' },
    { name: 'Onions', price: 35, minPrice: 30, maxPrice: 40, quantity: '1 kg', trend: 'stable' },
    { name: 'Carrots', price: 30, minPrice: 25, maxPrice: 35, quantity: '1 kg', trend: 'stable' },
    { name: 'Cabbage', price: 20, minPrice: 15, maxPrice: 25, quantity: '1 pc', trend: 'stable' },
    { name: 'Cauliflower', price: 35, minPrice: 30, maxPrice: 40, quantity: '1 pc', trend: 'stable' }
];

// DOM Elements
const vegetableGrid = document.getElementById('vegetable-grid');
const languageSelector = document.getElementById('language-selector');
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');

// Create vegetable cards with dynamic price display
function createVegetableCards(veggies = vegetables) {
    vegetableGrid.innerHTML = '';
    veggies.forEach(veg => {
        const card = document.createElement('div');
        card.className = 'vegetable-card';
        card.innerHTML = `
            <div class="veg-info">
                <h3>${veg.name}</h3>
                <p>Quantity: ${veg.quantity}</p>
                <div class="price-container">
                    <p class="price ${veg.trend}">₹${veg.price.toFixed(2)}</p>
                    <span class="trend-indicator">
                        <i class="fas ${getTrendIcon(veg.trend)}"></i>
                    </span>
                </div>
                <div class="price-range">
                    <span>Range: ₹${veg.minPrice} - ₹${veg.maxPrice}</span>
                </div>
            </div>
        `;
        vegetableGrid.appendChild(card);
    });
}

// Get trend icon based on price movement
function getTrendIcon(trend) {
    switch(trend) {
        case 'up': return 'fa-arrow-up';
        case 'down': return 'fa-arrow-down';
        default: return 'fa-minus';
    }
}

// Update prices with animations
function updatePrices() {
    vegetables.forEach(veg => {
        const oldPrice = veg.price;
        // Generate new price within range
        const priceChange = (Math.random() - 0.5) * 2; // Random value between -1 and 1
        let newPrice = veg.price + priceChange;
        
        // Keep price within min-max range
        newPrice = Math.max(veg.minPrice, Math.min(veg.maxPrice, newPrice));
        
        // Update trend
        if (newPrice > oldPrice) {
            veg.trend = 'up';
        } else if (newPrice < oldPrice) {
            veg.trend = 'down';
        } else {
            veg.trend = 'stable';
        }
        
        veg.price = newPrice;
    });
    
    // Update display with animation
    createVegetableCards();
    
    // Show notification for significant changes
    vegetables.forEach(veg => {
        const priceChange = Math.abs(veg.price - veg.minPrice);
        if (priceChange > 5) {
            showNotification(`${veg.name} price has changed significantly!`);
        }
    });
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'price-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }, 100);
}

// Update prices more frequently for a dynamic feel
setInterval(updatePrices, 3000);

// Language selector functionality
languageSelector.addEventListener('change', function(e) {
    const lang = e.target.value;
    console.log('Language changed to:', lang);
});

// Search functionality
searchButton.addEventListener('click', function() {
    const searchTerm = searchInput.value;
    console.log('Searching for:', searchTerm);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createVegetableCards();
});

// Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    preloader.classList.add('fade-out');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

// Mobile Menu
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navbarRight = document.querySelector('.navbar-right');

mobileMenuBtn.addEventListener('click', () => {
    navbarRight.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Scroll to Top
const scrollTopBtn = document.createElement('button');
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Price Filters
const filterBtns = document.querySelectorAll('.filter-btn');
const priceCards = document.querySelectorAll('.price-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        priceCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all feature cards and price cards
document.querySelectorAll('.feature-card, .price-card').forEach(el => {
    observer.observe(el);
});

// Search Functionality
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');

function searchVegetables() {
    const searchTerm = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll('.price-card');
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

searchButton.addEventListener('click', searchVegetables);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchVegetables();
    }
});

// Language switcher
const languageSelector = document.getElementById('language-selector');
languageSelector.addEventListener('change', (e) => {
    // Add language switching logic here
    console.log('Language changed to:', e.target.value);
});

// Smooth scroll for navigation links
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

// Simple back to top button
window.onscroll = function() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        document.querySelector('.scroll-top').style.display = 'block';
    } else {
        document.querySelector('.scroll-top').style.display = 'none';
    }
};

// Add to Cart Animation
const addToCartButtons = document.querySelectorAll('.price-card .btn-primary');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.price-card');
        card.classList.add('added-to-cart');
        setTimeout(() => card.classList.remove('added-to-cart'), 1000);
        
        // Show notification
        showNotification('Item added to cart!');
    });
});

// Initialize Swiper for testimonials
const testimonialSwiper = new Swiper('.testimonials-slider', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },
});
