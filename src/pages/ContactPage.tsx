import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Added for Mobile Nav Links
import NavigationBar from '../components/NavigationBar';

export type IContactPageProps = object;

export default function ContactPage(_props: IContactPageProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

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
      {/* --- END Mobile Full-Screen Overlay Menu --- */}

      {/* Left Panel - Hero Section */}
      <div className="w-full lg:w-1/2 h-64 sm:h-80 lg:h-screen relative">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/5077a510-037c-45be-8087-666f3a484684.png')" }}
        >
          <div className="w-full h-full bg-black bg-opacity-80 flex flex-col justify-between items-start p-4 lg:p-0">
            <div className="flex flex-col items-center w-full lg:flex-1 lg:justify-center">
              {/* Logo Section - Uses /assets/logo.png */}
              <div className="flex justify-center w-full mt-4 lg:mt-11">
                <div className="relative w-[15vw] h-[15vw] max-w-[100px] max-h-[100px] md:w-[10vw] md:h-[10vw] md:max-w-[150px] md:max-h-[150px]">
                  <img 
                    src="/assets/logo.png" 
                    className="w-full h-full absolute p-2 md:p-3"
                    alt="MrKadalai Logo"
                  />
                  {/* Removed complex nested logo icons to clean up unnecessary complexity/non-responsive fixed positioning */}
                </div>
              </div>

              {/* Main Title - FLUID TYPOGRAPHY */}
              <div className="flex justify-center w-full mt-8 lg:mt-8">
                <div className="font-ulm text-center text-[min(10vw,48px)] lg:text-6xl text-white tracking-tight font-bold">
                  <span>Contact Us</span>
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

      {/* Right Panel - Contact Form */}
      <div className="w-full lg:w-1/2 min-h-screen lg:h-screen bg-primary-dark flex flex-col p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full">
          {/* Mobile Navigation - POSITIONED CORRECTLY */}
          <div className="lg:hidden mb-6 z-30"> 
            <NavigationBar 
                isMobileOpen={isMobileMenuOpen} 
                onMobileToggle={toggleMobileMenu}
            />
          </div>

          {/* Header - FLUID TYPOGRAPHY */}
          <div className="mb-6 lg:mb-8">
            <h1 className="font-ulm text-2xl sm:text-3xl lg:text-4xl text-white font-extrabold mb-4 lg:mb-8 tracking-tight">
              Contact Us
            </h1>
            <p className="font-ulm text-base sm:text-lg lg:text-xl text-white font-medium leading-relaxed tracking-tight">
              We'd love to hear from you! Whether you have questions, feedback, or business inquiries, feel free to reach out
            </p>
          </div>

          {/* Contact Form - IMPROVED RESPONSIVE SPACING */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-12">
            {/* ... (Form structure remains the same, using responsive flex layout) ... */}
            <div className="flex flex-col sm:flex-row sm:space-x-4 lg:space-x-7 space-y-6 sm:space-y-0">
              <div className="flex-1">
                <label className="block font-ulm text-lg lg:text-xl text-white font-medium mb-2 lg:mb-4 tracking-tight">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full h-10 lg:h-12 rounded-lg border border-white bg-primary-dark text-white px-3 lg:px-4 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block font-ulm text-lg lg:text-xl text-white font-medium mb-2 lg:mb-4 tracking-tight">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full h-10 lg:h-12 rounded-lg border border-white bg-primary-dark text-white px-3 lg:px-4 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:space-x-4 lg:space-x-7 space-y-6 sm:space-y-0">
              <div className="flex-1">
                <label className="block font-ulm text-lg lg:text-xl text-white font-medium mb-2 lg:mb-4 tracking-tight">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full h-10 lg:h-12 rounded-lg border border-white bg-primary-dark text-white px-3 lg:px-4 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block font-ulm text-lg lg:text-xl text-white font-medium mb-2 lg:mb-4 tracking-tight">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full h-10 lg:h-12 rounded-lg border border-white bg-primary-dark text-white px-3 lg:px-4 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-ulm text-lg lg:text-xl text-white font-medium mb-2 lg:mb-4 tracking-tight">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full rounded-lg border border-white bg-primary-dark text-white px-3 lg:px-4 py-2 lg:py-3 focus:outline-none focus:border-primary-gold transition-colors duration-300 resize-none"
                required
              />
            </div>

            {/* Submit Button - IMPROVED RESPONSIVE HEIGHT/TEXT */}
            <button
              type="submit"
              className="w-full h-14 lg:h-20 rounded-2xl bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-primary-gold hover:to-yellow-400 transition-all duration-300 flex items-center justify-center group"
            >
              <span className="font-ulm text-xl sm:text-2xl lg:text-4xl text-white font-bold tracking-tight group-hover:scale-105 transition-transform duration-300">
                Submit
              </span>
            </button>
          </form>

          {/* Footer Text */}
          <div className="mt-8 lg:mt-16 text-center pb-8">
            <p className="font-satisfy text-xl lg:text-3xl text-primary-gold tracking-tight">
              General & Franchise Enquiries
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}