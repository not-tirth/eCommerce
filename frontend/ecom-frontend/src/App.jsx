import { useEffect, useState } from "react";

const API = "http://localhost:9999/api";

function App() {
  const token = localStorage.getItem("token");

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  // Category
  const [categoryName, setCategoryName] = useState("");
  const [categoryImage, setCategoryImage] = useState("");

  // Product
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // Get categories
  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    const res = await fetch(`${API}/category/get`);
    const data = await res.json();

    if (data.status) {
      setCategories(data.data);
    }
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
      body: JSON.stringify({
        name: categoryName,
        image: categoryImage,
      }),
    });

    const data = await res.json();

    console.log(data);

    if (data.status) {
      setCategories([...categories, data.data]);

      setCategoryName("");
      setCategoryImage("");
    }
  };

  // Add product
  const addProduct = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API}/product/new`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token,
      },
      body: JSON.stringify({
        name: name,
        price: Number(price),
        description: description,
        categoryId: categoryId,
      }),
    });

    const data = await res.json();

    console.log(data);

    if (data.status) {
      setProducts([...products, data.data]);

      setName("");
      setPrice("");
      setDescription("");
      setCategoryId("");
    }
  };

  return (
    <div>
      {/* CATEGORY */}

      <h2>Add Category</h2>

      <form onSubmit={addCategory}>
        <input
          type="text"
          placeholder="Category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL"
          value={categoryImage}
          onChange={(e) => setCategoryImage(e.target.value)}
        />

        <button type="submit">Add Category</button>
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
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Select Category</option>

          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>

        <button type="submit">Add Product</button>
      </form>

      <h3>Products</h3>

      {products.map((product) => (
        <div key={product._id}>
          <h4>{product.name}</h4>
          <p>Price: ₹{product.price}</p>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
