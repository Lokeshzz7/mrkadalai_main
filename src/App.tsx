import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import MenuPage from './pages/MenuPage';
import ContactPage from './pages/ContactPage';
import OwnAFractionPage from './pages/OwnAFractionPage';

// Page transition variants (remains the same)
const pageVariants = {
  initial: {
    opacity: 0,
    x: 50
  },
  in: {
    opacity: 1,
    x: 0
  },
  out: {
    opacity: 0,
    x: -50
  }
};

const pageTransition = {
  type: "tween" as const,
  ease: "anticipate" as const,
  duration: 0.4
};

// Animated Routes wrapper
function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <LandingPage />
            </motion.div>
          } 
        />
        <Route 
          path="/menu" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <MenuPage />
            </motion.div>
          } 
        />
        {/* NEW SHOP ROUTE */}
        <Route 
          path="/shop" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                {/* Ensure text is responsive */}
                <div className="text-white text-3xl sm:text-4xl lg:text-5xl font-ulm p-4 text-center">Shop Page - Coming Soon</div>
              </div>
            </motion.div>
          } 
        />
        <Route 
          path="/contact" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <ContactPage />
            </motion.div>
          } 
        />
        <Route 
          path="/invest" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <OwnAFractionPage />
            </motion.div>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

export default App;