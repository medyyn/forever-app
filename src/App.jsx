import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Routing from "./components/Routing";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <ToastContainer/>
      <Navbar />
      <SearchBar />
      <Routing />
      <Footer />
    </div>
  );
};

export default App;
