// Mongoose User model with unique email & username
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

const userSchema = new mongoose.Schema({
  fullname: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  passwordResetToken: { type: String, default: null },
  passwordResetExpires: { type: Date, default: null }
}, { timestamps: true });

// Hash password before saving (if changed)
userSchema.pre('save', async function () {
  // If password not changed, do nothing
  if (!this.isModified('password')) return;

  try {
    const hash = await bcrypt.hash(this.password, SALT_ROUNDS);
    this.password = hash;
  } catch (err) {
    // Let Mongoose handle the rejected promise / thrown error
    throw err;
  }
});

// Instance method to compare password
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);