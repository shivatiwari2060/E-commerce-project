import React, { useContext } from "react";
import BannerImg from "../../assets/highcompress-slider_1.jpg";
import video from "../../assets/video.mp4";
import image1 from "../../assets/image1.jpg";
import image2 from "../../assets/image2.avif";
import image3 from "../../assets/image3.avif";
import { Context } from "../../context/Context";
import Hero from "./hero/Hero";

const Banner = () => {
  const heroData = [
    {
      text1: "Trendy Fashion Picks",
      text2: "Refresh Your Wardrobe",
    },
    {
      text1: "Stylish Living Rooms",
      text2: "Comfort Meets Design",
    },
    {
      text1: "Innovative Tech Gear",
      text2: "Simplify Your Life",
    },
  ];

  const { heroCount, playStatus, setHeroCount, setPlayStatus } =
    useContext(Context);

  // Prepare the background
  const renderBackground = () => {
    if (playStatus) {
      return (
        <video
          className="absolute inset-0 w-full h-full object-cover -z-10"
          autoPlay
          loop
          muted
        >
          <source src={video} type="video/mp4" />
        </video>
      );
    }

    const images = [image1, image2, image3];
    return (
      <img
        src={images[heroCount]}
        alt=""
        className="absolute inset-0 w-full h-full object-cover -z-10 brightness-50"
      />
    );
  };

  return (
    <div className="relative w-full h-[100vh] overflow-hidden">
      {renderBackground()}
      <Hero
        heroCount={heroCount}
        setPlayStatus={setPlayStatus}
        heroData={heroData[heroCount]}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
      />
    </div>
  );
};

export default Banner;
