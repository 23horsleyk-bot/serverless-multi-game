const navCoin = document.getElementById('nav-coin');
const navNumber = document.getElementById('nav-number');
const themeLink = document.getElementById('game-theme');

async function switchActiveView(viewName) {
    // 1. Swap navigation styling
    navCoin.classList.toggle('active', viewName === 'coin');
    navNumber.classList.toggle('active', viewName === 'number');

    // 2. Chained Ternary Operator to swap CSS stylesheets cleanly
    themeLink.href = viewName === 'coin' ? 'game-coin.css' 
                   : viewName === 'number' ? 'game-number.css' 
                   : 'global.css';

    // 3. Dynamically import view layout files and run them on demand
    if (viewName === 'coin') {
        const coinModule = await import('./view-coin.js');
        coinModule.loadCoinView();
    } else if (viewName === 'number') {
        const numberModule = await import('./view-number.js');
        numberModule.loadNumberView();
    }
}

// Attach event triggers to the navbar buttons
navCoin.addEventListener('click', () => switchActiveView('coin'));
navNumber.addEventListener('click', () => switchActiveView('number'));

// Load the default coin view instantly when the application opens
window.addEventListener('DOMContentLoaded', () => switchActiveView('coin'));
