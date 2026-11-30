const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please enter service title'],
    },
    category: {
      type: String,
      required: [true, 'Please enter service category'],
    },
    description: {
      type: String,
      required: [true, 'Please enter service description'],
    },
    price: {
      type: Number,
      required: [true, 'Please enter service price'],
    },
    image: {
      type: String,
      default: 'https://placeholder.com',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
