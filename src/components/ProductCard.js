import React from "react";
import PropTypes from "prop-types";

const ProductCard = ({ title, price, image, addToCart, productId }) => {
    return (
        <div className="product-card" key={productId}>
            {/* <img src={image} alt={title} className="product-image" /> */}
            <h3>{title}</h3>
            <p>${price}</p>
            <button onClick={() => addToCart({ title, price, image, id: productId })}>
                Add to Cart
            </button>
        </div>
    );
};

ProductCard.propTypes = {
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    addToCart: PropTypes.func.isRequired,
    productId: PropTypes.number.isRequired,
};

export default ProductCard;
