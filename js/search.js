// Vegetable data
const vegetables = [
    { name: 'Tomato', price: 40, trend: 'up', image: 'tomato.png' },
    { name: 'Potato', price: 30, trend: 'down', image: 'potatos.png' },
    { name: 'Onion', price: 35, trend: 'stable', image: 'onion.png' },
    { name: 'Carrot', price: 45, trend: 'up', image: 'carrot.png' },
    { name: 'Cabbage', price: 25, trend: 'down', image: 'cabbiage.png' }
];

// Handle search functionality
function handleSearch(event) {
    if (event.key === 'Enter' || event.type === 'click') {
        const searchInput = document.getElementById('search-input');
        const searchQuery = searchInput.value.trim().toLowerCase();
        const vegetableGrid = document.getElementById('vegetableGrid');
        const noResults = document.getElementById('no-results');
        
        if (!window.market) {
            console.error('Market not initialized');
            return;
        }
        
        if (searchQuery) {
            // Clear existing grid
            vegetableGrid.innerHTML = '';
            let found = false;

            // Filter and display matching vegetables
            window.market.vegetables.forEach(veg => {
                if (veg.name.toLowerCase().includes(searchQuery)) {
                    found = true;
                    const card = window.market.createVegetableCard(veg);
                    vegetableGrid.appendChild(card);
                }
            });

            // Show/hide no results message
            if (noResults) {
                noResults.style.display = found ? 'none' : 'block';
            }

            // Scroll to results
            const marketSection = document.querySelector('.market-section');
            if (marketSection) {
                marketSection.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // If search is empty, show all vegetables
            displayAllVegetables();
            if (noResults) {
                noResults.style.display = 'none';
            }
        }
    }
}

// Create a vegetable card element
function createVegetableCard(vegetable) {
    const card = document.createElement('div');
    card.className = 'vegetable-card';
    card.innerHTML = `
        <img src="${vegetable.image}" alt="${vegetable.name}" onerror="this.src='images/vegetables/placeholder.jpg'">
        <h3>${vegetable.name}</h3>
        <div class="price-info">
            <p class="price">₹${vegetable.price}/kg</p>
            <span class="trend ${vegetable.trend}">
                <i class="fas fa-arrow-${vegetable.trend === 'up' ? 'up' : vegetable.trend === 'down' ? 'down' : 'right'}"></i>
            </span>
        </div>
    `;
    return card;
}

// Display all vegetables
function displayAllVegetables() {
    const vegetableGrid = document.getElementById('vegetableGrid');
    if (vegetableGrid && window.market) {
        vegetableGrid.innerHTML = '';
        window.market.vegetables.forEach(veg => {
            const card = window.market.createVegetableCard(veg);
            vegetableGrid.appendChild(card);
        });
    }
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    
    if (searchInput) {
        searchInput.addEventListener('keypress', handleSearch);
    }
    
    if (searchButton) {
        searchButton.addEventListener('click', () => handleSearch({ type: 'click' }));
    }

    // Initial display will be handled by market.js
});
