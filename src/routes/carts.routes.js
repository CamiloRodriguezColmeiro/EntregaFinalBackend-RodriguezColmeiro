import { Router } from 'express';
import {
  createCart,
  getCartById,
  addProductToCart,
  deleteProductFromCart,
  updateCart,
  updateProductQuantity,
  clearCart
} from '../controllers/carts.controller.js';
import { purchaseCart } from '../controllers/carts.controller.js';

const router = Router();

router.post('/', createCart);
router.get('/:cid', getCartById);
router.post('/:cid/product/:pid', addProductToCart);
router.delete("/:cid/product/:pid", deleteProductFromCart);
router.put("/:cid", updateCart);
router.put("/:cid/product/:pid", updateProductQuantity);
router.delete("/:cid", clearCart);
router.post('/:cid/purchase', purchaseCart);

export default router;