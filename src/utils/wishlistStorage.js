const KEY = "wishlist";

export const loadWishlist = () => {
  const data = localStorage.getItem(KEY);

  return data ? JSON.parse(data) : [];
};

export const saveWishlist = (wishlist) => {
  localStorage.setItem(KEY, JSON.stringify(wishlist));
};