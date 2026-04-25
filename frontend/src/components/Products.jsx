import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const imageUrl = queryParams.get("imageUrl");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/products/");
        setProducts(response.data);
      } catch (err) {
        setError("Error fetching products data.");
        console.error("Error fetching products data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (products.length > 0 && imageUrl) {
      const filtered = products.filter(
        (product) => product.category_image_url === imageUrl
      );
      setFilteredProducts(filtered);
    }
  }, [products, imageUrl]);

  if (loading)
    return <p className="text-center text-gray-500">Loading products...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-200 min-h-screen py-12 px-4">
      <h1 className="text-4xl font-bold text-center text-indigo-800 mb-8">
        Featured Products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.url}
              className="bg-white border-2 border-gray-200 rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition-shadow duration-300 ease-in-out"
            >
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {product.title}
              </h2>
              <p className="text-lg text-gray-700 mb-3">Price: ₹{product.price}</p>
              <Link
                to={`/product/${encodeURIComponent(product.url)}`}
                className="text-indigo-600 hover:text-indigo-800 transition-colors duration-300"
              >
                View Details
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-xl text-gray-600">
            No products found for this image.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
