const pool = require('../db');
const writeCSV = require('../utils/csvWriter');
const { randomUUID } = require('crypto');

async function fullExport(consumerId) {
  const client = await pool.connect();
  const jobId = randomUUID();

  try {
    const result = await client.query(
      `SELECT * FROM users WHERE is_deleted = false`
    );

    const filename = `output/full_${consumerId}_${Date.now()}.csv`;

    await writeCSV(filename, result.rows);

    return { jobId, filename };

  } finally {
    client.release();
  }
}

async function incrementalExport(consumerId) {
  return {};
}

async function deltaExport(consumerId) {
  return {};
}

module.exports = {
  fullExport,
  incrementalExport,
  deltaExport
};