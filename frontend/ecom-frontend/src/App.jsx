import { useEffect, useState } from "react";

const API = "http://localhost:9999/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  const [auth, setAuth] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [categories, setCategories] = useState([]);

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    image: "",
  });

  const [products, setProducts] = useState([]);

  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    description: "",
    categoryId: "",
  });

  // Login/Register input
  const handleAuthChange = (e) => {
    setAuth({
      ...auth,
      [e.target.name]: e.target.value,
    });
  };

  // Login/Register
  const handleAuth = async (e) => {
    e.preventDefault();

    const url = isLogin ? `${API}/auth/login` : `${API}/auth/register`;

    const body = isLogin
      ? {
          email: auth.email,
          password: auth.password,
        }
      : {
          name: auth.name,
          email: auth.email,
          password: auth.password,
        };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (data.status) {
        if (isLogin) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          setMessage("Login successful");
        } else {
          setMessage("Register successful. Please login.");
          setIsLogin(true);
        }

        setAuth({
          name: "",
          email: "",
          password: "",
        });
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Server error");
    }
  };

  // Get categories
  const getCategories = async () => {
    try {
      const res = await fetch(`${API}/category/get`);
      const data = await res.json();

      if (data.status) {
        setCategories(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Category input
  const handleCategoryChange = (e) => {
    setCategoryForm({
      ...categoryForm,
      [e.target.name]: e.target.value,
    });
  };

  // Add category
  const addCategory = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API}/category/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify(categoryForm),
      });

      const data = await res.json();

      if (data.status) {
        setCategories([...categories, data.data]);

        setCategoryForm({
          name: "",
          image: "",
        });

        setMessage("Category added successfully");
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Server error");
    }
  };

  // Product input
  const handleProductChange = (e) => {
    setProductForm({
      ...productForm,
      [e.target.name]: e.target.value,
    });
  };

  // Add product
  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API}/category/new`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
        body: JSON.stringify({
          name: productForm.name,
          price: Number(productForm.price),
          description: productForm.description,
          categoryId: productForm.categoryId,
        }),
      });

      const data = await res.json();

      if (data.status) {
        setProducts([...products, data.data]);

        setProductForm({
          name: "",
          price: "",
          description: "",
          categoryId: "",
        });

        setMessage("Product added successfully");
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Server error");
    }
  };

  // Login/Register page
  if (!token) {
    return (
      <div>
        <h1>{isLogin ? "Login" : "Register"}</h1>

        <form onSubmit={handleAuth}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={auth.name}
              onChange={handleAuthChange}
            />
          )}

          <br />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={auth.email}
            onChange={handleAuthChange}
          />

          <br />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={auth.password}
            onChange={handleAuthChange}
          />

          <br />

          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>

        <p>{message}</p>

        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Create Account" : "Already have an account? Login"}
        </button>
      </div>
    );
  }

  // Main page after login
  return (
    <div>
      <h1>E-Commerce App</h1>

      <p>{message}</p>

      <h2>Add Category</h2>

      <form onSubmit={addCategory}>
        <input
          type="text"
          name="name"
          placeholder="Category name"
          value={categoryForm.name}
          onChange={handleCategoryChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={categoryForm.image}
          onChange={handleCategoryChange}
        />

        <button type="submit">Add Category</button>
      </form>

      <h3>Categories</h3>

      {categories.map((cat) => (
        <p key={cat._id}>{cat.name}</p>
      ))}

      <hr />

      <h2>Add Product</h2>

      <form onSubmit={addProduct}>
        <input
          type="text"
          name="name"
          placeholder="Product name"
          value={productForm.name}
          onChange={handleProductChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={productForm.price}
          onChange={handleProductChange}
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={productForm.description}
          onChange={handleProductChange}
        />

        <select
          name="categoryId"
          value={productForm.categoryId}
          onChange={handleProductChange}
        >
          <option value="">Select Category</option>

          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>

        <button type="submit">Add Product</button>
      </form>

      <hr />

      <h3>Products</h3>

      {products.map((prod) => (
        <div key={prod._id}>
          <h4>{prod.name}</h4>
          <p>₹{prod.price}</p>
          <p>{prod.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;