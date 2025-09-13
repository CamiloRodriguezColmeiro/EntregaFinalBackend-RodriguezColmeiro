import Cart from "../dao/models/Cart.model.js";
import Product from "../dao/models/Product.model.js";

export const createCart = async (req, res) => {
  try {
    const cart = await Cart.create({ products: [] });
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear carrito', details: error.message });
  }
};

export const getCartById = async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cid).populate("products.product");
    cart ? res.json(cart) : res.status(404).json({ error: "Carrito no encontrado" });
  } catch (error) {
    res.status(500).json({ error: "Error al buscar carrito", details: error.message });
  }
};

export const addProductToCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await Cart.findById(cid);

    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    const item = cart.products.find(p => p.product.toString() === pid);

    if (item) {
      item.quantity++;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar producto al carrito', details: error.message });
  }
};

export const deleteProductFromCart = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const cart = await Cart.findById(cid);

    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    cart.products = cart.products.filter(p => p.product.toString() !== pid);
    await cart.save();

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar producto del carrito", details: error.message });
  }
};

export const updateCart = async (req, res) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;

    const cart = await Cart.findByIdAndUpdate(cid, { products }, { new: true });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar carrito", details: error.message });
  }
};

export const updateProductQuantity = async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findById(cid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    const item = cart.products.find(p => p.product.toString() === pid);
    if (item) {
      item.quantity = quantity;
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar cantidad", details: error.message });
  }
};


export const clearCart = async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findByIdAndUpdate(cid, { products: [] }, { new: true });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Error al vaciar carrito", details: error.message });
  }
};

export const purchaseCart = async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid).populate("products.product");

    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

    let total = 0;
    const notProcessed = [];

    for (const item of cart.products) {
      const product = await Product.findById(item.product._id);

      if (product.stock >= item.quantity) {
        product.stock -= item.quantity;
        await product.save();
        total += product.price * item.quantity;
      } else {
        notProcessed.push({
          product: product.title,
          reason: "Stock insuficiente"
        });
      }
    }

    cart.products = [];
    await cart.save();

    res.json({
      message: "Compra realizada con éxito",
      total,
      notProcessed
    });
  } catch (error) {
    res.status(500).json({ error: "Error al procesar compra", details: error.message });
  }
};