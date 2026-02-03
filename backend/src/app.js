const express = require('express');
const app = express();
const cors = require('cors');

require('./models/db');

// middleware WAJIB di atas
app.use(cors());
app.use(express.json());

// routes
app.use('/api', require('./routes/routes'));

app.listen(3000, () => {
  console.log('Server jalan di port 3000');
});
