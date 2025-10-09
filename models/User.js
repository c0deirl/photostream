const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  isAdmin: {
    type: Boolean,
    default: false
  }
});

UserSchema.virtual('avatar').get(function() {
  let image = `${process.env.BASE_URL || 'http://localhost:5000'}/uploads/avatar-default.png`;
  if (this.avatar) {
    image = `${process.env.BASE_URL || 'http://localhost:5000'}/uploads/${this.avatar}`;
  }
  return image;
});

module.exports = mongoose.model('user', UserSchema);