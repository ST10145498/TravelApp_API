const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');

// GET /convert/:from/:to/:amount
router.get('/convert/:from/:to/:amount', async (req, res) => {
  try {
    const { from, to, amount } = req.params;
    
    // Call ExchangeRate-API
    const response = await fetch(`https://v6.exchangerate-api.com/v6/${process.env.EXCHANGE_API_KEY}/latest/${from}`);
    const data = await response.json();
    
    if (data.result === 'error') {
      return res.status(400).json({ error: 'Invalid currency code' });
    }
    
    const rate = data.conversion_rates[to];
    if (!rate) {
      return res.status(400).json({ error: `Currency ${to} not found` });
    }
    
    const result = parseFloat(amount) * rate;
    
    res.json({
      from,
      to,
      amount: parseFloat(amount),
      rate,
      result: result.toFixed(2)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;