const mongoose = require('mongoose');

const academicSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true,
    },
    subjects: {
      type: [String],
      required: true,
    },
    curriculum: {
      type: String,
      required: true,
    },
    teachers: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Academic', academicSchema);
