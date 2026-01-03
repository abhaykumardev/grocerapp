import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router";
const Footer = () => {
  return (
    <footer className="bg-zinc-100  py-20 ">
      <div className="flex flex-wrap gap-y-10 px-10">
        <div className="flex-1 basis-[300px]">
          <Link to="/" className="text-3xl font-semibold">
            Gr<span className="text-orange-500">O</span>cery
          </Link>
          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>
          <p className="text-zinc-800 mt-6">2025 &copy; All Rights Reserved</p>
        </div>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              About
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              FAQ's
            </a>
          </li>
        </ul>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500 ">
              Support Center
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Feedback
            </a>
          </li>
        </ul>

        <div>
          <h5 className="text-zinc-800 text-2xl font-bold">Stay Connected</h5>

          <p className="mt-6 text-zinc-600">
            Question or Feedback?
            <br />
            We'd love to hear from you.
          </p>

          <div className="flex flex-1 bg-white p-1 rounded-lg mt-6">
            <input
              type="email"
              name="email"
              autoComplete="off"
              id="email"
              placeholder="Email Address"
              className="h-[5vh] pl-4 flex-1 focus:outline-none"
            />

            <button className="bg-orange-500 p-2 rounded-lg text-white text-2xl hover:bg-orange-700">
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
