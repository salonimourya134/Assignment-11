import Badge from "./Badge";
import Button from "./Button";
import EmptyState from "./EmptyState";
import CartItem from "./CartItem";

const MAX_QTY = 10;

function Cart({ cartItems, onIncrease, onDecrease, onRemove, onClear }) {
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <section className="cart" id="cart">
      <div className="cart__header">
        <h2 className="cart__title">Cart</h2>
        {totalItems > 0 && <Badge text={totalItems} color="count" />}
      </div>

      {cartItems.length === 0 ? (
        <EmptyState message="Your cart is empty" />
      ) : (
        <>
          <div className="cart__items">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                name={item.name}
                price={item.price}
                quantity={item.quantity}
                maxQty={MAX_QTY}
                onIncrease={() => onIncrease(item.id)}
                onDecrease={() => onDecrease(item.id)}
                onRemove={() => onRemove(item.id)}
              />
            ))}
          </div>

          <div className="cart__footer">
            <p className="cart__total">Total: ₹{totalPrice}</p>
            <Button label="Clear Cart" onClick={onClear} variant="danger" />
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
