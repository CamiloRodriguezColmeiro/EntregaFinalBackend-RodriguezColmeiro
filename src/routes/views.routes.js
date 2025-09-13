import { Router } from "express";
import Product from "../dao/models/Product.model.js";
import Cart from "../dao/models/Cart.model.js";


const router = Router();

router.get("/", async (req, res) => {
  const products = await Product.find().lean();
  res.render("home", { products });
});

router.get("/realtimeproducts", async (req, res) => {
  res.render("realTimeProducts");
});

router.get("/carts/:cid", async (req, res) => {
  const cart = await Cart.findById(req.params.cid).populate("products.product").lean();
  if (!cart) return res.status(404).send("Carrito no encontrado");
  res.render("cart", { cart });
});

export default router;