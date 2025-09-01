const mongoose = require("mongoose");
const { Schema } = mongoose;
const reviewSchema = new Schema(
  {
    rating: { type: Number, min: 0, max: 5 },
    comment: String,
    date: Date,
    reviewerName: String,
    reviewerEmail: String,
  },
  { _id: false }
);

const dimensionsSchema = new Schema(
  {
    width: Number,
    height: Number,
    depth: Number,
  },
  { _id: false }
);

const metaSchema = new Schema(
  {
    createdAt: Date,
    updatedAt: Date,
    barcode: String,
    qrCode: String,
  },
  { _id: false }
);

const productSchema = new Schema({
  title: { type: String, required: true, unique:true},
  description: { type: String, required: true },
  category: { type: String, required: true },
  price: {
    type: Number,
    min: [1, "Wrong min price"],
    max: [10000, "wrong max price"],
  },
  discountPercentage: {
    type: Number,
    min: [1, "Wrong min discount"],
    max: [99, "Wrong max discount"],
  },
  rating: {
    type: Number,
    max: [100, "wrong max rating"],
    default: 0,
  },
  stock: {
    type: Number,
    min: [0, "Wrong min stock"],
    default: 0,
  },
  tags: { type: [String], required: true },
  brand: { type: String, required: true },
  sku: { type: String, required: true },
  weight: { type: Number, required: true },
  dimensions: dimensionsSchema,
  // warrantyInformation: String,
  shippingInformation: String,
  availabilityStatus: {
    type: String,
    enum: ["In Stock", "Low Stock", "Out of Stock"],
  },
  reviews: [reviewSchema],
  returnPolicy: String,
  minimumOrderQuantity: Number,
  meta: metaSchema,
  images: [String],
  thumbnail: String,
  deleted: { type: Boolean, default: false },
});

const virtual = productSchema.virtual("id");
virtual.get(function () {
  return this._id;
});

productSchema.set("toJSON", { 
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret) {
    delete ret._id;
  },
});
exports.Product = mongoose.model("Product", productSchema);
