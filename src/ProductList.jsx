
import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1593482892290-f54927ae2b30",
    category: "Indoor Plants",
  },
  {
    id: 2,
    name: "Monstera Plant",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b",
    category: "Indoor Plants",
  },
  {
    id: 3,
    name: "Peace Lily",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
    category: "Flowering Plants",
  },
  {
    id: 4,
    name: "Aloe Vera",
    price: 15,
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09",
    category: "Succulents",
  },
  {
    id: 5,
    name: "Rubber Plant",
    price: 30,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    category: "Indoor Plants",
  },
  {
    id: 6,
    name: "Areca Palm",
    price: 40,
    image:
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78",
    category: "Outdoor Plants",
  },
];

function ProductList({ addToCart }) {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);

    if (addToCart) {
      addToCart(product);
    }
  };

  return (
    <div className="product-list">
      <h1>Paradise Nursery</h1>
      <h2>Our Beautiful Plants</h2>

      <p>Bring nature and freshness into your home.</p>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>{product.category}</p>

            <h4>${product.price.toFixed(2)}</h4>

            <button
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Shopping Cart</h3>
        <p>Items in Cart: {cart.length}</p>
        <p>
          Total: $
          {cart
            .reduce((total, item) => total + item.price, 0)
            .toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default ProductList;
