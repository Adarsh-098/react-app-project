import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";

function App() {
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "A powerful laptop for everyday work.",
      price: 55000,
    },
    {
      id: 2,
      name: "Smartphone",
      description: "A modern smartphone with useful features.",
      price: 25000,
    },
    {
      id: 3,
      name: "Headphones",
      description: "Comfortable headphones with clear sound.",
      price: 3000,
    },
  ];

  const addToCart = (product) => {
    setCart((currentCart) => [...currentCart, product]);
  };

  return (
    <div className="app">
      <Header title="My Product Store" />

      <div className="cart">
        🛒 Cart Items: {cart.length}
      </div>

      <ProductList
        products={products}
        onAddToCart={addToCart}
      />
    </div>
  );
}

export default App;