import { Product } from "../models/product.js";

export const createProduct = async (req, res) => {
  try {
    const { name, price, description, categoryId } = req.body;

    if (!name || !price || !description || !categoryId) {
      return res.status(400).json({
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

    res.status(201).json({
      status: true,
      message: "Product insert",
      data: createProduct,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `Error in creation: ${error.message}`,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.query;

    const findProductById = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!findProductById) {
      return res.status(404).json({
        status: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      status: true,
      message: `Product id ${id} got updated`,
      data: findProductById,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `Error in updateProduct: ${error.message}`,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.query;

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        status: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      status: true,
      message: "Product deleted",
      data: deleted,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `Error in delete: ${error.message}`,
    });
  }
};
