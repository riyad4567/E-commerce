import React from "react";
import MainCarosel from "../../components/HomeCarosel/MainCarosel";
import HomeSectionCarosel from "../../components/HomeSectionCarosel/HomeSectionCarosel";
import { mensKurta } from "../../../data/mens/menKurta";
import Footer from "../../components/footer/footer";
import Product from "../../components/product/Product";
import ProductDetails from "../../components/productDetails/ProductDetails";
import Cart from "../../components/cart/Cart";
const Home = () => {
  return (
    <div>
      <MainCarosel />
      <div className="space-y-10 py-20 flex flex-col">
        <HomeSectionCarosel data={mensKurta} sectionName="Men's Panjabi " />
        <HomeSectionCarosel data={mensKurta} sectionName="Men's Shoe" />
        <HomeSectionCarosel data={mensKurta} sectionName="Men's Shirt" />
      </div>
    </div>
  );
};

export default Home;
