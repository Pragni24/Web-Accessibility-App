const express = require('express');
const pa11y = require('pa11y');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

app.get('/api/test', async (req, res) => {
  console.log('API hit with URL:', req.query.url);

  if (!req.query.url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    console.log('Attempting to run Pa11y...');
    // pa11y returns an object, so we need to get the "issues" array from it
    const { issues } = await pa11y(req.query.url, { timeout: 60000 }); 
    console.log('Pa11y test finished!');
    res.status(200).json({ issues });
  } catch (error) {
    console.error('An error occurred while running Pa11y:');
    console.error(error);
    res.status(500).json({ error: 'Failed to run Pa11y test' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});