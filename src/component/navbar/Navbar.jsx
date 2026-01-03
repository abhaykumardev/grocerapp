import React, { useState } from "react";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbX } from "react-icons/tb";
import { Link } from "react-router";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => setShowMenu(!showMenu);
  const closeMenu = () => setShowMenu(false);

  return (
    <header className="bg-white fixed top-0 left-0 w-full shadow-md z-50">
      {/* Use fixed px height for perfect mobile support */}
      <nav className="max-w-[1200px] mx-auto h-20 flex justify-between items-center px-6 md:px-10">
        {/* Logo */}
        <Link to="/" className="text-3xl font-semibold">
          Gr<span className="text-orange-500">O</span>cery
        </Link>

        {/* Desktop Menu */}
        <ul className="md:flex items-center gap-x-14 font-medium hidden cursor-pointer">
          <li>
            <a className="font-semibold text-orange-500 hover:text-orange-600">
              Home
            </a>
          </li>
          <li>
            <a className="font-semibold text-zinc-800 hover:text-orange-600">
              Process
            </a>
          </li>
          <li>
            <a className="font-semibold text-zinc-800 hover:text-orange-600">
              About Us
            </a>
          </li>
          <li>
            <a className="font-semibold text-zinc-800 hover:text-orange-600">
              Contact Us
            </a>
          </li>
        </ul>

        {/* Right Items */}
        <div className="flex items-center gap-x-5">
          {/* Search (Desktop) */}
          <div className="md:flex p-1 border border-orange-400 rounded-full hidden">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl">
              <IoSearch />
            </button>
          </div>

          <a className="text-zinc-800 text-2xl">
            <GoHeartFill />
          </a>
          <a className="text-zinc-800 text-2xl">
            <HiShoppingBag />
          </a>

          {/* Mobile Menu Icon */}
          <button
            className="text-zinc-800 md:hidden text-3xl cursor-pointer"
            onClick={toggleMenu}
          >
            {showMenu ? <TbX /> : <TbMenu2 />}
          </button>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`flex flex-col gap-y-8 bg-orange-500/15 backdrop-blur-xl p-10 items-center shadow-xl font-medium
            md:hidden absolute top-20 w-[80%] left-1/2 transform rounded-xl transition-all duration-300
            ${
              showMenu
                ? "-translate-x-1/2 opacity-100"
                : "-translate-x-[200%] opacity-0"
            }
          `}
        >
          <li>
            <a
              onClick={closeMenu}
              className="font-semibold text-orange-500 hover:text-orange-600"
            >
              Home
            </a>
          </li>
          <li>
            <a
              onClick={closeMenu}
              className="font-semibold text-zinc-800 hover:text-orange-600"
            >
              Process
            </a>
          </li>
          <li>
            <a
              onClick={closeMenu}
              className="font-semibold text-zinc-800 hover:text-orange-600"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              onClick={closeMenu}
              className="font-semibold text-zinc-800 hover:text-orange-600"
            >
              Contact Us
            </a>
          </li>

          {/* Mobile Search */}
          <li className="flex p-1 border border-orange-400 rounded-full w-full">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl">
              <IoSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
