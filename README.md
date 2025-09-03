This script uses the official CoinRemitter API for USDT TRC20 transfers, as documented in their API docs. It can be adapted to other languages or HTTP clients similarly.


Prerequisites:
•	You have a CoinRemitter wallet with USDT TRC20 enabled.
•	You have your API credentials: WALLET_API_KEY and WALLET_API_PASSWORD.
•	You have the recipient USDT TRC20 address and the amount to send.



Notes:
•	The walletId is obtained when you create or list your CoinRemitter wallets (you can use the /v1/wallet/list API endpoint to get IDs).
•	The API endpoint for sending tokens is POST https://api.coinremitter.com/v1/transaction.
•	The important headers are your x-api-key and x-api-password.
•	Parameters include:
o	id: Wallet ID (not the address).
o	to: Recipient TRC20 address.
o	amount: Number string with 8 decimal places.
o	currency: Use "USDTTRC20" for USDT on Tron TRC20.
•	The response contains a transaction ID (txid), confirmation status, and an explorer URL to check status on Tronscan.
