import { NavLink } from "react-router-dom";
import { useState } from "react";
import image from "../assets/logo.png";



const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-default">
      {/* <nav className=" fixed w-full z-20 top-0 start-0 border-default"> */}
      <li className="max-w-screen-1xl flex flex-wrap items-center justify-between mx-auto  ">

<NavLink className="relative top-[-10px] flex items-center">         
   <img
       src={image}
            className="h-[80px] w-[110px] logo"
            alt="HeavyBite Logo"
          />
          <span className="self-center text-xl text-black font-semibold whitespace-nowrap head ">
          GROWTHIA
          </span>
        </NavLink>
        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
        >
          <span className="sr-only">Open main menu</span>
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h14"
            />
          </svg>
        </button>

        {/* Menu */}
        <div className={`${menuOpen ? "block" : "hidden"} w-full md:block md:w-auto`}>
          <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-neutral-primary">

            {/* Home */}
            <li>
              <NavLink
                to="/"
                 className={({ isActive }) =>
      `block py-1 px-0 text-gray-700 border-b-2 ${
        isActive
          ? "border-blue-900 font-bold"
          : "border-transparent  hover:border-blue-900"
      } transition-all duration-200`
                }

              // className="block py-2 px-3 text-heading hover:text-fg-brand"
              >
                Home
              </NavLink>
            </li>
                   {/* ===========Dropdown========== */}
            {/* Dropdown
            <li className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={
                         "flex text-blue-700 items-center justify-between py-2 px-2 w-full hover:text-black transition-colors duration-200"}

              >


                Packages
                <svg className="w-4 h-4 ms-1.5" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </button>

              {dropdownOpen && (
                <div className="absolute mt-2 z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44">
                  <ul className="p-2 text-sm text-body font-medium">
                    <li>
                      <NavLink to="/dashboard" className="block p-2 hover:bg-neutral-tertiary-medium rounded ">
                        Dashboard
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/settings" className="block p-2 hover:bg-neutral-tertiary-medium rounded">
                        Settings
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/earnings" className="block p-2 hover:bg-neutral-tertiary-medium rounded">
                        Earnings
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/logout" className="block p-2 hover:bg-neutral-tertiary-medium rounded">
                        Sign out
                      </NavLink>
                    </li>
                  </ul>
                </div>
              )}
            </li> */}
                                {/* ===========Dropdown========== */}
                
             {/* Other Links */}
            <li>
              <NavLink to="/About" className={({ isActive }) =>
                `block py-2 px-3  ${isActive
                  ? "text-[#2596be] "
                  : "text-blue-700 hover:text-black    "
                }`
              }>
                About
              </NavLink>
            </li>
            

            {/* Other Links */}
            <li>
              <NavLink to="/services" className={({ isActive }) =>
                `block py-2 px-3  ${isActive
                  ? "text-[#2596be] "
                  : "text-blue-700 hover:text-black    "
                }`
              }>
                Services
              </NavLink>
            </li>
            
            <li>
              <NavLink to="/Bolg" className={({ isActive }) =>
                `block py-2 px-3  ${isActive
                  ? "text-[#2596be] "
                  : "text-blue-700 hover:text-black "
                }`
              }>
                Bolg
              </NavLink>
            </li>
            
            <li>
              <NavLink to="/contact" className={({ isActive }) =>
                `block py-2 px-3  ${isActive
                  ? "text-[#2596be] "
                  : "text-blue-700 hover:text-black  "
                }`
              }>
                Contact
              </NavLink>
            </li>

          </ul>
        </div>
      </li>
    </nav>
  );
};

export default Header;