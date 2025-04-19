import React from "react";
import useFetchProducts from "./hooks/useFetchProducts";
import useCart from "./hooks/useCart";
import ProductList from "./components/ProductList";
import LoadingSpinner from "./components/LoadingSpinner";
import Cart from "./components/Cart";

const App = () => {
  const { products, loading, error } = useFetchProducts();
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div>Error fetching products: {error.message}</div>;
  }

  return (
    <div>
      <h1>Product Inventory</h1>
      <ProductList products={products} addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />
    </div>
  );
};

export default App;
