import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for Mobile Nav Links
import NavigationBar from '../components/NavigationBar';

export type IMenuPageProps = object;

const categories = [
  'Lunch Combos',
  'Quick Bites', 
  'Desserts',
  'Kulfis',
  'Beverages'
];

const menuItems = {
  "Lunch Combos": [
    {
      id: 1,

      name: "Veg Fried Rice",

      description: "Fried Rice, seasoning, vegetables, oil, salt, spices.",

      price: "₹130",

      image: "/assets/ab2e9293-71ab-40d2-817d-62a36088c773.png",
    },

    {
      id: 2,

      name: "Chicken Biryani",

      description: "Basmati rice, chicken, spices, yogurt, onions.",

      price: "₹180",

      image: "/assets/8b9f2a23-e32f-42d4-b26c-1e72c3ebfea5.png",
    },

    {
      id: 3,

      name: "Paneer Butter Masala",

      description: "Paneer, tomatoes, cream, butter, spices.",

      price: "₹160",

      image: "/assets/16af8e06-a05e-4598-8ef0-8f027242d12b.png",
    },
  ],

  "Quick Bites": [
    {
      id: 4,

      name: "Peri Peri Corn",

      description: "Corn, seasoning, vegetables, oil, salt, spices.",

      price: "₹70",

      image: "/assets/16af8e06-a05e-4598-8ef0-8f027242d12b.png",
    },

    {
      id: 5,

      name: "Samosa",

      description: "Crispy pastry filled with spiced potatoes.",

      price: "₹25",

      image: "/assets/b046501f-25d9-4ffe-9156-7dcf95030646.png",
    },
  ],

  Desserts: [
    {
      id: 6,

      name: "Gulab Jamun",

      description: "Sweet milk dumplings in sugar syrup.",

      price: "₹50",

      image: "/assets/ab2e9293-71ab-40d2-817d-62a36088c773.png",
    },

    {
      id: 7,

      name: "Rasgulla",

      description: "Soft cottage cheese balls in sugar syrup.",

      price: "₹45",

      image: "/assets/8b9f2a23-e32f-42d4-b26c-1e72c3ebfea5.png",
    },
  ],

  Kulfis: [
    {
      id: 8,

      name: "Malai Kulfi",

      description: "Traditional Indian ice cream with cardamom.",

      price: "₹60",

      image: "/assets/16af8e06-a05e-4598-8ef0-8f027242d12b.png",
    },

    {
      id: 9,

      name: "Pista Kulfi",

      description: "Pistachio flavored frozen dessert.",

      price: "₹70",

      image: "/assets/b046501f-25d9-4ffe-9156-7dcf95030646.png",
    },
  ],

  Beverages: [
    {
      id: 10,

      name: "Tea",

      description: "Water, tea leaves, milk, sugar, spices.",

      price: "₹30",

      image: "/assets/ab2e9293-71ab-40d2-817d-62a36088c773.png",
    },

    {
      id: 11,

      name: "Coffee",

      description: "Coffee powder, water, milk, sugar.",

      price: "₹30",

      image: "/assets/8b9f2a23-e32f-42d4-b26c-1e72c3ebfea5.png",
    },

    {
      id: 12,

      name: "Goli Soda",

      description: "Carbonated water, sugar, lemon, salt, flavoring.",

      price: "₹40",

      image: "/assets/16af8e06-a05e-4598-8ef0-8f027242d12b.png",
    },

    {
      id: 13,

      name: "Rose Milk",

      description: "Rose syrup, milk, sugar, cream, cardamom, nuts.",

      price: "₹70",

      image: "/assets/b046501f-25d9-4ffe-9156-7dcf95030646.png",
    },
  ],
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function MenuPage(_props: IMenuPageProps) {
  const [activeCategory, setActiveCategory] = useState('Lunch Combos');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navigate = useNavigate(); // Initialize useNavigate

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false); // Close menu on link click
  };

  const MobileNavLink: React.FC<{ path: string; label: string }> = ({ path, label }) => (
    <div
      className="font-ulm text-3xl text-white py-4 cursor-pointer hover:text-primary-gold transition-colors duration-300"
      onClick={() => handleNavigation(path)}
    >
      {label}
    </div>
  );
  
  // Scroll detection to update active category (logic remains the same)
  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.menu-scroll-container');
      if (!scrollContainer) return;

      const containerTop = scrollContainer.getBoundingClientRect().top;
      const threshold = containerTop + 150; 
      
      for (let i = 0; i < categories.length; i++) {
        const category = categories[i];
        const element = document.getElementById(`category-${category.toLowerCase().replace(' ', '-')}`);
        
        if (element) {
          const rect = element.getBoundingClientRect();
          const nextCategory = categories[i + 1];
          const nextElement = nextCategory 
            ? document.getElementById(`category-${nextCategory.toLowerCase().replace(' ', '-')}`)
            : null;
          
          if (rect.top <= threshold) {
            if (nextElement) {
              const nextRect = nextElement.getBoundingClientRect();
              if (nextRect.top > threshold) {
                setActiveCategory(category);
                break;
              }
            } else {
              setActiveCategory(category);
              break;
            }
          }
        }
      }
    };

    const scrollContainer = document.querySelector('.menu-scroll-container');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="w-full min-h-screen bg-primary-dark flex flex-col lg:flex-row">
      
      {/* --- Mobile Full-Screen Overlay Menu --- */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-gray-900 bg-opacity-95 z-50 flex flex-col items-center justify-center p-8"
        >
          <div className="flex flex-col items-center space-y-6">
            <MobileNavLink path="/" label="Home" />
            {/* <MobileNavLink path="/menu" label="Menu" /> */}
            <MobileNavLink path="/shop" label="Shop" />
            <MobileNavLink path="/contact" label="Contact Us" />
            
            <div 
              className="w-64 h-16 rounded-3xl bg-white mt-8 flex flex-col justify-center items-center cursor-pointer hover:bg-primary-gold transition-colors duration-300 group"
              onClick={() => handleNavigation('/invest')}
            >
              <div className="font-ulm text-2xl whitespace-nowrap text-black group-hover:text-white tracking-tight font-medium">
                Own a Fraction
              </div>
            </div>
          </div>
          
          <button 
            onClick={toggleMobileMenu}
            className="absolute top-6 right-6 p-2 text-white focus:outline-none"
            style={{ pointerEvents: 'auto' }}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      )}
      {/* --- END Mobile Full-Screen Overlay Menu --- */}

      {/* Left Panel - Hero Section */}
      <div className="w-full lg:w-1/2 h-64 sm:h-80 lg:h-screen relative">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/5e25bc7b-f834-4577-b67b-3b3086104fd7.png')" }}
        >
          <div className="w-full h-full bg-black bg-opacity-30 flex flex-col justify-between items-start p-4 lg:p-0">
            <div className="flex flex-col items-center w-full lg:flex-1 lg:justify-center">
              {/* Logo Section - Uses /assets/logo.png */}
              <div className="flex justify-center w-full mt-4 lg:mt-11">
                <div className="relative w-[25vw] h-[25vw] max-w-[150px] max-h-[150px] md:w-[15vw] md:h-[15vw] md:max-w-[200px] md:max-h-[200px]">
                  <img 
                    src="/assets/logo.png" 
                    className="w-full h-full absolute p-2 md:p-3"
                    alt="MrKadalai Logo"
                  />
                </div>
              </div>

              {/* Tagline - FLUID TYPOGRAPHY */}
              <div className="flex justify-center w-full mt-8 lg:mt-32">
                <div className="font-satisfy text-center text-[min(4vw,40px)] md:text-[min(3vw,64px)] lg:text-6xl text-primary-gold tracking-tight font-normal">
                  <span>Dive into</span>
                </div>
              </div>

              {/* Main Title - FLUID TYPOGRAPHY */}
              <div className="flex justify-center w-full mt-4 lg:mt-11">
                <div className="font-ulm text-center text-[min(10vw,80px)] md:text-[min(8vw,128px)] lg:text-8xl text-white tracking-tight font-medium">
                  <span>Our Menu</span>
                </div>
              </div>
            </div>

            {/* Navigation Bar - Bottom (Desktop only) */}
            <div className="hidden lg:flex justify-center w-full mb-8 z-20">
              <NavigationBar />
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Continuous Scroll Menu Content */}
      <div className="w-full lg:w-1/2 min-h-screen lg:h-screen bg-primary-dark flex flex-col">
        {/* Mobile Navigation - POSITIONED CORRECTLY */}
        <div className="lg:hidden p-4 z-30"> 
          <NavigationBar 
            isMobileOpen={isMobileMenuOpen} 
            onMobileToggle={toggleMobileMenu}
          />
        </div>

        {/* Category Navigation - IMPROVED SCROLLING/SIZING (Sticky on mobile) */}
        <div className="flex items-center overflow-x-auto space-x-2 sm:space-x-4 p-4 sm:p-6 lg:p-8 pb-2 lg:pb-4 border-b border-gray-700 z-10 sticky top-0 bg-primary-dark/95 backdrop-blur-sm">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                const element = document.getElementById(`category-${category.toLowerCase().replace(' ', '-')}`);
                // Scrolls to the element within the menu-scroll-container, adjusting for sticky elements
                document.querySelector('.menu-scroll-container')?.scrollTo({ top: element!.offsetTop, behavior: 'smooth' });
                setActiveCategory(category);
              }}
              className={`font-ulm text-sm sm:text-base lg:text-lg font-medium transition-all duration-300 whitespace-nowrap px-3 py-1.5 rounded-full ${
                activeCategory === category 
                  ? 'text-primary-gold font-extrabold bg-primary-gold bg-opacity-10' 
                  : 'text-white hover:text-primary-gold hover:font-semibold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Continuous Scrollable Menu Items */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-4 lg:pb-8 menu-scroll-container pt-4">
          <div className="space-y-8 lg:space-y-16">
            {categories.map((category) => (
              <div key={category} id={`category-${category.toLowerCase().replace(' ', '-')}`} className="scroll-mt-[100px]"> {/* Increased scroll-mt for better targeting */}
                <h2 className="font-satisfy text-2xl sm:text-3xl lg:text-4xl text-primary-gold mb-6 lg:mb-12 sticky top-0 bg-primary-dark py-2 lg:py-4 z-10">
                  {category}
                </h2>
                
                <div className="space-y-6 lg:space-y-12">
                  {menuItems[category as keyof typeof menuItems]?.map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 bg-gray-800 bg-opacity-30 p-4 rounded-xl shadow-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-32 lg:w-40 h-32 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-ulm text-lg sm:text-xl lg:text-2xl text-white font-bold mb-2 lg:mb-3">
                          {item.name}
                        </h3>
                        <p className="font-ulm text-sm sm:text-base lg:text-lg text-white leading-relaxed mb-2 lg:mb-4">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex-shrink-0 sm:ml-4 self-end sm:self-center">
                        <span className="font-ulm text-lg sm:text-xl lg:text-2xl text-primary-gold font-bold">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}