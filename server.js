const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./src/config/db'); // ⬅️ Added

const studentRoutes = require('./src/routes/studentRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const companyRoutes = require('./src/routes/companyRoutes');
const internshipRoutes = require('./src/routes/internshipRoutes');
const placementRoutes = require('./src/routes/placementRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB(); // ⬅️ Connect DB before starting server

// Register Routes
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/company', companyRoutes);
app.use('/api/internship', internshipRoutes);
app.use('/api/placement', placementRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

