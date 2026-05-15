import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';

library.add(faCartShopping);

const Header = () => {
  return (
    <div className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#6367FF]">Zoomify.com</h1>
        <div className="flex-1">
          <ul className="flex gap-8 ml-60">
            <li><a href="/" className="hover:text-[#6367FF] transition">Home</a></li>
            <li><a href="/createproducts" className="hover:text-[#6367FF] transition">Products</a></li>
            <li><a href="/about" className="hover:text-[#6367FF] transition">About</a></li>
            <li><a href="/contact" className="hover:text-[#6367FF] transition">Contact</a></li>
          </ul>
        </div>
        <div className="flex gap-4 items-center">
          <a href="/login" className="px-6 py-2 border-2 border-[#6367FF] text-[#6367FF] rounded-lg font-semibold hover:bg-[#6367FF] hover:text-white transition">Login In</a>
          <a href="/register" className="px-6 py-2 bg-[#6367FF] text-white rounded-lg font-semibold hover:opacity-90 transition">Register</a>
          <a href="/cart" className="text-[#6367FF] text-xl hover:opacity-70 transition"><FontAwesomeIcon icon={faCartShopping} /></a>
        </div>
      </div>
    </div>
  )
}

export default Header