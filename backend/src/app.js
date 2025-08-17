// Main Express app setup
const express = require('express');
const app = express();
const cors = require('cors');
// ...existing code...
const mongoose = require('mongoose');
require('dotenv').config();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
	useNewUrlParser: true,
	useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected')).catch((err) => console.error('MongoDB error:', err));


// Homepage route
app.get('/', (req, res) => {
	res.send('Welcome to the Educational Institute Backend API!');
});

// Auth routes
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

// ...other routes and middleware...

// Error handler
app.use((err, req, res, next) => {
	console.error('Unhandled error:', err);
	res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
