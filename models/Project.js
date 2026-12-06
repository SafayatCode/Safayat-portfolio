const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  status: { type: String, default: 'Completed' },
  tools: [String],
  link: String,
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Project', projectSchema);
