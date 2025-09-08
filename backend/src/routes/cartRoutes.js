import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
const router = express.Router();


router.get('/', protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');
  res.json(user.cart);
});


router.post('/', protect, async (req, res) => {
  try {
    const { cart } = req.body;
    const user = await User.findById(req.user._id);
    user.cart = cart;
    await user.save();
    const populated = await user.populate('cart.product');
    res.json(populated.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.post('/add', protect, async (req, res) => {
  try {
    const { productId, qty=1 } = req.body;
    const user = await User.findById(req.user._id);
    const idx = user.cart.findIndex(c => c.product.toString() === productId);
    if (idx > -1) {
      user.cart[idx].qty += qty;
    } else {
      user.cart.push({ product: productId, qty });
    }
    await user.save();
    const populated = await user.populate('cart.product');
    res.json(populated.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.post('/remove', protect, async (req, res) => {
  try {
    const { productId } = req.body;
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(c => c.product.toString() !== productId);
    await user.save();
    const populated = await user.populate('cart.product');
    res.json(populated.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
