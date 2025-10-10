import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import NavigationBar from '../components/NavigationBar';

export type ILandingPageProps = object

const LandingPage: React.FC<ILandingPageProps> = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false); 
  };

  const MobileNavLink: React.FC<{ path: string; label: string }> = ({ path, label }) => (
    <div
      className="font-ulm text-3xl text-white py-4 cursor-pointer hover:text-primary-gold transition-colors duration-300"
      onClick={() => handleNavigation(path)}
    >
      {label}
    </div>
  );
  
  return (
    <div className="w-full h-screen overflow-hidden bg-gray-900 flex justify-center items-center">
      
      {/* --- Mobile Full-Screen Overlay Menu --- */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 flex flex-col items-center justify-center p-8"
        >
          <div className="flex flex-col items-center space-y-6">
            <MobileNavLink path="/" label="Home" />
            {/* <MobileNavLink path="/menu" label="Menu" /> */}
            <MobileNavLink path="/shop" label="Shop" /> {/* NEW SHOP LINK */}
            <MobileNavLink path="/contact" label="Contact Us" />
            
            {/* Action Button for Mobile Menu */}
            <div 
              className="w-64 h-16 rounded-3xl bg-white mt-8 flex flex-col justify-center items-center cursor-pointer hover:bg-primary-gold transition-colors duration-300 group"
              onClick={() => handleNavigation('/invest')}
            >
              <div className="font-ulm text-2xl whitespace-nowrap text-black group-hover:text-white tracking-tight font-medium">
                Own a Fraction
              </div>
            </div>
          </div>
          
          {/* Close Button */}
          <button 
            onClick={toggleMobileMenu}
            className="absolute top-6 right-6 p-2 text-white focus:outline-none"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      )}
      
      
      <div 
        className="flex justify-center items-center w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/949a4f17-37a0-44e8-9ad1-27f4925fe5bc.png')" }}
      >
        <div className="w-full h-full bg-black bg-opacity-30 flex flex-col justify-between items-center px-4 sm:px-6 md:px-8 py-8"> 
          
          {/* TOP Section: Logo - MADE FULLY RESPONSIVE */}
          <div className="flex justify-center w-full">
            <div className="relative w-[15vw] h-[15vw] max-w-[100px] max-h-[100px] md:w-[10vw] md:h-[10vw] md:max-w-[150px] md:max-h-[150px]"> 
              <img 
                src="/assets/logo.png" // Updated to use your specified logo asset
                className="w-full h-full absolute p-2 md:p-3"
                alt="MrKadalai Logo"
              />
            </div>
          </div>

          {/* MIDDLE Section: Tagline and Main Title - USING FLUID TYPOGRAPHY */}
          <div className="flex flex-col justify-center items-center w-full">
            <div className="font-satisfy text-center text-[min(4vw,40px)] md:text-[min(3vw,64px)] lg:text-6xl whitespace-nowrap text-primary-gold tracking-tight font-normal">
              <span>Bites so elite</span>
            </div>
            
            <div className="font-ulm text-center text-[min(20vw,150px)] md:text-[min(15vw,200px)] lg:text-[200px] whitespace-nowrap text-white tracking-tight font-medium mt-2 sm:mt-4 md:mt-6">
              <span>IYKYK</span>
            </div>
          </div>

          {/* BOTTOM Section: Navigation Bar */}
          <div className="flex justify-center w-full z-20"> 
            <NavigationBar 
                isMobileOpen={isMobileMenuOpen} 
                onMobileToggle={toggleMobileMenu} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;