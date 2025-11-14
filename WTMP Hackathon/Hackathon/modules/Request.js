const mongoose = require('mongoose');
const RequestSchema = new mongoose.Schema({
  requestId: String,
  studentId: String,
  hostelId: String,
  roomId: { type: String, default: null },          // Assigned when approved
  status: { type: String, default: "Pending" },     // Pending/Approved/Rejected
  requestDate: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Request', RequestSchema);
