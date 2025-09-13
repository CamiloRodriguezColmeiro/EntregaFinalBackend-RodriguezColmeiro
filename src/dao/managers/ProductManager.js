import ProductModel from "../models/Product.model.js";

export default class ProductManager {
  constructor() {
    console.log("Trabajando con MongoDB Atlas - Products");
  }

  async getProducts() {
    try {
      return await ProductModel.find().lean();
    } catch (error) {
      throw new Error("Error al obtener productos: " + error.message);
    }
  }

  async getProductById(id) {
    try {
      return await ProductModel.findById(id).lean();
    } catch (error) {
      throw new Error("Error al obtener producto: " + error.message);
    }
  }

  async addProduct(product) {
    try {
      const {
        title,
        description,
        price,
        thumbnail,
        category,
        code,
        stock,
      } = product;

      const imagePath = thumbnail ?? "default.jpg";

      const newProduct = new ProductModel({
        title,
        description,
        price,
        thumbnail: imagePath,
        category,
        code,
        stock,
      });

      await newProduct.save();
      return newProduct;
    } catch (error) {
      throw new Error("Error al agregar producto: " + error.message);
    }
  }
  async updateProduct(id, updateData) {
    try {
      if (!updateData.thumbnail) {
        updateData.thumbnail = "default.jpg";
      }
      return await ProductModel.findByIdAndUpdate(id, updateData, {
        new: true,
      });
    } catch (error) {
      throw new Error("Error al actualizar producto: " + error.message);
    }
  }

  async deleteProduct(id) {
    try {
      return await ProductModel.findByIdAndDelete(id);
    } catch (error) {
      throw new Error("Error al eliminar producto: " + error.message);
    }
  }
}