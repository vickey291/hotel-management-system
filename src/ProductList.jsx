
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    price: 25,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b30",
    description: "A beautiful indoor plant that adds freshness to your home."
  },
  {
    id: 2,
    name: "Monstera",
    price: 35,
    category: "Indoor Plants",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b",
    description: "A tropical plant with attractive green leaves."
  },
  {
    id: 3,
    name: "Peace Lily",
    price: 20,
    category: "Flowering Plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
    description: "An elegant flowering plant for indoor spaces."
  },
  {
    id: 4,
    name: "Aloe Vera",
    price: 15,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09",
    description: "A popular succulent that is easy to care for."
  },
  {
    id: 5,
    name: "Rubber Plant",
    price: 30,
    category: "Indoor Plants",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    description: "A stylish green plant for home decoration."
  },
  {
    id: 6,
    name: "Areca Palm",
    price: 40,
    category: "Outdoor Plants",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78",
    description: "A tropical palm that brings a natural look."
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="product-list">

      <header className="product-header">
        <h1>Paradise Nursery</h1>
        <h2>Our Beautiful Plants</h2>

        <p>
          Discover beautiful plants and bring nature
          into your home.
        </p>

        <h3>Shopping Cart: {totalItems} Items</h3>
      </header>

      <div className="product-grid">

        {products.map((product) => {
          const isAdded = cartItems.some(
            (item) => item.id === product.id
          );

          return (
            <div className="product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <div className="product-info">

                <h3>{product.name}</h3>

                <p>{product.category}</p>

                <p>{product.description}</p>

                <h4>
                  ${product.price.toFixed(2)}
                </h4>

                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={isAdded}
                >
                  {isAdded ? "Added to Cart" : "Add to Cart"}
                </button>

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}

export default ProductList;
