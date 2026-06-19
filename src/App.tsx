/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { MenuItem } from "./types";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import ThaliBuilder from "./components/ThaliBuilder";
import ReviewsSection from "./components/ReviewsSection";
import InfoSection from "./components/InfoSection";
import { Soup, Utensils, Heart, Clock, ArrowUpCircle } from "lucide-react";

export default function App() {
  const [selectedItemForThali, setSelectedItemForThali] = useState<MenuItem | null>(null);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [currentLocalTime, setCurrentLocalTime] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Check if restaurant is open based on typical Ludhiana Indian local time hours (8:00 AM to 11:30 PM)
  useEffect(() => {
    const updateTimeState = () => {
      const now = new Date();
      
      // Target India Standard Time (IST - UTC+5:30)
      const options = { timeZone: "Asia/Kolkata", hour12: false };
      const istString = now.toLocaleTimeString("en-IN", options);
      const [hours, minutes] = istString.split(":").map(Number);

      // Check range: 8:00 to 23:30 (11:30 PM)
      const isServing = (hours > 8 || (hours === 8 && minutes >= 0)) && 
                        (hours < 23 || (hours === 23 && minutes <= 30));
      
      setIsOpenNow(isServing);

      // Nicely format India current local time for visualization
      const displayOptions = {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        weekday: "short"
      } as const;
      
      setCurrentLocalTime(now.toLocaleTimeString("en-IN", displayOptions));
    };

    updateTimeState();
    const interval = setInterval(updateTimeState, 15000);
    return () => clearInterval(interval);
  }, []);

  // Monitor viewport scroll to toggle "back to top" widget
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Interactive smooth scrolling helper linking tabs
  const handleNavigationScroll = (sectionName: "menu" | "thali" | "reviews" | "info") => {
    let targetId = "";
    if (sectionName === "menu") targetId = "live-menu-section";
    if (sectionName === "thali") targetId = "custom-thali-builder";
    if (sectionName === "reviews") targetId = "reviews-ratings-section";
    if (sectionName === "info") targetId = "contact-info-section";

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Callback when item gets selected from standard menu section
  const handleAddItemToThali = (item: MenuItem) => {
    setSelectedItemForThali(item);
    
    // Smooth scroll down to Thali Builder right away so they see it get added! Excellent UX!
    handleNavigationScroll("thali");
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col font-sans select-none antialiased text-brand-dark">
      
      {/* Heavy Colored Accent Top Ribbon */}
      <div className="w-full h-2.5 bg-brand-saffron" />

      {/* Hero Visual Area */}
      <Hero 
        onNavTo={handleNavigationScroll} 
        isOpenNow={isOpenNow}
        googleRating={4.77}
      />

      {/* Sticky Navigation Bar with Bold heavy line borders */}
      <nav className="sticky top-0 z-40 bg-white border-b-4 border-brand-dark shadow-sm px-4 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 cursor-pointer text-left"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center text-brand-cream">
              <Soup className="w-4.5 h-4.5 text-brand-saffron" />
            </div>
            <span className="font-serif font-black text-base tracking-tight text-brand-dark uppercase">
              PREM VAISHNU
            </span>
          </button>

          {/* Nav Links with bold typeface buttons */}
          <div className="flex items-center gap-1 sm:gap-2.5 text-xs font-black uppercase tracking-wider">
            <button 
              onClick={() => handleNavigationScroll("menu")}
              className="px-4 py-2 hover:bg-brand-cream rounded-full transition cursor-pointer flex items-center gap-1.5 text-brand-dark"
              id="nav-menu"
            >
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
            <button 
              onClick={() => handleNavigationScroll("thali")}
              className="px-4 py-2 bg-brand-saffron hover:bg-brand-dark hover:text-white text-white rounded-full transition cursor-pointer flex items-center gap-1.5 border-2 border-brand-dark shadow-sm"
              id="nav-thali"
            >
              <Heart className="w-3.5 h-3.5 fill-white text-white" />
              <span>Plate Builder</span>
            </button>
            <button 
              onClick={() => handleNavigationScroll("reviews")}
              className="px-4 py-2 hover:bg-brand-cream rounded-full transition cursor-pointer text-brand-dark"
              id="nav-reviews"
            >
              Reviews
            </button>
            <button 
              onClick={() => handleNavigationScroll("info")}
              className="px-4 py-2 hover:bg-brand-cream rounded-full transition cursor-pointer text-brand-dark"
              id="nav-info"
            >
              Info
            </button>
          </div>

          {/* Time indicator */}
          <div className="hidden lg:flex items-center gap-1 text-[10px] font-mono font-bold tracking-widest text-brand-dark/50 uppercase">
            <Clock className="w-3.5 h-3.5 text-brand-spice" />
            <span>IST: {currentLocalTime || "Ludhiana, IN"}</span>
          </div>
        </div>
      </nav>

      {/* Main Content Areas */}
      <main className="flex-1">
        
        {/* Section A: Live Menu Card lists */}
        <MenuSection onAddItemToThali={handleAddItemToThali} />

        {/* Section B: Custom Thali Platter Canvas */}
        <ThaliBuilder 
          initialSelectedItem={selectedItemForThali}
          onClearInitialSelected={() => setSelectedItemForThali(null)}
        />

        {/* Section C: Live customer comments & reviews */}
        <ReviewsSection />

        {/* Section D: Landmark locator / schedules */}
        <InfoSection 
          isOpenNow={isOpenNow}
          currentLocalTime={currentLocalTime}
        />

      </main>

      {/* Styled Brand-heavy Footer Block */}
      <footer className="bg-brand-dark py-14 px-4 md:px-12 text-white/50 text-xs border-t-8 border-brand-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left font-sans">
            <h4 className="serif-accent text-lg font-serif font-black text-white tracking-widest leading-none m-0 uppercase">PREM VAISHNU DHABA</h4>
            <p className="text-[10px] font-mono text-brand-saffron mt-2 m-0 uppercase tracking-widest">LUDHIANA&apos;S CHOSEN FRESH VEGETARIAN JUNCTION</p>
          </div>
          <div className="text-center md:text-right text-[10px] uppercase font-mono tracking-widest">
            <p className="m-0 text-white/75 font-black">© 2026 Prem Vaishnu Dhaba. All Rights Reserved.</p>
            <p className="m-0 mt-2 text-white/40">Kochar Market Chowk, Ludhiana. Backed with Cloud Firebase Synced visitor logs.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Widget toggle button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-brand-dark hover:bg-brand-saffron hover:text-white text-brand-saffron p-3.5 rounded-full cursor-pointer shadow-2xl border-2 border-brand-dark flex items-center justify-center transition-all hover:scale-110 z-50"
          title="Scroll back to top"
          id="scroll-to-top-button"
        >
          <ArrowUpCircle className="w-7 h-7" />
        </button>
      )}

    </div>
  );
}
