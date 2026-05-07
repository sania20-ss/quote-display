require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT ;

// allow cors - to prevent cross origin resource sharing error (middleware)
app.use(cors({
  origin: '*'
}));


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get('/', (req, res) => {
  res.send(`server running on ${PORT}`);
});

app.get('/quote', async (req, res) => {
  try {
    const response = await fetch('https://zenquotes.io/api/random');
    const data = await response.json();
    res.json(data[0]);
   // sends the quote data
  } catch (error) {
    console.error('Error fetching quote:', error);
    res.status(500).json({ error: 'server not responding'});
  }
});
