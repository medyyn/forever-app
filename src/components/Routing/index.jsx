import React from "react";
import Home from "../../pages/Home";
import Card from "../../pages/Card";
import Login from "../../pages/Login";
import About from "../../pages/About";
import Orders from "../../pages/Orders";
import Contact from "../../pages/Contact";
import Product from "../../pages/Product";
import { Route, Routes } from "react-router";
import Collection from "../../pages/Collection";
import PlaceOrder from "../../pages/PlaceOrder";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product/:productId" element={<Product />} />
      <Route path="/card" element={<Card />} />
      <Route path="/login" element={<Login />} />
      <Route path="/place-order" element={<PlaceOrder />} />
      <Route path="/orders" element={<Orders />} />
    </Routes>
  );
};

export default Routing;
