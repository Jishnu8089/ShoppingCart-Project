import { useSelector, useDispatch } from "react-redux";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const cartItems = useSelector((state) => state.cart.cartItems)


  
  return (
    <article className="cartitem">
      <img src={item.image} alt={item.name} />

      <div className="cartitem-info">
        <p className="eyebrow">{item.category}</p>
        <h3>{item.name}</h3>
        <p className="price">${item.price.toFixed(2)}</p>
      </div>

      <div className="quantity-control" aria-label={`${item.name} quantity`}>
        <button type="button" onClick={() => onDecrease(item.id)} aria-label="Decrease quantity">
          -
        </button>
        <span>{item.quantity}</span>
        <button type="button" onClick={() => onIncrease(item.id)} aria-label="Increase quantity">
          +
        </button>
      </div>

      <p className="line-total">${(item.price * item.quantity).toFixed(2)}</p>

      <button type="button" className="remove-button" onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </article>
  );
}

export default CartItem;

