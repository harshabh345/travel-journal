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

app.get('/', (req, res) => res.send('AI Service Running'));


// Routes
app.use('/api/ai', require('./routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`AI Service running on port ${PORT}`));
