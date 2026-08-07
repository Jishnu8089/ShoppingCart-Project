import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProductById,
} from "../features/products/productThunk";

import {
  clearSelectedProduct,
} from "../features/products/productSlice";

function ProductDetails() {

  const { id } = useParams();

  const dispatch = useDispatch();

  const {
    selectedProduct,
    loading,
    error,
  } = useSelector((state) => state.products);

  useEffect(() => {

    dispatch(fetchProductById(id));

    return () => {
      dispatch(clearSelectedProduct());
    };

  }, [dispatch, id]);

  if (loading)
    return <h2>Loading...</h2>;

  if (error)
    return <h2>{error}</h2>;

  if (!selectedProduct)
    return null;

  return (
    <div>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
      />

      <h1>{selectedProduct.name}</h1>

      <p>{selectedProduct.description}</p>

      <h2>${selectedProduct.price}</h2>

    </div>
  );
}

export default ProductDetails;