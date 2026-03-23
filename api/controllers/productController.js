const mongoose = require("mongoose");
const Product = require("../../models/product");

// GET all products
exports.getAllProducts = (req, res) => {
  Product.find()
    .select("name price _id productImage")
    .exec()
    .then((docs) => {
      res.status(200).json({
        count: docs.length,
        products: docs.map((doc) => ({
          name: doc.name,
          price: doc.price,
          productImage: doc.productImage,
          _id: doc._id,
          request: {
            type: "GET",
            url: "http://localhost:8000/products/" + doc._id,
          },
        })),
      });
    })
    .catch((err) => res.status(500).json({ error: err }));
};

// CREATE product
exports.createProduct = (req, res) => {
  const product = new Product({
    _id: new mongoose.Types.ObjectId(),
    name: req.body.name,
    price: req.body.price,
    productImage: req.file
      ? req.protocol + "://" + req.get("host") + "/uploads/" + req.file.filename
      : null,
  });

  product
    .save()
    .then((result) =>
      res.status(201).json({
        message: "Product created successfully",
        createdProduct: result,
      })
    )
    .catch((err) => res.status(500).json({ error: err }));
};

// GET single product
exports.getProductById = (req, res) => {
  const id = req.params.productId;

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid Product ID" });

  Product.findById(id)
    .select("name price _id productImage")
    .exec()
    .then((doc) => {
      if (doc) res.status(200).json(doc);
      else res.status(404).json({ message: "No valid entry found" });
    })
    .catch((err) => res.status(500).json({ error: err }));
};

// UPDATE product
exports.updateProduct = (req, res) => {
  const id = req.params.productId;
  const updateOps = {};

  for (const ops of req.body) updateOps[ops.propName] = ops.value;

  Product.updateOne({ _id: id }, { $set: updateOps })
    .exec()
    .then((result) =>
      res.status(200).json({ message: "Product updated", result })
    )
    .catch((err) => res.status(500).json({ error: err }));
};

// DELETE product
exports.deleteProduct = (req, res) => {
  const id = req.params.productId;

  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid Product ID" });

  Product.deleteOne({ _id: id })
    .exec()
    .then(() => res.status(200).json({ message: "Product deleted" }))
    .catch((err) => res.status(500).json({ error: err }));
};