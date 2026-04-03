require('dotenv').config();
const express = require('express');
const exportRoutes = require('./routes/exportRoutes');

const app = express();
app.use(express.json());

// Health API
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/exports', exportRoutes);

// Start server only if NOT in test
if (process.env.NODE_ENV !== 'test') {
  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

// Export app for testing
module.exports = app;