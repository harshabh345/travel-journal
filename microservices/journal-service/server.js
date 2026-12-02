const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorHandler');
const connectDB = require('./db/db');
require('dotenv').config();

// Ensure models are registered
require('./models/User');
require('./models/TravelJournal');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get('/', (req, res) => res.send('Journal Service Running'));


// Routes
app.use('/api/journals', require('./routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => console.log(`Journal Service running on port ${PORT}`));
