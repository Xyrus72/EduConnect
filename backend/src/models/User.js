const mongoose = require('mongoose'); // imports the Mongoose library
const bcrypt = require('bcryptjs'); //same kaj kore

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // accept more role values to match frontend: student, teacher, admin, editor, user
  role: { type: String, enum: ['admin', 'editor', 'user', 'student', 'teacher'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
}); //structure creating

userSchema.pre('save', async function (next) { //do something before saving a user
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
//Before saving a user, check if the password was changed.

//If not changed → just save the user.

//If changed → hash the password (make it secret).

//After hashing → continue saving the user.



userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema); //Creates a User model from the schema.
