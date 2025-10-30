const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/facts', async (req, res) => {
  try {
    const response = await axios.get('https://uselessfacts.jsph.pl/random.json');
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching facts' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

