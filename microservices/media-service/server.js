const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorHandler');
const { connectGridFS } = require('./db/gridFS');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to GridFS
connectGridFS();

app.get('/', (req, res) => res.send('Media Service Running'));


// Routes
app.use('/api/photos', require('./routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => console.log(`Media Service running on port ${PORT}`));
