export function loadNumberView() {
  const root = document.getElementById('view-root');

  root.innerHTML = `
      <h2>Random Number</h2>
      <div style="margin-bottom: 20px; display: flex; gap: 10px; justify-content: center;">
          <label>Min: <input type="number" id="minNum" value="1" style="width: 50px; padding: 5px;"></label>
          <label>Max: <input type="number" id="maxNum" value="100" style="width: 50px; padding: 5px;"></label>
      </div>
      <button id="genBtn" class="action-btn">Generate Number</button>
      <div id="number-result" class="output">Ready!</div>
  `;

  const button = document.getElementById('genBtn');
  const display = document.getElementById('number-result');

  button.addEventListener('click', async () => {
      const min = document.getElementById('minNum').value;
      const max = document.getElementById('maxNum').value;
      
      display.innerText = "Generating...";
      button.disabled = true;

      try {
          // Send user data parameters securely to the serverless endpoint
          const response = await fetch(`/api/random?min=${min}&max=${max}`);
          const data = await response.json();
          display.innerText = data.result;
      } catch (error) {
          display.innerText = "Error contacting backend.";
      } finally {
          button.disabled = false;
      }
  });
}
