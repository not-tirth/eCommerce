import { Product } from "../models/product.js";

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, categoryId } = req.body;
    if (!name || !price || !description || !categoryId) {
      res.json({
        status: false,
        message: "field missing",
      });
    }
    const createProduct = await Product.create({
      name,
      price,
      description,
      categoryId,
    });
    res.json({
      status: true,
      message: "Product insert",
      data: createProduct,
    });
  } catch (error) {
    res.json({
      status: false,
      message: "Error in creation",
    });
  }
};
