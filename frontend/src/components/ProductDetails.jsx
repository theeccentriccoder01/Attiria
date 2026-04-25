import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProductDetailsPage = () => {
  const { url } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/products/");
        const decodedUrl = decodeURIComponent(url);
        const foundProduct = response.data.find(
          (product) => product.url === decodedUrl
        );
        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError("Product not found.");
        }
      } catch (err) {
        setError("Error fetching product data.");
        console.error("Error fetching product data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [url]);
  const formatDescription = (description) => {
    const attributes = ["Material", "Neck", "Sleeves", "Features", "Origin", "Wash Care"];
    let formattedDescription = description;
    attributes.forEach((attr) => {
      formattedDescription = formattedDescription.replace(
        new RegExp(attr, "g"),
        `<span class="font-bold">${attr}</span>`
      );
    });
    return formattedDescription.split("\n").map((line, index) => (
      <p key={index} dangerouslySetInnerHTML={{ __html: line }} />
    ));
  };

  if (loading)
    return (
      <p className="text-center text-gray-500">Loading product details...</p>
    );
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="bg-gradient-to-r from-cyan-50 to-blue-200 min-h-screen py-12 px-4 flex items-center justify-center">
      {product && (
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden transition duration-500 ease-in-out transform hover:-translate-y-1 hover:scale-101">
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-80 object-cover"
          />
          <div className="p-8">
            <h1 className="text-4xl font-bold text-indigo-800 mb-3">
              {product.title}
            </h1>
            <div className="flex justify-between items-center mb-4">
              <p className="text-xl text-indigo-600">Price: ₹{product.price}</p>
              <p className="text-xl text-indigo-600">MRP: ₹{product.mrp}</p>
            </div>
            <div className="text-lg text-gray-700 space-y-2">
              {formatDescription(product.description)}
            </div>
            <p className="text-lg text-gray-700">
              Sale: {product.last_7_day_sale} units last week
            </p>

            {/* Display color and size options creatively */}
            {product.available_skus.length > 0 && (
              <div className="mt-6">
                <h2 className="text-2xl font-semibold text-indigo-800 mb-4">
                  Available Options:
                </h2>
                {product.available_skus.map((sku, index) => (
                  <div key={index} className="mb-4">
                    <p className="text-lg font-semibold text-indigo-800">
                      Color: {sku.color}
                    </p>
                    <div className="flex gap-2 items-center">
                      <p className="text-lg font-semibold text-indigo-800">
                        Sizes:
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {sku.size.map((size, idx) => (
                          <li key={idx} className="text-lg bg-blue-100 rounded-full px-3 py-1">
                            {size}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
