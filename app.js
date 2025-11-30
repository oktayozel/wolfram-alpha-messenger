// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const categoryItems = document.querySelectorAll('.category-item');
const optionButtons = document.querySelectorAll('.option-btn');
const heroSection = document.getElementById('heroSection');
const resultsPage = document.getElementById('resultsPage');
const resultsSearchInput = document.getElementById('resultsSearchInput');
const resultsSearchButton = document.getElementById('resultsSearchButton');
const resultsContent = document.getElementById('resultsContent');

// Message history storage
let messageHistory = [];

// Initialize the app
function init() {
    setupEventListeners();
    addSearchPlaceholders();
}

// Setup event listeners
function setupEventListeners() {
    // Search button click
    searchButton.addEventListener('click', performSearch);

    // Enter key to search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Results page search
    if (resultsSearchButton) {
        resultsSearchButton.addEventListener('click', () => {
            const query = resultsSearchInput.value.trim();
            if (query) showResults(query);
        });
        
        resultsSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = resultsSearchInput.value.trim();
                if (query) showResults(query);
            }
        });
    }

    // Category item clicks
    categoryItems.forEach(item => {
        item.addEventListener('click', function() {
            const categoryText = this.textContent.trim();
            searchInput.value = categoryText;
            searchInput.focus();
        });
    });

    // Option button clicks
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const parentOptions = this.parentElement;
            parentOptions.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add hover effects for category titles
    const categoryTitles = document.querySelectorAll('.category-title');
    categoryTitles.forEach(title => {
        title.addEventListener('click', function() {
            const category = this.textContent.replace(' ›', '').trim();
            searchInput.value = category;
            searchInput.focus();
        });
    });
}

// Perform search
function performSearch() {
    const query = searchInput.value.trim();
    
    if (!query) return;

    // Show results page
    showResults(query);
}

// Show results page
function showResults(query) {
    // Hide hero section, show results
    heroSection.style.display = 'none';
    resultsPage.style.display = 'block';
    
    // Set query in results search
    resultsSearchInput.value = '';
    
    // Add to message history
    messageHistory.push({ type: 'user', text: query });
    
    // Redraw all messages
    redrawMessages();
    
    // Generate new responses
    generateResults(query);
    
    // Scroll to bottom
    setTimeout(() => {
        window.scrollTo(0, document.body.scrollHeight);
    }, 100);
}

// Redraw all messages from history
function redrawMessages() {
    resultsContent.innerHTML = '';
    
    messageHistory.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = msg.type === 'user' ? 'message-box user-message' : 'message-box system-message';
        
        if (msg.type === 'plot') {
            messageDiv.innerHTML = `<canvas id="${msg.id}" width="500" height="300" style="max-width: 100%;"></canvas>`;
            resultsContent.appendChild(messageDiv);
            setTimeout(() => drawRandomPlot(msg.id), 0);
        } else {
            messageDiv.innerHTML = `<p>${msg.text}</p>`;
            resultsContent.appendChild(messageDiv);
        }
    });
}

// Generate results
function generateResults(query) {
    // Simulate typing delay
    setTimeout(() => {
        // Add a single response with random equation or plot
        const randomType = Math.random();
        
        if (randomType < 0.5) {
            // Show equation
            const equations = [
                'y = x² + 2x + 1',
                'sin(x) + cos(x) = 1',
                'x² + y² = 25',
                'y = 2x + 5',
                'e^x = ln(x)',
                'dy/dx = 3x²',
                '∫x² dx = x³/3 + C'
            ];
            const randomEquation = equations[Math.floor(Math.random() * equations.length)];
            addMessageToHistory(randomEquation, 'system');
        } else {
            // Show plot
            addPlotToHistory();
        }
        
        // Scroll to bottom after adding messages
        setTimeout(() => {
            window.scrollTo(0, document.body.scrollHeight);
        }, 100);
    }, 300);
}

// Add message to history and display
function addMessageToHistory(text, type) {
    messageHistory.push({ type, text });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'message-box user-message' : 'message-box system-message';
    messageDiv.innerHTML = `<p>${text}</p>`;
    resultsContent.appendChild(messageDiv);
}

// Add plot to history and display
function addPlotToHistory() {
    const plotId = `plot-${Date.now()}`;
    messageHistory.push({ type: 'plot', id: plotId });
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-box system-message';
    messageDiv.innerHTML = `<canvas id="${plotId}" width="500" height="300" style="max-width: 100%;"></canvas>`;
    resultsContent.appendChild(messageDiv);
    
    // Draw plot after element is added
    setTimeout(() => drawRandomPlot(plotId), 0);
}

// Draw random plot
function drawRandomPlot(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.fillStyle = '#f9f9f9';
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 1;
    
    for (let x = 0; x <= width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    
    for (let y = 0; y <= height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    
    // Draw axes
    ctx.strokeStyle = '#666666';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    
    // Draw random function
    const plotType = Math.floor(Math.random() * 3);
    ctx.strokeStyle = '#ff6600';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    const scale = 30;
    const originX = width / 2;
    const originY = height / 2;
    
    for (let px = 0; px < width; px++) {
        const x = (px - originX) / scale;
        let y;
        
        if (plotType === 0) {
            // Linear: y = x
            y = x;
        } else if (plotType === 1) {
            // Quadratic: y = x²
            y = x * x;
        } else {
            // Sine wave: y = sin(x)
            y = Math.sin(x);
        }
        
        const py = originY - (y * scale);
        
        if (px === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }
    
    ctx.stroke();
}

// Check if query is a math expression
function isMathExpression(query) {
    return /[+\-*/=xy]/.test(query) || query.includes('²') || query.includes('^');
}

// Get alternate form
function getAlternateForm(query) {
    // Simple transformation for demo
    if (query.includes('=')) {
        const parts = query.split('=');
        if (parts.length === 2) {
            return `x = ${parts[1].trim()} - 5`;
        }
    }
    return query;
}

// Get standard form
function getStandardForm(query) {
    if (query.includes('=')) {
        return 'x - y + 5 = 0';
    }
    return '';
}

// Get solution
function getSolution(query) {
    if (query.includes('=')) {
        const parts = query.split('=');
        if (parts.length === 2) {
            return `y = x + 5`;
        }
    }
    return query;
}



// Add rotating search placeholders
function addSearchPlaceholders() {
    const placeholders = [
        'Enter what you want to calculate or know about',
        'Try: population of Tokyo',
        'Try: derivative of x^2',
        'Try: weather in Paris',
        'Try: calories in an apple',
        'Try: distance to the moon',
        'Try: 5th prime number'
    ];
    
    let currentIndex = 0;
    
    setInterval(() => {
        if (searchInput !== document.activeElement) {
            currentIndex = (currentIndex + 1) % placeholders.length;
            searchInput.placeholder = placeholders[currentIndex];
        }
    }, 4000);
}



// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
