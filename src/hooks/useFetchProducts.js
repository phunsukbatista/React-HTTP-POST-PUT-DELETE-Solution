import { useState, useEffect } from "react";
import axios from "axios";

const useFetchProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true; // flag to check if the component is mounted

        axios
            .get("https://fakestoreapi.com/products")
            .then((response) => {
                if (isMounted) {
                    setProducts(response.data);
                    setLoading(false);
                }
            })
            .catch((error) => {
                if (isMounted) {
                    setError(error);
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false; // cleanup the flag on component unmount
        };
    }, []);

    return { products, loading, error };
};

export default useFetchProducts;
