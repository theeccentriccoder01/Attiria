import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const handleImageClick = (imageUrl) => {
    navigate(`/products?imageUrl=${encodeURIComponent(imageUrl)}`);
  };
  
  const titleStyles = "text-6xl font-extrabold text-center my-10";
  const containerStyles = "grid gap-10 px-6 max-w-7xl mx-auto py-10";
  const imageContainerStyles = "w-full overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300";
  const imageStyles = "w-full h-full object-cover transition-transform duration-300 hover:scale-110";

  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-gray-50 to-blue-200">
      <h1 className={`${titleStyles} text-blue-800`}>
        Explore Attiria's Exclusive Collection
      </h1>
      <div className={`${containerStyles} md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`}>
        {[
          "https://nobero.com/cdn/shop/files/t-shirts_68004d61-294b-4156-967b-0a5a8638d3f1.jpg?v=1719231626",
          "https://nobero.com/cdn/shop/files/2_4.png?v=1719231678",
          "https://nobero.com/cdn/shop/files/8_22a87a7c-82fa-446e-93e1-af1f0f742eef.png?v=1697452265",
          "https://nobero.com/cdn/shop/files/9_74d1b95d-04db-4358-8406-05a744e0fd65.png?v=1697452265",
          "https://nobero.com/cdn/shop/files/10_ba94e30c-4d53-4814-9c8a-5bc14d131d6b.png?v=1697452265",
          "https://nobero.com/cdn/shop/files/SHOP_WOMEN_MEN_MOBILE_Vers._1.jpg?v=1716790197",
        ].map((src, index) => (
          <div key={index} className={imageContainerStyles}>
            <img
              src={src}
              alt={`Fashion image ${index + 1}`}
              className={imageStyles}
              onClick={() => handleImageClick(src)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
