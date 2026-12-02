const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorHandler');
const connectDB = require('./db/db');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

app.get('/', (req, res) => res.send('User Service Running'));


// Routes
app.use('/api/users', require('./routes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`User Service running on port ${PORT}`));
