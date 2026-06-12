import React from 'react';
import { FaFacebook, FaInstagram, FaPinterest, FaSpotify, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FaSquareInstagram } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className=" pt-12 pb-8 border-t border-gray-300">
      <div className=" w-full px-4 mx-auto ">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10 text-lg text-[#7a7a7a]">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">About Us</h3>
            <ul className="space-y-3">
              <li><Link to="/about/company" className="hover:text-black">Our Company</Link></li>
              <li><Link to="/about/coffee" className="hover:text-black">Our Coffee</Link></li>
              <li><Link to="/about/starbucks" className="hover:text-black">About Starbucks</Link></li>
              <li><Link to="/about/archive" className="hover:text-black">Starbucks Archive</Link></li>
              <li><Link to="/investor-relations" className="hover:text-black">Investor Relations</Link></li>
              <li><Link to="/customer-service" className="hover:text-black">Customer Service</Link></li>
              <li><Link to="/contact" className="hover:text-black">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Careers</h3>
            <ul className="space-y-3">
              <li><Link to="/careers/culture" className="hover:text-black">Culture and Values</Link></li>
              <li><Link to="/careers/belonging" className="hover:text-black">Belonging at Starbucks</Link></li>
              <li><Link to="/careers/college-plan" className="hover:text-black">College Achievement Plan</Link></li>
              <li><Link to="/careers/alumni" className="hover:text-black">Alumni Community</Link></li>
              <li><Link to="/careers/us" className="hover:text-black">U.S. Careers</Link></li>
              <li><Link to="/careers/international" className="hover:text-black">International Careers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Social Impact</h3>
            <ul className="space-y-3">
              <li><Link to="/social/communities" className="hover:text-black">Communities</Link></li>
              <li><Link to="/social/foundation" className="hover:text-black">Starbucks Foundation</Link></li>
              <li><Link to="/social/sustainability" className="hover:text-black">Sustainability</Link></li>
              <li><Link to="/social/reporting" className="hover:text-black">Environmental and Social Impact Reporting</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">For Business Partners</h3>
            <ul className="space-y-3">
              <li><Link to="/business/landlord" className="hover:text-black">Landlord Support Center</Link></li>
              <li><Link to="/business/suppliers" className="hover:text-black">Suppliers</Link></li>
              <li><Link to="/business/gift-cards" className="hover:text-black">Corporate Gift Card Sales</Link></li>
              <li><Link to="/business/office-coffee" className="hover:text-black">Office and Foodservice Coffee</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Order and Pick Up</h3>
            <ul className="space-y-3">
              <li><Link to="/order/app" className="hover:text-black">Order on the App</Link></li>
              <li><Link to="/order/web" className="hover:text-black">Order on the Web</Link></li>
              <li><Link to="/order/delivery" className="hover:text-black">Delivery</Link></li>
              <li><Link to="/order/options" className="hover:text-black">Order and Pick Up Options</Link></li>
              <li><Link to="/order/home-coffee" className="hover:text-black">Explore and Find Coffee for Home</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex gap-6 mb-8 justify-center md:justify-start text-2xl border-t border-gray-300 pt-6">
          <a href="https://spotify.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaSpotify /></a>
          <a href="https://facebook.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaFacebook/></a>
          <a href="https://pinterest.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaPinterest/></a>
          <a href="https://instagram.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaSquareInstagram /></a>
          <a href="https://youtube.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaYoutube/></a>
          <a href="https://twitter.com/starbucks" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:text-gray-600"><FaTwitter/></a>
        </div>
        <div className="text-xl text-gray-600 space-y-2 mb-6">
          <Link to="/privacy" className="block hover:underline">Privacy Notice</Link>
          <Link to="/health-privacy" className="block hover:underline">Consumer Health Privacy Notice</Link>
          <Link to="/terms" className="block hover:underline">Terms of Use</Link>
          <Link to="/do-not-sell" className="block hover:underline">Do Not Sell or Share My Personal Information</Link>
          <Link to="/supply-chain" className="block hover:underline">CA Supply Chain Act</Link>
          <Link to="/accessibility" className="block hover:underline">Accessibility</Link>
          <Link to="/cookies" className="block hover:underline">Cookie Preferences</Link>
        </div>
        <div className="text-lg text-gray-500 ">
          © 2025 Starbucks Coffee Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
