// cartmodel.js
const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
  items: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product", 
      required: true
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1
    }
  }],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Cart", productSchema);