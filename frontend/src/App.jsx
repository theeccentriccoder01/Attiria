import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Categories from "./components/Categories.jsx";
import Products from "./components/Products.jsx";
import ProductDetails from "./components/ProductDetails.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Categories />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:url" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
};

export default App;
