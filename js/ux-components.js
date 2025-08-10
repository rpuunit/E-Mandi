// Loading Spinner
const spinner = {
    show() {
        const overlay = document.querySelector('.spinner-overlay');
        overlay.style.display = 'flex';
    },
    hide() {
        const overlay = document.querySelector('.spinner-overlay');
        overlay.style.display = 'none';
    }
};

// Form Validation
class FormValidator {
    constructor(form) {
        this.form = form;
        this.setupValidation();
    }

    setupValidation() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                // Show loading spinner
                spinner.show();
                // Simulate form submission
                setTimeout(() => {
                    spinner.hide();
                    this.form.submit();
                }, 1000);
            }
        });
    }

    validateForm() {
        let isValid = true;
        const inputs = this.form.querySelectorAll('input, select, textarea');

        inputs.forEach(input => {
            if (!this.validateInput(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateInput(input) {
        const value = input.value.trim();
        const rules = {
            required: input.hasAttribute('required'),
            email: input.type === 'email',
            minLength: input.getAttribute('minlength'),
            pattern: input.pattern
        };

        let isValid = true;
        const errorContainer = input.nextElementSibling;

        // Reset previous errors
        input.classList.remove('error');
        if (errorContainer && errorContainer.classList.contains('error-message')) {
            errorContainer.classList.remove('show');
        }

        // Required field validation
        if (rules.required && !value) {
            this.showError(input, 'This field is required');
            isValid = false;
        }

        // Email validation
        if (rules.email && value && !this.isValidEmail(value)) {
            this.showError(input, 'Please enter a valid email address');
            isValid = false;
        }

        // Minimum length validation
        if (rules.minLength && value.length < rules.minLength) {
            this.showError(input, `Minimum ${rules.minLength} characters required`);
            isValid = false;
        }

        // Pattern validation
        if (rules.pattern && !new RegExp(rules.pattern).test(value)) {
            this.showError(input, 'Please match the requested format');
            isValid = false;
        }

        return isValid;
    }

    showError(input, message) {
        input.classList.add('error');
        const errorContainer = input.nextElementSibling;
        if (errorContainer && errorContainer.classList.contains('error-message')) {
            errorContainer.textContent = message;
            errorContainer.classList.add('show');
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

// Back to Top Button
const backToTop = {
    init() {
        const button = document.querySelector('.back-to-top');
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                button.style.display = 'flex';
            } else {
                button.style.display = 'none';
            }
        });

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
};

// Breadcrumb Navigation
const breadcrumb = {
    init() {
        const currentPath = window.location.pathname;
        const pathSegments = currentPath.split('/').filter(segment => segment);
        const breadcrumbList = document.querySelector('.breadcrumb-list');
        
        if (breadcrumbList) {
            // Add Home link
            this.addBreadcrumbItem(breadcrumbList, 'Home', '/');
            
            // Add intermediate paths
            let currentPath = '';
            pathSegments.forEach((segment, index) => {
                currentPath += `/${segment}`;
                const isLast = index === pathSegments.length - 1;
                const displayName = segment.charAt(0).toUpperCase() + segment.slice(1);
                this.addBreadcrumbItem(breadcrumbList, displayName, currentPath, isLast);
            });
        }
    },

    addBreadcrumbItem(container, text, path, isLast = false) {
        const item = document.createElement('li');
        item.classList.add('breadcrumb-item');
        if (isLast) {
            item.classList.add('active');
            item.textContent = text;
        } else {
            const link = document.createElement('a');
            link.href = path;
            link.textContent = text;
            item.appendChild(link);
        }
        container.appendChild(item);
    }
};

// Vegetable Market Data and Functions
const vegetables = [
    { id: 1, name: 'Tomatoes', basePrice: 40, unit: 'kg', image: 'images/vegetables/tomatoes.jpg' },
    { id: 2, name: 'Potatoes', basePrice: 30, unit: 'kg', image: 'images/vegetables/potatoes.jpg' },
    { id: 3, name: 'Onions', basePrice: 35, unit: 'kg', image: 'images/vegetables/onions.jpg' },
    { id: 4, name: 'Carrots', basePrice: 45, unit: 'kg', image: 'images/vegetables/carrots.jpg' },
    { id: 5, name: 'Cabbage', basePrice: 25, unit: 'piece', image: 'images/vegetables/cabbage.jpg' },
    { id: 6, name: 'Cauliflower', basePrice: 35, unit: 'piece', image: 'images/vegetables/cauliflower.jpg' }
];

// Track price history for each vegetable
const priceHistory = new Map(vegetables.map(veg => [veg.id, [veg.basePrice]]));

function createVegetableCard(vegetable) {
    const card = document.createElement('div');
    card.className = 'vegetable-card';
    card.id = `veg-${vegetable.id}`;

    const priceHistory = getPriceHistory(vegetable.id);
    const trend = calculateTrend(priceHistory);
    const currentPrice = priceHistory[priceHistory.length - 1];

    card.innerHTML = `
        <img src="${vegetable.image}" alt="${vegetable.name}" class="vegetable-image">
        <h3>${vegetable.name}</h3>
        <div class="price-container">
            <span class="price ${trend}">${currentPrice}</span>
            <span class="trend-indicator">
                ${trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
            </span>
        </div>
        <div class="price-range">
            <small>Range: ₹${Math.min(...priceHistory)} - ₹${Math.max(...priceHistory)}</small>
        </div>
        <button class="btn-primary">Add to Cart</button>
    `;

    return card;
}

function updatePrices() {
    vegetables.forEach(vegetable => {
        const currentPrice = priceHistory.get(vegetable.id).slice(-1)[0];
        const fluctuation = (Math.random() - 0.5) * 10;
        const newPrice = Math.max(5, Math.round(currentPrice + fluctuation));
        
        const history = priceHistory.get(vegetable.id);
        history.push(newPrice);
        
        // Keep only last 10 price points
        if (history.length > 10) history.shift();
        
        const card = document.getElementById(`veg-${vegetable.id}`);
        if (card) {
            const priceElement = card.querySelector('.price');
            const trendIndicator = card.querySelector('.trend-indicator');
            const priceRange = card.querySelector('.price-range small');
            
            const trend = newPrice > currentPrice ? 'up' : newPrice < currentPrice ? 'down' : '';
            
            priceElement.textContent = `₹${newPrice}`;
            priceElement.className = `price ${trend}`;
            trendIndicator.textContent = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';
            
            const range = history.reduce((acc, price) => ({
                min: Math.min(acc.min, price),
                max: Math.max(acc.max, price)
            }), { min: Infinity, max: -Infinity });
            
            priceRange.textContent = `Range: ₹${range.min} - ₹${range.max}`;
            
            // Show notification for significant changes (>20%)
            const percentChange = ((newPrice - currentPrice) / currentPrice) * 100;
            if (Math.abs(percentChange) > 20) {
                showPriceNotification(vegetable.name, percentChange, newPrice);
            }
        }
    });
}

function showPriceNotification(vegetableName, percentChange, newPrice) {
    const notification = document.createElement('div');
    notification.className = 'price-notification';
    notification.textContent = `${vegetableName} price has ${percentChange > 0 ? 'increased' : 'decreased'} by ${Math.abs(Math.round(percentChange))}% to ₹${newPrice}`;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize market
function initializeMarket() {
    const grid = document.getElementById('vegetableGrid');
    if (!grid) return;
    
    vegetables.forEach(vegetable => {
        grid.appendChild(createVegetableCard(vegetable));
    });
    
    // Update prices every 3 seconds
    setInterval(updatePrices, 3000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Back to Top button
    backToTop.init();
    
    // Initialize Breadcrumb navigation
    breadcrumb.init();
    
    // Initialize Form Validation for all forms
    document.querySelectorAll('form').forEach(form => {
        new FormValidator(form);
    });
    
    // Initialize Vegetable Market
    initializeMarket();
});
