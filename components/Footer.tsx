
import React from 'react';
import { LinkedInIcon } from './Icons';

const FooterLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li>
        <a href="#" className="hover:text-white transition-colors">{children}</a>
    </li>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-900 text-emerald-200">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white">EJYLE Inc.</h3>
            <p className="mt-2">Where Innovation Meets Intelligence</p>
            <div className="mt-4">
              <a href="#" className="inline-block p-2 border border-emerald-700 rounded-full hover:bg-emerald-700 hover:text-white">
                <LinkedInIcon />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h4 className="font-semibold text-white tracking-wider">Company</h4>
              <ul className="mt-4 space-y-2">
                <FooterLink>About Us</FooterLink>
                <FooterLink>Products</FooterLink>
                <FooterLink>Services</FooterLink>
                <FooterLink>Contact Us</FooterLink>
              </ul>
            </div>
            
            <div className="flex justify-end items-start">
              <a href="#" className="bg-white hover:bg-gray-200 text-emerald-900 font-semibold py-3 px-6 rounded-md transition-colors">
                Let's Talk
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-emerald-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <p className="mt-4 md:mt-0">&copy; 2024 Ejyle Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
