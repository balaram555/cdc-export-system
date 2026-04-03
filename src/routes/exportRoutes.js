const express = require('express');
const router = express.Router();

const {
  fullExport,
  incrementalExport,
  deltaExport
} = require('../services/exportService');

// FULL EXPORT
router.post('/full', (req, res) => {
  const consumerId = req.headers['x-consumer-id'];

  if (!consumerId) {
    return res.status(400).json({ error: "X-Consumer-ID required" });
  }

  setImmediate(() => {
    fullExport(consumerId);
  });

  res.status(202).json({
    status: "started",
    exportType: "full"
  });
});

// INCREMENTAL
router.post('/incremental', (req, res) => {
  const consumerId = req.headers['x-consumer-id'];

  if (!consumerId) {
    return res.status(400).json({ error: "X-Consumer-ID required" });
  }

  setImmediate(() => {
    incrementalExport(consumerId);
  });

  res.status(202).json({
    status: "started",
    exportType: "incremental"
  });
});

// DELTA
router.post('/delta', (req, res) => {
  const consumerId = req.headers['x-consumer-id'];

  if (!consumerId) {
    return res.status(400).json({ error: "X-Consumer-ID required" });
  }

  setImmediate(() => {
    deltaExport(consumerId);
  });

  res.status(202).json({
    status: "started",
    exportType: "delta"
  });
});

module.exports = router;