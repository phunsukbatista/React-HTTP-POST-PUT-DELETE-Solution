import React from "react";
import PropTypes from "prop-types";

const CartItem = ({ product, removeFromCart, updateQuantity }) => {
    return (
        <div className="cart-item" key={product.id}>
            {/* <img src={product.image} alt={product.title} className="product-image" /> */}
            <div>
                <h3>{product.title}</h3>
                <p>${product.price}</p>
                <p>Quantity: {product.quantity}</p>
                <button onClick={() => updateQuantity(product.id, product.quantity + 1)}>
                    Increase Quantity
                </button>
                <button
                    onClick={() =>
                        updateQuantity(product.id, product.quantity > 1 ? product.quantity - 1 : 1)
                    }
                >
                    Decrease Quantity
                </button>
                <button onClick={() => removeFromCart(product.id)}>Remove from Cart</button>
            </div>
        </div>
    );
};

CartItem.propTypes = {
    product: PropTypes.object.isRequired,
    removeFromCart: PropTypes.func.isRequired,
    updateQuantity: PropTypes.func.isRequired,
};

export default CartItem;
