import { useEffect, useState } from "react";

const API = "http://localhost:9999/api";

function App() {
  const token = localStorage.getItem("token");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [category, setCategory] = useState({
    name: "",
    image: "",
  });

  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
  });

  // Get all categories
  const getCategories = async () => {
    const res = await fetch(`${API}/category/get`);
    const data = await res.json();

    if (data.status) {
      setCategories(data.data);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Common input handler
  const handleCategoryChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleProductChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  // Add category
  const addCategory = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API}/category/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify(category),
    });

    const data = await res.json();

    if (data.status) {
      setCategories([...categories, data.data]);

      setCategory({
        name: "",
        image: "",
      });

      setMessage("Category added successfully");
    } else {
      setMessage(data.message);
    }
  };

  // Add product
  const addProduct = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API}/category/new`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify({
        ...product,
        price: Number(product.price),
      }),
    });

    const data = await res.json();

    if (data.status) {
      setProducts([...products, data.data]);

      setProduct({
        name: "",
        price: "",
        description: "",
        categoryId: "",
      });

      setMessage("Product added successfully");
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div>
      {/* CATEGORY */}
      <h2>Add Category</h2>

      <form onSubmit={addCategory}>
        <input
          name="name"
          placeholder="Category name"
          value={category.name}
          onChange={handleCategoryChange}
        />

        <input
          name="image"
          placeholder="Image URL"
          value={category.image}
          onChange={handleCategoryChange}
        />

        <button>Add Category</button>
      </form>

      <h3>Categories</h3>

      {categories.map((category) => (
        <p key={category._id}>{category.name}</p>
      ))}

      <hr />

      {/* PRODUCT */}
      <h2>Add Product</h2>

      <form onSubmit={addProduct}>
        <input
          name="name"
          placeholder="Product name"
          value={product.name}
          onChange={handleProductChange}
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={handleProductChange}
        />

        <input
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleProductChange}
        />

        <select
          name="categoryId"
          value={product.categoryId}
          onChange={handleProductChange}
        >
          <option value="">Select Category</option>

          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <button>Add Product</button>
      </form>

     

      {/* PRODUCTS */}
      <h3>Products</h3>

      {products.map((product) => (
        <div key={product._id}>
          <h4>{product.name}</h4>
          <p>₹{product.price}</p>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
