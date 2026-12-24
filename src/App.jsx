import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Laptop", price: 45000, emoji: "💻" },
  { id: 2, name: "Headphones", price: 1500, emoji: "🎧" },
  { id: 3, name: "Smartphone", price: 18000, emoji: "📱" },
  { id: 4, name: "Smart Watch", price: 2500, emoji: "⌚" },
  { id: 5, name: "Keyboard", price: 1200, emoji: "⌨️" },
  { id: 6, name: "Mouse", price: 600, emoji: "🖱️" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, amount) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const discountAmount = subtotal * discount / 100;
  const afterDiscount = subtotal - discountAmount;
  const gst = afterDiscount * 18 / 100;
  const grandTotal = afterDiscount + gst;

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();

    if (code === "SAVE10") {
      setDiscount(10);
      setMessage("10% discount applied!");
    } else if (code === "SAVE20") {
      setDiscount(20);
      setMessage("20% discount applied!");
    } else {
      setDiscount(0);
      setMessage("Invalid coupon code!");
    }
  };

  return (
    <div className="container">
      <header>
        <h1>🛍️ Online Shopping Cart</h1>
        <p>Shop your favourite products</p>
      </header>

      <h2>Product List</h2>

      <div className="products">
        {products.map(product => (
          <div className="product" key={product.id}>
            <div className="emoji">{product.emoji}</div>
            <h3>{product.name}</h3>
            <p>₹{product.price.toLocaleString("en-IN")}</p>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2>🛒 Shopping Cart ({cart.length} Items)</h2>

      <div className="cart">
        {cart.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item.id}>
              <div>
                <h3>{item.emoji} {item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")} × {item.quantity}</p>
              </div>

              <div className="quantity">
                <button onClick={() => updateQuantity(item.id, -1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>
                  +
                </button>
              </div>

              <button
                className="remove"
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="summary">
        <h2>Order Summary</h2>

        <div className="coupon">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={coupon}
            onChange={e => setCoupon(e.target.value)}
          />
          <button onClick={applyCoupon}>Apply</button>
        </div>

        {message && <p className="message">{message}</p>}

        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Discount ({discount}%): -₹{discountAmount.toFixed(2)}</p>
        <p>Amount after discount: ₹{afterDiscount.toFixed(2)}</p>
        <p>GST (18%): ₹{gst.toFixed(2)}</p>

        <h2 className="total">
          Grand Total: ₹{grandTotal.toFixed(2)}
        </h2>
      </div>

      <footer>
        © 2026 Online Shopping Cart | React Project
      </footer>
    </div>
  );
}

export default App;
