const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  name: String,
  category: String, // e.g. "Vegetables", "Fruits"
  quantity: Number, // in kg
  expiryDate: Date,
  location: {
    city: String,
    coordinates: [Number], // [lat, lng]
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Listing", listingSchema);
