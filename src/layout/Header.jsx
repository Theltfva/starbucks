import React, { useState } from 'react';
import logo from '../img/download.svg';
import { Link } from 'react-router';
import { BiSolidShoppingBags } from "react-icons/bi";
import BasketDrawer from '../components/BasketDrawer';
import { useSelector } from 'react-redux'; // ƏLAVƏ OLUNDU

const Header = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Səbətdəki ümumi məhsul sayı
  const { items } = useSelector(state => state.basket);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="flex items-center justify-between px-10 py-[25px] bg-white shadow-md sticky top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-8">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10 w-10 md:h-12 md:w-12" />
          </Link>
          <Link to="/menu" className="text-lg font-semibold hover:text-[#00754a] transition hidden md:block">
            MENU
          </Link>
        </div>

        <div 
          onClick={() => setIsDrawerOpen(true)}
          className="text-3xl cursor-pointer hover:text-[#00754a] transition relative"
        >
          <BiSolidShoppingBags />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </div>
      </header>

      <BasketDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
    </>
  );
};

export default Header;