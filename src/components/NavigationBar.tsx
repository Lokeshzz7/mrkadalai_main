import React from 'react';
import { useNavigate } from 'react-router-dom';

interface NavigationBarProps {
  className?: string;
  isMobileOpen?: boolean;
  onMobileToggle?: () => void;
}

export default function NavigationBar({ className = "", isMobileOpen = false, onMobileToggle }: NavigationBarProps) {
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    // If we're toggling, close the menu after navigation
    if (onMobileToggle) onMobileToggle(); 
  };

  const NavItem: React.FC<{ path: string; label: string }> = ({ path, label }) => (
    <div
      className="font-ulm text-base sm:text-xl lg:text-2xl whitespace-nowrap text-black tracking-tight font-medium cursor-pointer hover:text-primary-gold transition-colors duration-300 px-2 lg:px-0"
      onClick={() => handleNavigation(path)}
    >
      {label}
    </div>
  );

  const ActionButton: React.FC<{ path: string; label: string }> = ({ path, label }) => (
    <div
      className="w-40 h-12 lg:w-52 lg:h-16 rounded-3xl bg-black flex flex-col justify-center items-center cursor-pointer hover:bg-primary-gold transition-colors duration-300 group ml-2"
      onClick={() => handleNavigation(path)}
    >
      <div className="font-ulm text-base lg:text-2xl whitespace-nowrap text-white group-hover:text-black tracking-tight font-medium">
        {label}
      </div>
    </div>
  );

  return (
    // The max-w-5xl helps center the bar on very large screens
    <div className={`w-full max-w-4xl ${className} relative`}>
      {/* Desktop/Tablet Navigation Bar - Visible on Large Screens */}
      <div className="hidden lg:flex w-full h-20 lg:h-28 rounded-[50px] bg-white mx-auto justify-between items-center px-4 md:px-14 shadow-lg">
        <NavItem path="/" label="Home" />
        {/* The 'Menu' NavItem has been removed from here: <NavItem path="/menu" label="Menu" /> */}
        <NavItem path="/shop" label="Shop" /> 
        <NavItem path="/contact" label="Contact Us" />
        <ActionButton path="/invest" label="Own a Fraction" />
      </div>

      {/* Mobile Menu Button - Visible on Small Screens */}
      <div className='lg:hidden w-full h-16 rounded-[50px] bg-white flex justify-between items-center px-6 shadow-xl'>
        <div className="font-ulm text-xl font-bold text-black tracking-wide">
          MENU
        </div>
        <button 
          onClick={onMobileToggle}
          className="p-2 text-black focus:outline-none z-50" 
        >
          {/* Hamburger Icon */}
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d={isMobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>
      </div>
    </div>
  );
}