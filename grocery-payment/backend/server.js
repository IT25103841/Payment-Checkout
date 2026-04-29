// ============================================================
// server.js - Main Express Backend Server
// Port: 3000
// ============================================================
const express      = require('express');
const cors         = require('cors');
const path         = require('path');
const cardRoutes   = require('./routes/cardRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

const app  = express();
const PORT = 3000;

// ---- Middleware ----
app.use(cors());                            // Allow frontend to call backend
app.use(express.json());                    // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ---- API Routes ----
app.use('/api/cards',    cardRoutes);
app.use('/api/payments', paymentRoutes);

// ---- Health Check ----
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Payment backend is running!', port: PORT });
});

// ---- Start Server ----
app.listen(PORT, () => {
    console.log('');
    console.log('========================================');
    console.log('  FreshMart Payment Backend Running!');
    console.log(`  URL: http://localhost:${PORT}`);
    console.log('========================================');
    console.log('  API Endpoints:');
    console.log(`  GET    http://localhost:${PORT}/api/cards`);
    console.log(`  POST   http://localhost:${PORT}/api/cards`);
    console.log(`  PUT    http://localhost:${PORT}/api/cards/:id`);
    console.log(`  DELETE http://localhost:${PORT}/api/cards/:id`);
    console.log(`  POST   http://localhost:${PORT}/api/payments/process`);
    console.log('========================================');
    console.log('');
});

module.exports = app;
