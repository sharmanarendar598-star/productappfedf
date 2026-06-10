import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  createContext,
} from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useParams,
  Outlet,
} from "react-router-dom";

/* ===========================
   CONTEXT API
=========================== */

const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart"));

    if (saved) {
      setCart(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
}

/* ===========================
   NAVBAR
=========================== */

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <h2>🛒 Sharma Mall</h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

/* ===========================
   CONTROLLED FORM
=========================== */

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function submitForm(e) {
    e.preventDefault();

    if (name.length < 3) {
      setError("Name should be at least 3 characters");
      return;
    }

    setError("");
    alert("Form Submitted");
  }

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <form onSubmit={submitForm}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Submit</button>

        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

/* ===========================
   UNCONTROLLED COMPONENT
=========================== */

function SearchBar() {
  const inputRef = useRef();

  function handleSearch() {
    alert(`Searching: ${inputRef.current.value}`);
  }

  return (
    <div className="search">
      <input ref={inputRef} placeholder="Search Product" />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

/* ===========================
   DUMB COMPONENT
=========================== */

function ProductPresenter({ products }) {
  const { cart, setCart } = useContext(CartContext);

  return (
    <div className="grid">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.name} />

          <h3>{product.name}</h3>

          <p>{product.price}</p>

          <Link to={`/product/${product.id}`}>
            <button>View</button>
          </Link>

          <button
            onClick={() =>
              setCart([...cart, product])
            }
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  );
}

/* ===========================
   SMART COMPONENT
=========================== */

function ProductContainer() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts([
      {
        id: 1,
        name: "Laptop",
        price: "₹50000",
        image:
          "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      },
      {
        id: 2,
        name: "Smartphone",
        price: "₹25000",
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      },
      {
        id: 3,
        name: "Headphones",
        price: "₹3000",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      },
      {
        id: 4,
        name: "Shoes",
        price: "₹4000",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      },
    ]);
  }, []);

  return <ProductPresenter products={products} />;
}

/* ===========================
   HOME
=========================== */

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Welcome to Sharma Mall</h1>
        <p>Your One Stop Shopping Destination</p>
      </section>

      <SearchBar />

      <ProductContainer />
    </div>
  );
}

/* ===========================
   PRODUCTS PAGE
=========================== */

function Products() {
  return (
    <div className="page">
      <h1>All Products</h1>
      <ProductContainer />
    </div>
  );
}

/* ===========================
   DYNAMIC ROUTE
=========================== */

function ProductDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h1>Product Details</h1>
      <h2>Product ID: {id}</h2>
    </div>
  );
}

/* ===========================
   CART PAGE
=========================== */

function CartPage() {
  const { cart } = useContext(CartContext);

  return (
    <div className="page">
      <h1>Cart</h1>

      {cart.map((item, index) => (
        <div key={index}>
          {item.name} - {item.price}
        </div>
      ))}
    </div>
  );
}

/* ===========================
   PROTECTED ROUTE
=========================== */

function ProtectedRoute({ children }) {
  const isLoggedIn =
    localStorage.getItem("user");

  return isLoggedIn ? (
    children
  ) : (
    <Navigate to="/" />
  );
}

/* ===========================
   NESTED ROUTING
=========================== */

function Orders() {
  return <h2>Orders Page</h2>;
}

function Admin() {
  return (
    <div className="page">
      <h1>Admin Dashboard</h1>

      <Link to="orders">
        <button>Orders</button>
      </Link>

      <Outlet />
    </div>
  );
}

/* ===========================
   MAIN APP
=========================== */

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/cart"
            element={<CartPage />}
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          >
            <Route
              path="orders"
              element={<Orders />}
            />
          </Route>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;