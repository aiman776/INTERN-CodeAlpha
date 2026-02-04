const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  const { orderItems, totalPrice } = req.body;

  try {
    const order = new Order({
      user: req.user.userid,   // JWT payload se
      orderItems,
      totalPrice,
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userid })
      .populate('orderItems.product');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
