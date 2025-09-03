javascript
const axios = require('axios');

// Replace with your CoinRemitter API credentials
const API_KEY = 'YOUR_WALLET_API_KEY';
const API_PASSWORD = 'YOUR_WALLET_API_PASSWORD';

// Function to perform a USDT TRC20 transfer
async function transferUSDTTRC20(walletId, toAddress, amount) {
  const url = 'https://api.coinremitter.com/v1/transaction';

  // Prepare form data parameters as required by the API
  const formData = new URLSearchParams();
  formData.append('id', walletId);             // Wallet ID from which to send
  formData.append('to', toAddress);             // Receiver address (USDT TRC20)
  formData.append('amount', amount);            // Amount to send as string "1.00000000"
  formData.append('currency', 'USDTTRC20');    // Coin symbol for USDT TRC20

  try {
    const response = await axios.post(url, formData, {
      headers: {
        'x-api-key': API_KEY,
        'x-api-password': API_PASSWORD,
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });

    if (response.data.success) {
      console.log('Transfer successful:', response.data.data);
    } else {
      console.error('Transfer failed:', response.data.msg || response.data);
    }
  } catch (error) {
    console.error('Error during API request:', error.response ? error.response.data : error.message);
  }
}

// Example usage
const walletId = 'YOUR_USDTTRC20_WALLET_ID';
const recipientAddress = 'TARGET_USDTTRC20_ADDRESS';
const amountToSend = '1.00000000';  // Amount of USDT TRC20 to send

transferUSDTTRC20(walletId, recipientAddress, amountToSend);
