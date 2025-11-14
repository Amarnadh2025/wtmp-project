const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: String,
  role: String, // 'student' or 'admin'
  email: String,
  password: String,
  studentId: String,
  contact: String,
  gender: String
});
module.exports = mongoose.model('User', UserSchema);
