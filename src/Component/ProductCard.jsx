import Badge from "./Badge";
import Button from "./Button";

function ProductCard({
  name,
  price,
  image,
  category,
  onAddToCart,
  inCart,
  onSelect,
}) {
  return (
    <article className="card" onClick={onSelect}>
      <img className="card__image" src={image} alt={name} />

      <div className="card__content">
        <Badge text={category} />
        <h3 className="card__title">{name}</h3>
        <p className="card__price">₹{price}</p>
        <p className="card__desc">
          Simple {category.toLowerCase()} for an easy everyday look.
        </p>

        <div
          className="card__actions"
          onClick={(event) => event.stopPropagation()}
        >
          <Button
            label={inCart ? "Added ✓" : "Add to Cart"}
            onClick={onAddToCart}
            variant="primary"
            disabled={inCart}
          />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
