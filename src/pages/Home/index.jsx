import React from "react";
import Hero from "../../components/Hero";
import OurPolicy from "../../components/OurPolicy";
import BestSaller from "../../components/BestSeller";
import NewsLetterBox from "../../components/NewsLetterBox";
import LatestCollection from "../../components/LatestCollection";

const Home = () => {
  return (
    <>
      <Hero />
      <LatestCollection />
      <BestSaller />
      <OurPolicy />
      <NewsLetterBox />
    </>
  );
};

export default Home;
