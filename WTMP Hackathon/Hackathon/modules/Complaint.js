const mongoose = require('mongoose');
const ComplaintSchema = new mongoose.Schema({
  complaintId: String,
  studentId: String,
  roomId: String,
  category: String,        // e.g., Plumbing, Electricity, etc.
  description: String,
  status: { type: String, default: "Pending" },     // Pending/Resolved
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Complaint', ComplaintSchema);
