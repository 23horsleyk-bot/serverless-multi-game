export function loadCoinView() {
  const root = document.getElementById('view-root');
  
  // Inject custom HTML structure directly on-the-fly
  root.innerHTML = `
      <h2>Coin Flipper</h2>
      <button id="flipBtn" class="action-btn">Flip Coin</button>
      <div id="coin-result" class="output">Ready!</div>
  `;

  const button = document.getElementById('flipBtn');
  const display = document.getElementById('coin-result');

  button.addEventListener('click', async () => {
      display.innerText = "Flipping...";
      button.disabled = true;

      try {
          const response = await fetch('/api/flip');
          const data = await response.json();
          display.innerText = data.result;
      } catch (error) {
          display.innerText = "Error contacting backend.";
      } finally {
          button.disabled = false;
      }
  });
}
