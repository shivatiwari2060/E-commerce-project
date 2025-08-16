import React from "react";
import { FaFacebookF } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { TbLocationFilled } from "react-icons/tb";
import { MdOutlinePhoneIphone } from "react-icons/md";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="bg-black text-white py-20">
      <div className="flex justify-center items-center gap-4 text-[20px]">
        <Link to="">
          <FaFacebookF />
        </Link>
        <Link to="">
          <FaXTwitter />
        </Link>
        <Link to="">
          <IoMail />
        </Link>
      </div>
      <div className="grid grid-cols-5 mx-[25px] mt-10">
        <div className="flex flex-col">
          <h3 className="text-[16px] uppercase relative inline-block after:content-['']after:absolute after:left-1/2 after-translate-x-[-50%] after:h-[2px] after:w-[40px] after:bg-white after:bottom-0 after:block">
            Our Stores
          </h3>
          <div className="text-[14px] cursor-pointer mt-6 ">
            <p className="hover:underline text-white">Kathmandu</p>
            <p className="hover:underline text-white">Pokhara</p>
            <p className="hover:underline text-white">Biratnagar</p>
            <p className="hover:underline text-white">Butwal</p>
            <p className="hover:underline text-white">Nepalgunj</p>
            <p className="hover:underline text-white">Chitwan</p>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 className="text-[16px] relative inline-block after:block after:w-[40px] after:absolute after:content[''] after:h-[2px] after:bg-white after:bottom-0 after-translate-x-[-60%] ">
            INFORMATION
          </h3>
          <div className="text-[14px] cursor-pointer mt-6">
            <p className="hover:underline text-white">About Store</p>
            <p className="hover:underline text-white">New Collection</p>
            <p className="hover:underline text-white">Woman Dress</p>
            <p className="hover:underline text-white">Contact Us</p>
            <p className="hover:underline text-white">Latest News</p>
            <p className="hover:underline text-white">Our Sitemap</p>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 className="text-[16px] relative inline-block after:block after:w-[40px] after:absolute after:content[''] after:h-[2px] after:bg-white after:bottom-0 after-translate-x-[-60%] ">
            USEFUL LINK
          </h3>
          <div className="text-[14px] cursor-pointer mt-6">
            <p className="hover:underline text-white">Privacy Policy</p>
            <p className="hover:underline text-white">Returns</p>
            <p className="hover:underline text-white">Terms & Conditions</p>
            <p className="hover:underline text-white">Contact Us</p>
            <p className="hover:underline text-white">Latest News</p>
            <p className="hover:underline text-white">Our Sitemap</p>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 className="text-[16px] relative inline-block uppercase after:block after:w-[40px] after:absolute after:content[''] after:h-[2px] after:bg-white after:bottom-0 after-translate-x-[-60%] ">
            footer menu
          </h3>
          <div className="text-[14px] cursor-pointer mt-6">
            <p className="hover:underline text-white ">Instagram profile</p>
            <p className="hover:underline text-white ">New Collection</p>
            <p className="hover:underline text-white ">Woman Dress</p>
            <p className="hover:underline text-white">Contact Us</p>
            <p className="hover:underline text-white">Latest News</p>
            <p className="hover:underline text-white">Purchase Theme</p>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 className="text-[16px] relative inline-block after:block after:w-[40px] after:absolute after:content[''] after:h-[2px] after:bg-white after:bottom-0 after-translate-x-[-60%] uppercase ">
            about the store
          </h3>
          <p className="text-[14px] mt-6">
            STORE - worldwide fashion store since 1978. We sell over 1000+
            branded products on our web-site.
          </p>
          <div className="flex items-center gap-3 whitespace-nowrap mt-3 text-[14px] ">
            <TbLocationFilled className="text-[20px]" />
            <p className="text-[14px]">451 Wall Street, Nepal,Kathmandu</p>
          </div>
          <div className="flex items-center gap-3 mt-3 text-[14px]">
            <MdOutlinePhoneIphone />
            <p>Phone: (064) 332-1233</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
