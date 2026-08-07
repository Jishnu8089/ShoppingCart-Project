const CART_STORAGE_KEY = "shopping_cart";

export const loadCart = () => {
  try {
    const data = localStorage.getItem(CART_STORAGE_KEY);

    if (!data) {
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to load cart:", error);
    return null;
  }
};

export const saveCart = (cartState) => {
  try {
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify(cartState)
    );
  } catch (error) {
    console.error("Failed to save cart:", error);
  }
};

export const clearCartStorage = () => {
  localStorage.removeItem(CART_STORAGE_KEY);
};