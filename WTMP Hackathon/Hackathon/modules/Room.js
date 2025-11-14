const mongoose = require('mongoose');
const RoomSchema = new mongoose.Schema({
  roomId: String,
  hostelId: String,
  roomNumber: String,
  type: String,         // "Single", "Double", "Triple"
  capacity: Number,
  occupiedCount: { type: Number, default: 0 },
  status: { type: String, default: "Available" }    // "Available" or "Full"
});
module.exports = mongoose.model('Room', RoomSchema);
