import { Category } from "../models/category.js";

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const createCategory = await Category.create({ name });
    res.json({
      status: true,
      data: createCategory,
    });
  } catch (error) {
    res.json({
      message: `Error ${error.message}`,
    });
  }
};
