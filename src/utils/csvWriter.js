const createCsvWriter = require('csv-writer').createObjectCsvWriter;

function writeCSV(filePath, data) {
  const csvWriter = createCsvWriter({
    path: filePath,
    header: Object.keys(data[0]).map(key => ({ id: key, title: key }))
  });

  return csvWriter.writeRecords(data);
}

module.exports = writeCSV;