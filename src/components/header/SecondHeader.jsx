import React from "react";
import Logo from "../../assets/logo-basel.svg";
import { CiSearch } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoCall, IoPerson, IoMenu, IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false); // State for mobile menu

  return (
    <div>
      <header>
        {/* Top Bar */}
        <div
          className="flex items-center justify-between h-12 text-white"
          style={{ backgroundColor: "#19ACA3" }}
        >
          <nav className="h-10 flex items-center">
            <span className="bg-white w-[15px] h-[15px] flex items-center justify-center rounded ml-4 md:ml-12">
              <IoCall className="text-black text-[12px]" />
            </span>
            <p className="text-sm text-white ml-3 hidden sm:block">
              Our Phone Number:
            </p>
            <a
              href=""
              className="text-sm text-white underline ml-3 hidden sm:block"
            >
              +77 (756) 334 876
            </a>
          </nav>
          <div className="hidden md:flex justify-center mr-4 md:mr-12 uppercase">
            <div className="flex items-center gap-3 h-9">
              <IoPerson className="text-sm" />
              <p className="text-[11px]">My Account</p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="flex items-center gap-3 h-9 ml-2">
              <p
                className="text-[11px] cursor-pointer"
                onClick={() => {
                  navigate("/cart");
                }}
              >
                cart
              </p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="flex items-center gap-3 h-9 ml-2">
              <p
                className="text-[11px] cursor-pointer"
                onClick={() => navigate("/location")}
              >
                our location
              </p>
              <span className="border-r border-white-300 h-full inline-block opacity-20 w-[1px]"></span>
            </div>
            <div className="flex items-center gap-3 h-9 ml-2">
              <p className="text-[11px]">contact us</p>
            </div>
          </div>
          {/* Hamburger Icon for Small Screens */}
          <div className="md:hidden mr-4">
            <IoMenu
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>

        {/* Mobile Menu */}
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
                navigate("/cart");
                setMenuOpen(false);
              }}
            >
              Cart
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
