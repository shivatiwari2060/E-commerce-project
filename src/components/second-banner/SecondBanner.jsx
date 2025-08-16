import React from "react";
import SecondBannerImage from "../../assets/highcompress-main-big-baner-8.jpg";
import { MdEmail } from "react-icons/md";

const SecondBanner = () => {
  return (
    <div>
      <div className="relative">
        <img src={SecondBannerImage} alt="" />
        <div className="absolute top-1/2 text-white  left-[40%]">
          <p className="text-[46px]">HimalayaMart.com</p>
          <h2 className="text-[26px]">Join Our Newsletter</h2>
          <p className="text-[12px] mt-2">
            Hey you, sign up it only takes a second to be the first to find out
            about our latest news and promotionsâ¦
          </p>
          <div className="relative flex gap-3 w-[300px] mt-3">
            <MdEmail
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
              size={24}
            />
            <input
              type="email"
              placeholder="Your email address"
              className="pl-10 pr-3 border border-gray-300 rounded-md w-full h-10 focus:outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700 transition whitespace-nowrap">
              SIGN UP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondBanner;
