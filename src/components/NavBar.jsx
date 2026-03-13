import React from 'react'
import logo from "../assets/Logo.png"
// import { faHome } from "react-icons/fa";
import { HiHome, HiPhone, HiShoppingCart, HiInformationCircle } from "react-icons/hi";
import { Link } from "react-router";

const NavBar = () => {
  return (
    <div className="Header flex justify-between  bg-orange-500 shadow-md px-8 py-3">
      <div className='flex gap-7 items-center'>
        <Link to="/"><img className="logo w-16 h-16 rounded-full cursor-pointer transition duration-300 hover:scale-[1.08] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]" src={logo} alt="logo" /></Link>
        <Link to="/"><span className="text-3xl font-extrabold  transition duration-300 hover:scale-[1.08] hover:shadow-[0_8px_20px_rgba(0,0,0,0.25)]">FoodHub</span></Link>
      </div>
      <div className="navMenu flex gap-10 text-[1.4rem]">
        <Link to="/" className="no-underline text-white flex items-center gap-[6px] transition duration-300 font-medium hover:text-[#432309] hover:-translate-y-[2px]"><HiHome />Home</Link>
        <Link to="/contact" className="no-underline text-white flex items-center gap-[6px] transition duration-300 font-medium hover:text-[#432309] hover:-translate-y-[2px]"><HiPhone />Contact</Link>
        <Link to="/about" className="no-underline text-white flex items-center gap-[6px] transition duration-300 font-medium hover:text-[#432309] hover:-translate-y-[2px]"><HiInformationCircle />About</Link>
        <Link to="/cart" className="no-underline text-white flex items-center gap-[6px] transition duration-300 font-medium hover:text-[#432309] hover:-translate-y-[2px]"><HiShoppingCart />Cart</Link>
      </div>
    </div>

  )
}

export default NavBar;