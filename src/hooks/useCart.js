import { useState } from "react";

const useCart = () => {
    const [cart, setCart] = useState([]);

    // Add product to cart (POST)
    const addToCart = (product) => {
        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            // If product is already in cart, just update the quantity
            updateQuantity(product.id, existingProduct.quantity + 1);
        } else {
            // Add the product to the cart with initial quantity of 1
            setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
        }
    };

    // Update product quantity in cart (PUT)
    const updateQuantity = (productId, newQuantity) => {
        setCart(
            cart.map((item) =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    // Remove product from cart (DELETE)
    const removeFromCart = (productId) => {
        setCart(cart.filter((item) => item.id !== productId));
    };

    return { cart, addToCart, removeFromCart, updateQuantity };
};

export default useCart;
