let selectedCoins = null;
let selectedMethod = null;

// Coin selection
document.querySelectorAll('.coin').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.coin').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCoins = btn.getAttribute('data-coins');
  });
});

// Method selection
document.querySelectorAll('.method').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.method').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedMethod = btn.getAttribute('data-method');
  });
});

// Recharge button
document.getElementById('rechargeBtn').addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const messageDiv = document.getElementById('message');

  if (!username || !selectedCoins || !selectedMethod) {
    messageDiv.innerHTML = '<p style="color:red;">⚠️ Please select username, coins and payment method.</p>';
    return;
  }

  // Processing simulation
  messageDiv.innerHTML = '<p>⏳ Processing your recharge...</p>';

  setTimeout(() => {
    messageDiv.innerHTML = `
      <div class="success">
        ✅ Recharge Successful!<br>
        Username: <b>${username}</b><br>
        Coins: <b>${selectedCoins}</b><br>
        Payment: <b>${selectedMethod}</b>
      </div>`;
  }, 2000);
});
