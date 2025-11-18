import { useState } from "react";
import HomePage from "./components/HomePage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import ProductListing from "./components/ProductListing";
import NavBar from "./components/NavBar";
import CartPage from "./components/CartPage";
import WishlistPage from "./components/WishlistPage";
import ProductDetails from "./components/ProductDetails";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct"; // Add this import

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find((item) => item.id === product.id);
      if (existingItem) {
        return previousItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...previousItems, { ...product, quantity: 1 }];
      }
    });
  };

  const toggleWishlist = (product) => {
    setWishlist((previousWishlist) => {
      const isInWishlist = previousWishlist.find((item) => item.id === product.id);
      if (isInWishlist) {
        return previousWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...previousWishlist, product];
      }
    });
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <Router>
      <NavBar cartItemCount={cartItemCount} wishlistCount={wishlistCount} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/products"
          element={
            <ProductListing
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          }
        />
        <Route path="/products/:id" element={<ProductDetails addToCart={addToCart} />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} /> {/* Add this route */}
        <Route path="/cart" element={<CartPage cartItems={cartItems} />} />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
