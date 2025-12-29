const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const pincodeRoutes = require('./routes/pincodeRoutes.js');
const categoryRoutes = require('./routes/categoryRoutes.js');
const productRoutes = require('./routes/productRoutes.js');
const comboRoutes = require('./routes/comboRoutes.js');

const app = express();




app.use((req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(
    `📡 [${time}] ${req.method} ${req.originalUrl} | IP: ${req.ip}`
  );
  next();
});





// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://HeySatyam:20172522Satyam@cluster0.xqoozjj.mongodb.net/sh?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/pincodes', pincodeRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/combos', comboRoutes);
// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Pincode Management API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});