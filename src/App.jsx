import React, { useState } from "react";
import Header from "./components/header/Header";
import Banner from "./components/banner/Banner";
import ProductList from "./components/productList/ProductList";
import SecondBanner from "./components/second-banner/SecondBanner";
import LatestNews from "./components/latest-news/LatestNews";
import Testimonials from "./components/testimonials/Testimonials";
import Footer from "./components/footer/Footer";
import { Route, Router, Routes } from "react-router-dom";
import ExploreMore from "./pages/explore-more/ExploreMore";
import Shop from "./pages/shop/Shop";
import Blog from "./pages/blog/Blog";
import Location from "./pages/location/Location";
import Cart from "./pages/cart/Cart";

const App = () => {
  const [moveToTop, setMoveToTop] = useState(false);
  const handleScroll = () => {
    if (window.scrollY > 100) {
      setMoveToTop(true);
    } else {
      setMoveToTop(false);
    }
  };
  const HomePage = () => {
    return (
      <div className="">
        <Header />
        <Banner />
        <ProductList />
        <SecondBanner />
        <LatestNews />
        <Testimonials />
        <Footer />
      </div>
    );
  };
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/location" element={<Location />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/products" element={<ProductList />} />
        <Route path="/explore-more" element={<ExploreMore />}></Route>
        <Route path="/shop" element={<Shop />}></Route>
      </Routes>
    </div>
  );
};

export default App;
