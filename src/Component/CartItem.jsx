import Button from "./Button";

function CartItem({
  name,
  price,
  quantity,
  maxQty,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <article className="cart-item">
      <div className="cart-item__info">
        <h3 className="cart-item__name">{name}</h3>
        <p className="cart-item__price">₹{price}</p>
      </div>

      <div className="cart-item__actions">
        <div className="cart-item__quantity">
          <Button label="−" onClick={onDecrease} variant="outline" />
          <span className="cart-item__number">{quantity}</span>
          <Button
            label="+"
            onClick={onIncrease}
            variant="outline"
            disabled={quantity >= maxQty}
          />
        </div>

        <p className="cart-item__subtotal">₹{price * quantity}</p>

        <Button label="Remove" onClick={onRemove} variant="danger" />
      </div>
    </article>
  );
}

export default CartItem;
