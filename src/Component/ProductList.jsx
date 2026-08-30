import EmptyState from "./EmptyState";
import ProductCard from "./ProductCard";

function ProductList({ products, cartItems, onAddToCart, onSelect }) {
  if (products.length === 0) {
    return <EmptyState message="No products found" />;
  }

  return (
    <div className="products__grid">
      {products.map((product) => {
        const inCart = cartItems.some((item) => item.id === product.id);

        return (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            category={product.category}
            inCart={inCart}
            onAddToCart={() => onAddToCart(product)}
            onSelect={() => onSelect(product)}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
