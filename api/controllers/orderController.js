const mongoose = require("mongoose");
const Order = require("../../models/order");
const Product = require("../../models/product");

// GET all orders
exports.getAllOrders = (req, res) => {
  Order.find()
    .select("productId quantity _id")
    .populate("productId", "name")
    .exec()
    .then((docs) =>
      res.status(200).json({
        count: docs.length,
        orders: docs.map((doc) => ({
          _id: doc._id,
          product: doc.productId,
          quantity: doc.quantity,
          request: {
            type: "GET",
            url: "http://localhost:8000/orders/" + doc._id,
          },
        })),
      }),
    )
    .catch((err) => res.status(500).json({ error: err }));
};

// CREATE order
exports.createOrder = (req, res) => {
  const { productId, quantity } = req.body;

  if (!mongoose.Types.ObjectId.isValid(productId))
    return res.status(400).json({ message: "Invalid product ID" });

  Product.findById(productId)
    .then((product) => {
      if (!product)
        return res.status(404).json({ message: "Product not found" });

      const order = new Order({
        _id: new mongoose.Types.ObjectId(),
        productId,
        quantity,
      });

      return order.save();
    })
    .then((result) =>
      res.status(201).json({
        message: "Order stored successfully",
        createdOrder: result,
        request: {
          type: "GET",
          url: "http://localhost:8000/orders/" + result._id,
        },
      }),
    )
    .catch((err) => res.status(500).json({ error: err }));
};

// GET order by ID
exports.getOrderById = (req, res) => {
  Order.findById(req.params.orderId)
    .exec()
    .then((order) => {
      if (!order) return res.status(404).json({ message: "Order not found" });
      res.status(200).json({
        order,
        request: { type: "GET", url: "http://localhost:8000/orders" },
      });
    })
    .catch((err) => res.status(500).json({ error: err }));
};

// DELETE order
exports.deleteOrder = (req, res) => {
  const id = req.params.orderId;

  Order.deleteOne({ _id: id })
    .exec()
    .then((result) =>
      res.status(200).json({
        message: "Order deleted",
        result,
        request: {
          type: "POST",
          url: "http://localhost:8000/orders",
          body: { productId: "ID", quantity: "Number" },
        },
      }),
    )
    .catch((err) => res.status(500).json({ error: err }));
};

// UPDATE order
exports.updateOrder = (req, res) => {
  const id = req.params.orderId;
  const updateOps = {};

  for (const ops of req.body) {
    updateOps[ops.propName] = ops.value;
  }

  Order.updateOne({ _id: id }, { $set: updateOps })
    .exec()
    .then((result) => {
      res.status(200).json({
        message: "Order updated",
        result: result,
      });
    })
    .catch((err) => res.status(500).json({ error: err }));
};
