import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, addToCart }) => {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id} // Set a unique key using product id
                    title={product.title}
                    price={product.price}
                    image={product.image}
                    addToCart={addToCart}
                    productId={product.id} // Pass id to ProductCard for key management
                />
            ))}
        </div>
    );
};

export default ProductList;
