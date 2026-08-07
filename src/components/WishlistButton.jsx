import { useDispatch, useSelector } from "react-redux";

function WishlistButton({ product }) {
  const dispatch = useDispatch();

  const exists = useSelector((state) =>
    state.wishlist.wishlistItems.some(
      (item) => item.id === product.id
    )
  );

  const handleClick = () => {
    if (exists) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <button onClick={handleClick}>
      {exists ? "❤️" : "🤍"}
    </button>
  );
}

export default WishlistButton;