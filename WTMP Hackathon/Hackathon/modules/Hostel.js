const mongoose = require('mongoose');
const HostelSchema = new mongoose.Schema({
  hostelId: String,
  name: String,
  type: String,         // "Boys" or "Girls"
  totalRooms: Number,
  address: String
});
module.exports = mongoose.model('Hostel', HostelSchema);
