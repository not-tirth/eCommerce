import { Category } from "../models/category.js";

export const createCategory = async (req, res) => {
  try {
    const { name, image } = req.body;
    const createCategory = await Category.create({ name, image });
    res.status(201).json({
      status: true,
      data: createCategory,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `Error ${error.message}`,
    });
  }
};
export const getCategory = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({
      status: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: `Error ${error.message}`,
    });
  }
};
