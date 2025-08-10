class VegetableMarket {
    constructor() {
        this.vegetables = [
            {
                id: 1,
                name: 'Tomatoes',
                basePrice: 40,
                currentPrice: 40,
                unit: 'per kg',
                image: 'images/vegetables/tomatoes.jpg',
                trend: 'stable'
            },
            {
                id: 2,
                name: 'Potatoes',
                basePrice: 30,
                currentPrice: 30,
                unit: 'per kg',
                image: 'images/vegetables/potatoes.jpg',
                trend: 'stable'
            },
            {
                id: 3,
                name: 'Onions',
                basePrice: 35,
                currentPrice: 35,
                unit: 'per kg',
                image: 'images/vegetables/onions.jpg',
                trend: 'stable'
            },
            {
                id: 4,
                name: 'Carrots',
                basePrice: 45,
                currentPrice: 45,
                unit: 'per kg',
                image: 'images/vegetables/carrots.jpg',
                trend: 'stable'
            },
            {
                id: 5,
                name: 'Cabbage',
                basePrice: 25,
                currentPrice: 25,
                unit: 'per piece',
                image: 'images/vegetables/cabbage.jpg',
                trend: 'stable'
            }
        ];
        
        this.priceHistory = new Map();
        this.updateInterval = null;
        this.initialize();
    }

    createVegetableCard(vegetable) {
        const card = document.createElement('div');
        card.className = 'vegetable-card fade-in';
        card.id = `vegetable-${vegetable.id}`;

        const imageUrl = vegetable.image || 'images/vegetables/placeholder.jpg';
        
        card.innerHTML = `
            <img src="${imageUrl}" alt="${vegetable.name}" class="vegetable-image" 
                 onerror="this.src='images/vegetables/placeholder.jpg'">
            <h3 class="vegetable-name">${vegetable.name}</h3>
            <div class="price-container">
                <div class="price">₹${vegetable.currentPrice.toFixed(2)}</div>
                <div class="unit">${vegetable.unit}</div>
            </div>
            <div class="price-trend ${this.getTrendClass(vegetable.trend)}">
                ${this.getTrendIcon(vegetable.trend)}
                ${this.getTrendText(vegetable.trend)}
            </div>
        `;

        return card;
    }

    getTrendClass(trend) {
        switch(trend) {
            case 'up': return 'trend-up';
            case 'down': return 'trend-down';
            default: return 'trend-stable';
        }
    }

    getTrendIcon(trend) {
        switch(trend) {
            case 'up': return '<i class="fas fa-arrow-up trend-icon"></i>';
            case 'down': return '<i class="fas fa-arrow-down trend-icon"></i>';
            default: return '<i class="fas fa-minus trend-icon"></i>';
        }
    }

    getTrendText(trend) {
        switch(trend) {
            case 'up': return 'Rising';
            case 'down': return 'Falling';
            default: return 'Stable';
        }
    }

    updatePrices() {
        this.vegetables.forEach(vegetable => {
            // Store current price in history
            if (!this.priceHistory.has(vegetable.id)) {
                this.priceHistory.set(vegetable.id, []);
            }
            this.priceHistory.get(vegetable.id).push(vegetable.currentPrice);

            // Keep only last 10 prices
            if (this.priceHistory.get(vegetable.id).length > 10) {
                this.priceHistory.get(vegetable.id).shift();
            }

            // Random price fluctuation (±5%)
            const fluctuation = (Math.random() - 0.5) * 0.1;
            const newPrice = vegetable.basePrice * (1 + fluctuation);
            const oldPrice = vegetable.currentPrice;
            vegetable.currentPrice = Math.max(newPrice, vegetable.basePrice * 0.7);

            // Update trend
            if (newPrice > oldPrice + 0.5) {
                vegetable.trend = 'up';
            } else if (newPrice < oldPrice - 0.5) {
                vegetable.trend = 'down';
            } else {
                vegetable.trend = 'stable';
            }

            // Update DOM
            const card = document.getElementById(`vegetable-${vegetable.id}`);
            if (card) {
                const priceElement = card.querySelector('.price');
                const trendElement = card.querySelector('.price-trend');
                
                if (priceElement) {
                    priceElement.textContent = `₹${vegetable.currentPrice.toFixed(2)}`;
                    priceElement.classList.add('price-update');
                    setTimeout(() => priceElement.classList.remove('price-update'), 1000);
                }
                
                if (trendElement) {
                    trendElement.className = `price-trend ${this.getTrendClass(vegetable.trend)}`;
                    trendElement.innerHTML = `
                        ${this.getTrendIcon(vegetable.trend)}
                        ${this.getTrendText(vegetable.trend)}
                    `;
                }
            }
        });
    }

    startUpdates() {
        console.log('Starting price updates...'); // Debug log
        
        // Update immediately and then every 3 seconds
        this.updatePrices();
        this.updateInterval = setInterval(() => this.updatePrices(), 3000);
        
        console.log('Price updates started.'); // Debug log
    }

    initialize() {
        const grid = document.getElementById('vegetableGrid');
        if (!grid) {
            console.error('Vegetable grid not found!');
            return;
        }
        
        console.log('Initializing market...'); // Debug log
        
        // Clear existing content
        grid.innerHTML = '';
        
        // Add vegetable cards
        this.vegetables.forEach(vegetable => {
            grid.appendChild(this.createVegetableCard(vegetable));
        });
        
        // Start price updates
        this.startUpdates();
    }

    searchVegetables(query) {
        if (!query) {
            return this.vegetables;
        }
        query = query.toLowerCase();
        return this.vegetables.filter(veg => 
            veg.name.toLowerCase().includes(query)
        );
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, creating market...'); // Debug log
    window.market = new VegetableMarket();
});
