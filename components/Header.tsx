
import React, from 'react';
import { ChevronDownIcon } from './Icons';

const NavItem: React.FC<{ children: React.ReactNode, hasDropdown?: boolean }> = ({ children, hasDropdown = false }) => (
  <a href="#" className="flex items-center text-white hover:text-emerald-300 transition-colors px-3 py-2">
    {children}
    {hasDropdown && <ChevronDownIcon className="w-4 h-4 ml-1" />}
  </a>
);

const EjyleLogo: React.FC = () => (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      </div>
      <span className="text-white text-xl font-bold">EJYLE Inc.</span>
    </div>
);


const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black bg-opacity-80 backdrop-blur-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <EjyleLogo />
        <nav className="hidden md:flex items-center space-x-4">
          <NavItem hasDropdown>Products</NavItem>
          <NavItem hasDropdown>Services</NavItem>
          <NavItem hasDropdown>About Us</NavItem>
          <NavItem>Contact Us</NavItem>
        </nav>
        <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-5 rounded-md transition-colors">
          Let's Talk
        </a>
      </div>
    </header>
  );
};

export default Header;
