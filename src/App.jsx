import { useState } from "react";
import Navbar from "./Component/Navbar";
import ProductDescription from "./Component/ProductDescription";
import ProductList from "./Component/ProductList";
import Cart from "./Component/Cart";
import Button from "./Component/Button";
import Badge from "./Component/Badge";
import SearchBar from "./Component/SearchBar";
import { products } from "./data/products";
import "./App.css";

const MAX_QTY = 10;

function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  function updateCart(newCart) {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }

  function handleAddToCart(product) {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      if (existingItem.quantity >= MAX_QTY) return;

      const newCart = cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

      updateCart(newCart);
      return;
    }

    updateCart([...cartItems, { ...product, quantity: 1 }]);
  }

  function handleIncrease(id) {
    const newCart = cartItems.map((item) =>
      item.id === id && item.quantity < MAX_QTY
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );

    updateCart(newCart);
  }

  function handleDecrease(id) {
    const item = cartItems.find((cartItem) => cartItem.id === id);

    if (!item) return;

    if (item.quantity === 1) {
      handleRemove(id);
      return;
    }

    const newCart = cartItems.map((cartItem) =>
      cartItem.id === id
        ? { ...cartItem, quantity: cartItem.quantity - 1 }
        : cartItem,
    );

    updateCart(newCart);
  }

  function handleRemove(id) {
    updateCart(cartItems.filter((item) => item.id !== id));
  }

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
  }

  function clearCart() {
    updateCart([]);
  }

  function handleProductClick(product) {
    setSelectedProduct(product);
    document.querySelector(".details")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price;
      if (sortOrder === "high") return b.price - a.price;
      return 0;
    });

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="app" id="home">
      <Navbar totalItems={totalItems} />

      <main className="main">
        <ProductDescription />

        <section className="products" id="products">
          <div className="products__top">
            <div className="products__heading">
              <h2 className="products__title">All Products</h2>
            </div>

            <div className="products__controls">
              <SearchBar value={searchTerm} onChange={handleSearchChange} />

              <label className="sort">
                <span className="sort__label">Sort</span>
                <select
                  className="sort__select"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                >
                  <option value="">Default</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <ProductList
            products={filteredProducts}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onSelect={handleProductClick}
          />
        </section>

        {selectedProduct && (
          <section className="details">
            <img
              className="details__image"
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="details__content">
              <Badge text={selectedProduct.category} />
              <h2 className="details__title">{selectedProduct.name}</h2>
              <p className="details__price">₹{selectedProduct.price}</p>
              <p className="details__desc">
                A simple {selectedProduct.category.toLowerCase()} piece
                selected for an easy everyday style.
              </p>

              <div className="details__actions">
                <Button
                  label="Add to Cart"
                  onClick={() => handleAddToCart(selectedProduct)}
                  variant="primary"
                />
                <Button
                  label="Close"
                  onClick={() => setSelectedProduct(null)}
                  variant="outline"
                />
              </div>
            </div>
          </section>
        )}

        <Cart
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
          onClear={clearCart}
        />
      </main>
    </div>
  );
}

export default App;
