import { motion } from "motion/react";
import { Star, MapPin, Phone, Clock, ShieldCheck, Soup, Flame } from "lucide-react";

interface HeroProps {
  onNavTo: (tab: "menu" | "thali" | "reviews" | "info") => void;
  isOpenNow: boolean;
  googleRating: number;
}

export default function Hero({ onNavTo, isOpenNow, googleRating }: HeroProps) {
  return (
    <header className="relative w-full overflow-hidden bg-brand-cream text-brand-dark pt-8 pb-16 md:pb-24 px-4 md:px-12 border-b-8 border-brand-dark">
      {/* Decorative Traditional Subtle Accents */}
      <div className="absolute inset-0 opacity-5 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full border-4 border-brand-spice animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-saffron/20 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 mb-12 border-b-2 border-brand-dark/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-brand-dark flex items-center justify-center shadow-md text-brand-cream">
              <Soup className="w-6 h-6 text-brand-saffron" />
            </div>
            <div className="text-left">
              <span className="text-[10px] uppercase tracking-widest font-extrabold text-brand-spice/70 block">Ludhiana, Punjab</span>
              <h1 className="text-2xl md:text-3xl font-serif font-black tracking-tight text-brand-dark m-0 leading-none uppercase">
                PREM VAISHNU DHABA
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center font-mono text-xs">
            <div className="flex items-center gap-1.5 bg-brand-dark text-white px-4 py-2 rounded-full font-bold">
              <span className={`inline-block w-2.5 h-2.5 rounded-full ${isOpenNow ? "bg-green-400" : "bg-red-500 animate-pulse"}`} />
              <span>{isOpenNow ? "OPEN NOW" : "CLOSED NOW"}</span>
            </div>
            <a 
              href="tel:09914701005" 
              className="flex items-center gap-1.5 bg-brand-spice hover:bg-brand-dark text-white transition px-4 py-2 rounded-full font-bold uppercase tracking-wider"
              id="hero-phone-link"
            >
              <Phone className="w-3.5 h-3.5 text-brand-saffron" />
              <span>099147 01005</span>
            </a>
          </div>
        </div>

        {/* Hero Visual Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-spice/10 border-2 border-brand-spice/30 text-brand-spice text-xs font-black uppercase tracking-wider font-mono"
            >
              <Flame className="w-3.5 h-3.5 text-brand-saffron" />
              <span>Authentic Flavors Since 1990</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif font-black text-brand-dark leading-[0.85] tracking-tight m-0">
                Taste of <br />
                <span className="text-brand-spice italic font-black">Punjab.</span>
              </h2>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-700 text-lg md:text-xl max-w-xl leading-relaxed font-sans font-medium"
            >
              Experience the true heart of Kochar Market Chowk. Traditional slow-cooked Rajma, spiced Paneer Bhurji, and crispy clay-oven Tandoori Rotis brushed with rich yellow country ghee.
            </motion.p>

            {/* Quick Ratings & Specs Panel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-xl py-4"
            >
              <div className="bg-white p-5 rounded-[24px] border border-brand-dark/10 shadow-sm flex flex-col justify-center items-center text-center">
                <div className="flex items-center gap-1">
                  <span className="font-serif font-black text-2xl text-brand-dark">4.77</span>
                  <div className="flex text-brand-saffron text-sm">★★★★★</div>
                </div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">942 Google Reviews</span>
              </div>

              <div className="bg-white p-5 rounded-[24px] border border-brand-dark/10 shadow-sm flex flex-col justify-center items-center text-center">
                <div className="flex items-center gap-1 text-brand-spice">
                  <span className="font-serif font-black text-2xl text-brand-dark">4.3</span>
                  <span className="text-xs text-gray-400 font-bold">/5</span>
                </div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Zomato Rating</span>
              </div>

              <div className="col-span-2 md:col-span-1 bg-brand-spice text-white p-5 rounded-[24px] shadow-sm flex flex-col justify-center items-center text-center">
                <span className="font-mono font-black text-xl text-brand-saffron">₹1–200</span>
                <span className="text-[10px] text-brand-cream/70 font-mono mt-1 uppercase tracking-wider font-bold">Cost Per Person</span>
              </div>
            </motion.div>

            {/* Actions CTA buttons with Bold boundaries */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 w-full pt-4"
            >
              <button
                onClick={() => onNavTo("menu")}
                className="bg-brand-spice hover:bg-brand-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full transition-all shadow-md flex items-center gap-2 cursor-pointer"
                id="cta-explore-menu"
              >
                Explore Live Menu
              </button>
              
              <button
                onClick={() => onNavTo("thali")}
                className="bg-brand-saffron hover:bg-brand-dark text-white font-bold text-xs uppercase tracking-widest px-8 py-4.5 rounded-full transition-all flex items-center gap-2 cursor-pointer shadow-md"
                id="cta-build-thali"
              >
                <span>Thali Builder</span>
                <span className="bg-white/20 text-brand-cream text-[9px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full">NEW</span>
              </button>

              <button
                onClick={() => onNavTo("reviews")}
                className="bg-white hover:bg-brand-dark hover:text-white text-brand-dark font-bold text-xs uppercase tracking-widest px-6 py-4.5 rounded-full transition border-2 border-brand-dark/20 flex items-center gap-2 cursor-pointer"
                id="cta-leave-rating"
              >
                Client Feed
              </button>
            </motion.div>
          </div>

          {/* Interactive Hero Graphic (Clay Oven / Tandoor Simulation) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ transform: "rotateY(-10deg)", opacity: 0 }}
              animate={{ transform: "rotateY(0deg)", opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-sm"
            >
              {/* Platter Visual Grid */}
              <div className="aspect-square rounded-[40px] bg-white p-8 border-4 border-brand-dark shadow-2xl relative flex flex-col justify-between overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-saffron/5 rounded-full blur-2xl pointer-events-none" />
                
                {/* Live Tandoori Glow indicator */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand-saffron" />
                    <span className="font-mono text-[9px] text-brand-dark/60 tracking-wider uppercase font-bold">Wood Tandoor System</span>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-brand-spice" />
                </div>

                <div className="my-auto py-4 text-center flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-4 border-brand-dark flex items-center justify-center bg-brand-cream mb-4 relative shadow-sm">
                    <Flame className="w-8 h-8 text-brand-spice animate-pulse" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-saffron rounded-full text-[10px] flex items-center justify-center text-white font-extrabold font-mono">₹</div>
                  </div>

                  <h3 className="serif-accent text-xl font-black text-brand-dark mb-2 leading-none uppercase">Traditional Thalis</h3>
                  <p className="text-gray-600 text-xs px-2 max-w-xs leading-relaxed font-medium">
                    Assemble fresh Shahi Paneer, Dal Fry, and direct clay-oven flatbreads. Hot, smoky & wholesome.
                  </p>
                </div>

                {/* Local guide */}
                <div className="flex justify-between items-center bg-brand-cream border border-brand-dark/10 rounded-2xl p-4">
                  <div className="text-left">
                    <span className="block text-[8px] text-brand-spice/60 font-mono uppercase font-bold tracking-widest">GET THERE</span>
                    <span className="text-xs text-brand-dark font-black flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-spice" /> Model Gram, Ludhiana
                    </span>
                  </div>
                  <button 
                    onClick={() => onNavTo("info")}
                    className="text-[10px] text-brand-spice hover:text-brand-dark font-mono font-bold tracking-widest uppercase flex items-center gap-1 cursor-pointer"
                    id="find-us-now"
                  >
                    FIND US →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
}
