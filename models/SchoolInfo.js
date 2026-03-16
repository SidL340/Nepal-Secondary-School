const mongoose = require('mongoose');

const SchoolInfoSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Nepal Secondary School'
  },
  address: {
    type: String,
    default: 'Bishrampur Brindaban 02 Rautahat Nepal'
  },
  phone: String,
  email: String,
  description: String,
  mission: String,
  vision: String,
  principalMessage: String,
  establishedYear: String,
  logo: String,
  images: [{
    type: String
  }],
  socialLinks: {
    facebook: String,
    twitter: String,
    instagram: String,
    youtube: String
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SchoolInfo', SchoolInfoSchema);
