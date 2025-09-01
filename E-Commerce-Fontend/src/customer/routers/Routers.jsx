import React from "react";
import Home from "../pages/homePages/Home";
import Cart from "../components/cart/Cart";
import Product from "../components/product/Product";
import ProductDetails from "../components/productDetails/ProductDetails";
import { Route, Routes } from "react-router-dom";
import Navigation from "../components/Navigation/Navigation";
import Footer from "../components/footer/footer";


// In Routers.js
const Routers = () => {
    return (
      <div>
        <div>
          <Navigation />
        </div>
  
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Home />} />
          <Route path="/register" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/:lavelOne/:lavelTwo/:lavelThree" element={<Product />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
  
          {/* Uncomment these when ready */}
          {/* <Route path="/checkout" element={<Checkout />} /> */}
          {/* <Route path="/orders" element={<Order />} /> */}
          {/* <Route path="/orders/:orderId" element={<OrderDetails />} /> */}
        </Routes>
  
        <div>
          <Footer />
        </div>
      </div>
    );
  };
  
  export default Routers;