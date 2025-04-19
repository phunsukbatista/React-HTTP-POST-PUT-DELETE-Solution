import React from "react";
import CartItem from "./CartItem";

const Cart = ({ cart, removeFromCart, updateQuantity }) => {
    return (
        <div>
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                cart.map((product) => (
                    <CartItem
                        key={product.id}
                        product={product}
                        removeFromCart={removeFromCart}
                        updateQuantity={updateQuantity}
                    />
                ))
            )}
        </div>
    );
};

export default Cart;
