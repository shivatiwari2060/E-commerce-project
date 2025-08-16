import React, { useState } from "react";
import Logo from "../../assets/logo-basel.svg";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoCall, IoPerson, IoMenu, IoClose } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div>
      <header>
        <div
          className="flex items-center justify-between h-12 text-white"
          style={{ backgroundColor: "#19ACA3" }}
        >
          <nav className="h-10 flex items-center">
            <span className="bg-white w-[15px] h-[15px] flex items-center justify-center rounded ml-12">
              <IoCall className="text-black text-[12px]" />
            </span>
            <p className="text-sm text-white ml-3">Our Phone Number:</p>
            <a href="" className="text-sm text-white underline ml-3">
              +77 (756) 334 876
            </a>
          </nav>
          <div className="lg:flex lg:justify-center lg:mr-12 lg:uppercase hidden">
            <div className="flex items-center gap-3 h-9">
              <IoPerson className="text-sm" />
              <p className="text-[11px]">My Account</p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="flex items-center gap-3 h-9 ml-2">
              <p
                className="text-[11px]"
                onClick={() => {
                  navigate("/cart");
                }}
              >
                cart
              </p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="lg:flex lg:items-center lg:gap-3 lg:h-9 lg:ml-2">
              <p
                className="lg:text-[11px]"
                onClick={() => navigate("/location")}
              >
                our location
              </p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="flex items-center gap-3 h-9 ml-2">
              <p className="lg:text-[11px]">contact us</p>
            </div>
          </div>
          {/* Hamburger Icon */}
          <div className="lg:hidden mr-4">
            <IoMenu
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>

        {/* Main Header */}
        <div className="mt-5">
          <div className="flex items-stretch items-center mx-12">
            <ul className="hidden lg:flex gap-4 text-sm items-center uppercase">
              <li
                className="flex items-center gap-1"
                onClick={() => navigate("/home")}
              >
                Home <IoIosArrowDown className="text-gray-400" />
              </li>
              <div>
                <li
                  className="flex items-center gap-1"
                  onClick={() => navigate("/shop")}
                >
                  Shop
                  <sup className="bg-red-600 h-[20px] flex items-center rounded w-[30px]">
                    Sale
                  </sup>
                  <IoIosArrowDown className="text-gray-400" />
                </li>
              </div>
              <li
                className="flex items-center gap-1"
                onClick={() => navigate("/blog")}
              >
                Blog <IoIosArrowDown className="text-gray-400" />
              </li>
              <li className="flex items-center gap-1">
                Pages <IoIosArrowDown className="text-gray-400" />
              </li>
              <li className="flex items-center gap-1">
                Features <IoIosArrowDown className="text-gray-400" />
              </li>
            </ul>
            <img src={Logo} alt="" className="flex mx-auto h-[50px] cover" />
            <div className="flex gap-4 items-center">
              <a
                href=""
                className="pr-4 text-gray-500 relative after:content-[''] after:block after:h-[2px] after:bg-black after:w-0 hover:after:w-full after:transition-all after:duration-150"
              >
                Login/Register
              </a>
              <span className="border-r border-gray-200 h-full inline-block"></span>
              <CiSearch className="text-[25px]" />
              <div className="relative inline-block">
                <FaRegHeart className="text-[25px] text-gray-800" />
                <span className="absolute -top-1 -right-1 bg-red-400 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  0
                </span>
              </div>
              <FaCartShopping className="text-[25]" />
            </div>
          </div>
        </div>

        {/* Sliding Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          } transition-transform duration-300`}
        >
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-lg font-semibold">Menu</h2>
            <IoClose
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          </div>
          <ul className="p-4">
            <li
              className="py-2 border-b cursor-pointer"
              onClick={() => {
                navigate("/home");
                setMenuOpen(false);
              }}
            >
              Home
            </li>
            <li
              className="py-2 border-b cursor-pointer"
              onClick={() => {
                navigate("/shop");
                setMenuOpen(false);
              }}
            >
              Shop
            </li>
            <li
              className="py-2 border-b cursor-pointer"
              onClick={() => {
                navigate("/blog");
                setMenuOpen(false);
              }}
            >
              Blog
            </li>
            <li
              className="py-2 border-b cursor-pointer"
              onClick={() => {
                navigate("/location");
                setMenuOpen(false);
              }}
            >
              Our Location
            </li>
            <li
              className="py-2 border-b cursor-pointer"
              onClick={() => {
                navigate("/contact");
                setMenuOpen(false);
              }}
            >
              Contact Us
            </li>
          </ul>
        </div>
      </header>
    </div>
  );
};

export default Header;
