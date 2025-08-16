import React, { useEffect } from "react";
import { FaCircleArrowRight } from "react-icons/fa6";
import { TfiControlPlay } from "react-icons/tfi";
import { IoIosPause } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
const Hero = ({
  heroData,
  setHeroCount,
  setPlayStatus,
  heroCount,
  playStatus,
}) => {
  const navigate = useNavigate();
  useEffect(() => {
    setInterval(() => {
      if (!playStatus) {
        setHeroCount((count) => {
          if (count === 2) {
            return 0;
          } else {
            return count + 1;
          }
        });
      }
    }, 5000);
  }, []);
  return (
    <div className="hero flex flex-col items-center justify-center text-center p-4 md:p-8 mt-60 text-white/80">
      {/* Hero Text */}
      {!playStatus && (
        <div className="hero-text mb-6 text-white/80">
          <p className="text-xl md:text-2xl font-semibold ">
            {heroData?.text1}
          </p>
          <p className="text-lg md:text-xl mt-2 ">{heroData?.text2}</p>
        </div>
      )}

      {/* Explore More */}
      {!playStatus && (
        <div
          className="hero-explore flex items-center gap-2 cursor-pointer text-white/80 mb-6 w-fit bg-white/50 rounded-lg px-2"
          onClick={() => {
            navigate("/explore-more");
          }}
        >
          <p className="text-base md:text-lg font-medium">Explore More</p>
          <FaCircleArrowRight className="text-orange-400 text-xl" />
        </div>
      )}

      {/* Dots */}
      {!playStatus && (
        <div className="hero-play">
          <ul className="hero-dots flex gap-3 items-center justify-center">
            {[0, 1, 2].map((index) => (
              <li
                key={index}
                onClick={() => {
                  setPlayStatus(false);
                  setHeroCount(index);
                }}
                className={`w-3 h-3 md:w-4 md:h-4 rounded-full list-style:none cursor-pointer transition-all duration-300 ${
                  heroCount === index
                    ? "bg-orange-500"
                    : "bg-white/60 hover:bg-white"
                }`}
              ></li>
            ))}
          </ul>
        </div>
      )}

      <div className="hero-play">
        <div>
          <button
            onClick={() => setPlayStatus(!playStatus)}
            className="px-4 py-4 bg-orange-500 text-white rounded-full mt-4 transition-all duration-300 hover:bg-orange-600"
          >
            {playStatus ? <IoIosPause /> : <TfiControlPlay />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
