import { useState, useMemo, useEffect } from "react";
import { MenuItem } from "../types";
import { Trash2, Plus, Sparkles, Check, Flame, RefreshCcw, Copy, X } from "lucide-react";
import { MENU_ITEMS } from "../menuData";

interface ThaliBuilderProps {
  initialSelectedItem?: MenuItem | null;
  onClearInitialSelected?: () => void;
}

export default function ThaliBuilder({ initialSelectedItem, onClearInitialSelected }: ThaliBuilderProps) {
  // Configured states for thali slots
  const [selectedCurry, setSelectedCurry] = useState<MenuItem | null>(null);
  const [selectedDal, setSelectedDal] = useState<MenuItem | null>(null);
  const [selectedBreads, setSelectedBreads] = useState<MenuItem[]>([]);
  const [extraItem, setExtraItem] = useState<MenuItem | null>(null);

  // Custom order confirmation modal state
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  // Auto-capture incoming selection from other components
  useEffect(() => {
    if (initialSelectedItem) {
      if (initialSelectedItem.category === "Special" || (initialSelectedItem.category === "Curry" && !selectedCurry)) {
        setSelectedCurry(initialSelectedItem);
      } else if (initialSelectedItem.category === "Dal") {
        setSelectedDal(initialSelectedItem);
      } else if (initialSelectedItem.category === "Bread") {
        if (selectedBreads.length < 2) {
          setSelectedBreads((prev) => [...prev, initialSelectedItem]);
        } else {
          // Replace second bread if already full
          setSelectedBreads((prev) => [prev[0], initialSelectedItem]);
        }
      } else {
        setExtraItem(initialSelectedItem);
      }

      if (onClearInitialSelected) {
        onClearInitialSelected();
      }
    }
  }, [initialSelectedItem, onClearInitialSelected]);

  // Compute calculated values
  const baseSaladPrice = 0.00;
  const breadPrices = selectedBreads.reduce((sum, b) => sum + b.price, 0);
  const totalPrice = 
    (selectedCurry?.price || 0) + 
    (selectedDal?.price || 0) + 
    breadPrices + 
    (extraItem?.price || 0) + 
    baseSaladPrice;

  // Total Calories simulation
  const totalCalories = useMemo(() => {
    let cal = 65; // default for complimentary chutney/onions
    if (selectedCurry) cal += 270;
    if (selectedDal) cal += 180;
    if (extraItem) cal += 220;
    selectedBreads.forEach((b) => {
      if (b.name.includes("Roti")) cal += 110;
      else if (b.name.includes("Stuffed") || b.name.includes("Parantha")) cal += 250;
      else cal += 170;
    });
    return cal;
  }, [selectedCurry, selectedDal, selectedBreads, extraItem]);

  // Quick reset
  const handleReset = () => {
    setSelectedCurry(null);
    setSelectedDal(null);
    setSelectedBreads([]);
    setExtraItem(null);
  };

  // Group menus for pickers
  const curryOptions = MENU_ITEMS.filter(item => item.category === "Curry" || item.category === "Special");
  const dalOptions = MENU_ITEMS.filter(item => item.category === "Dal");
  const breadOptions = MENU_ITEMS.filter(item => item.category === "Bread");

  const addBread = (item: MenuItem) => {
    if (selectedBreads.length < 3) {
      setSelectedBreads(prev => [...prev, item]);
    }
  };

  const removeBreadAtIndex = (index: number) => {
    setSelectedBreads(prev => prev.filter((_, i) => i !== index));
  };

  const handleCopyTicket = () => {
    const ticketStr = `🍽️ PREM VAISHNU DHABA CUSTOM THALI CONFIGURATION:\n=========================\n${selectedCurry ? `- Curry Choice: ${selectedCurry.name} (₹${selectedCurry.price})\n` : ""}${selectedDal ? `- Dal Choice: ${selectedDal.name} (₹${selectedDal.price})\n` : ""}${selectedBreads.map(b => `- Handmade Bread: ${b.name} (₹${b.price})`).join("\n")}\n- Fresh Salad & Spicy Green Chutney (Complementary)\n=========================\nTOTAL ESTIMATED: ₹${totalPrice.toFixed(2)}`;
    navigator.clipboard.writeText(ticketStr);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  return (
    <section className="py-20 px-4 md:px-12 bg-brand-cream border-b-8 border-brand-dark overflow-hidden" id="custom-thali-builder">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-left mb-16 border-l-8 border-brand-spice pl-6 md:pl-8">
          <span className="text-brand-saffron font-mono text-xs font-black tracking-widest uppercase block mb-1">
            Traditional Steel Platter Chef
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight text-brand-dark m-0 leading-none">
            BUILD YOUR <span className="italic text-brand-spice">DHABA PLATTER.</span>
          </h2>
          <p className="text-gray-650 max-w-2xl text-sm md:text-base leading-relaxed mt-4 font-sans font-medium">
            Configure your perfect traditional Punjabi Thali plate in real-time. Select 1 slow-cooked curry, 1 thick slow-simmered dal, and pair with fresh clay-oven rotis. Sliced raw red onions and fresh mint chutney are complimentary.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Configurator Pickers with high-contrast borders */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Slot A: Curry options */}
            <div className="bg-white border-3 border-brand-dark rounded-[24px] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="text-left">
                  <span className="text-[10px] text-brand-saffron font-mono font-black tracking-widest uppercase">SLOT A</span>
                  <h3 className="text-sm font-serif font-black text-brand-dark uppercase m-0 leading-none mt-1">Select Rich Curry / Paneer</h3>
                </div>
                {selectedCurry && (
                  <button 
                    onClick={() => setSelectedCurry(null)}
                    className="text-brand-spice hover:text-white hover:bg-brand-spice transition text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-2 border-brand-dark px-3 py-1.5 rounded-full"
                    id="remove-curry"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                )}
              </div>

              {selectedCurry ? (
                <div className="bg-brand-cream border-2 border-brand-dark rounded-xl p-4 flex justify-between items-center">
                  <div className="text-left">
                    <span className="text-brand-dark text-sm font-black block uppercase">{selectedCurry.name}</span>
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{selectedCurry.englishName}</span>
                  </div>
                  <span className="font-serif font-black text-base text-brand-spice">₹{selectedCurry.price}</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {curryOptions.slice(0, 6).map((curry) => (
                    <button
                      key={curry.id}
                      onClick={() => setSelectedCurry(curry)}
                      className="bg-brand-cream hover:bg-brand-saffron hover:text-white border-2 border-brand-dark text-xs p-3 rounded-xl text-left transition duration-150 cursor-pointer font-black uppercase tracking-wider"
                      id={`picker-curry-${curry.id}`}
                    >
                      <span className="block truncate font-serif font-black">{curry.name}</span>
                      <span className="font-mono text-[10px] text-brand-spice block mt-1 hover:text-white">₹{curry.price}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Slot B: Dal Option */}
            <div className="bg-white border-3 border-brand-dark rounded-[24px] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="text-left">
                  <span className="text-[10px] text-brand-saffron font-mono font-black tracking-widest uppercase">SLOT B</span>
                  <h3 className="text-sm font-serif font-black text-brand-dark uppercase m-0 leading-none mt-1">Select Traditional Dal</h3>
                </div>
                {selectedDal && (
                  <button 
                    onClick={() => setSelectedDal(null)}
                    className="text-brand-spice hover:text-white hover:bg-brand-spice transition text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-2 border-brand-dark px-3 py-1.5 rounded-full"
                    id="remove-dal"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                )}
              </div>

              {selectedDal ? (
                <div className="bg-brand-cream border-2 border-brand-dark rounded-xl p-4 flex justify-between items-center">
                  <div className="text-left">
                    <span className="text-brand-dark text-sm font-black block uppercase">{selectedDal.name}</span>
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{selectedDal.englishName}</span>
                  </div>
                  <span className="font-serif font-black text-base text-brand-spice">₹{selectedDal.price}</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {dalOptions.map((dal) => (
                    <button
                      key={dal.id}
                      onClick={() => setSelectedDal(dal)}
                      className="bg-brand-cream hover:bg-brand-saffron hover:text-white border-2 border-brand-dark text-xs p-3 rounded-xl text-left transition duration-150 cursor-pointer font-black uppercase tracking-wider"
                      id={`picker-dal-${dal.id}`}
                    >
                      <span className="block truncate font-serif font-black">{dal.name}</span>
                      <span className="font-mono text-[10px] text-brand-spice block mt-1">₹{dal.price}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Slot C: Breads Option */}
            <div className="bg-white border-3 border-brand-dark rounded-[24px] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="text-left">
                  <span className="text-[10px] text-brand-saffron font-mono font-black tracking-widest uppercase">SLOT C (MAX 3)</span>
                  <h3 className="text-sm font-serif font-black text-brand-dark uppercase m-0 leading-none mt-1">Add Handmade Tandoori Breads</h3>
                </div>
                {selectedBreads.length > 0 && (
                  <button 
                    onClick={() => setSelectedBreads([])}
                    className="text-brand-spice hover:text-white hover:bg-brand-spice transition text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border-2 border-brand-dark px-3 py-1.5 rounded-full"
                    id="remove-all-breads"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All
                  </button>
                )}
              </div>

              {/* Bread Picked List */}
              {selectedBreads.length > 0 && (
                <div className="flex flex-wrap gap-2.5 mb-4">
                  {selectedBreads.map((bread, index) => (
                    <div 
                      key={`${bread.id}-${index}`} 
                      className="bg-brand-cream border-2 border-brand-dark rounded-full py-1.5 px-4 flex items-center gap-2"
                      id={`bread-slot-${index}`}
                    >
                      <span className="text-xs text-brand-dark font-black uppercase">{bread.name}</span>
                      <span className="font-serif text-xs text-brand-spice font-black">₹{bread.price}</span>
                      <button 
                        onClick={() => removeBreadAtIndex(index)}
                        className="text-brand-spice hover:text-brand-dark font-black text-xs cursor-pointer ml-1"
                        id={`delete-bread-btn-${index}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Bread Selector Buttons */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {breadOptions.map((bread) => {
                  const isDisabled = selectedBreads.length >= 3;
                  return (
                    <button
                      key={bread.id}
                      onClick={() => addBread(bread)}
                      disabled={isDisabled}
                      className={`border-2 text-xs p-3 rounded-xl text-left transition duration-150 cursor-pointer font-black uppercase tracking-wider ${
                        isDisabled 
                          ? "opacity-30 border-brand-dark/20 text-gray-450 cursor-not-allowed bg-transparent" 
                          : "bg-brand-cream border-brand-dark text-brand-dark hover:bg-brand-saffron hover:text-white"
                      }`}
                      id={`picker-bread-${bread.id}`}
                    >
                      <span className="truncate block font-serif font-black">{bread.name}</span>
                      <span className="font-mono text-[10px] text-brand-spice block mt-1">₹{bread.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Column 2: Steel Thali Visual rendering with bold borders */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border-4 border-brand-dark rounded-[36px] p-8 relative shadow-[8px_8px_0px_0px_#2A1B0E]">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-saffron/5 rounded-full blur-xl pointer-events-none" />

            {/* Platter Visual Element Render */}
            <div className="flex flex-col items-center py-4">
              <div className="relative w-64 h-64 rounded-full bg-gradient-to-r from-gray-200 to-gray-400 border-[10px] border-gray-300 shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Shiny metallic reflection effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none" />
                
                {/* Small central ring representing Thali plate core */}
                <div className="absolute w-[94%] h-[94%] rounded-full border border-gray-400 flex flex-wrap justify-center items-center p-3 relative bg-gray-50/5">
                  
                  {/* Katori (bowl) slot 1: Curry Bowl */}
                  <div className={`absolute top-2 left-6 w-16 h-16 rounded-full border-2 border-gray-400 flex flex-col justify-center items-center p-1 font-sans shadow-inner transition-all ${
                    selectedCurry ? "bg-amber-600" : "bg-gray-300 text-gray-500"
                  }`}>
                    <span className="text-[7px] font-mono tracking-tighter uppercase font-black text-white">Curry</span>
                    <span className="text-[9px] font-bold text-center text-white line-clamp-2 leading-none mt-1">
                      {selectedCurry ? selectedCurry.name : "EMPTY"}
                    </span>
                  </div>

                  {/* Katori (bowl) slot 2: Dal Bowl */}
                  <div className={`absolute top-2 right-6 w-16 h-16 rounded-full border-2 border-gray-400 flex flex-col justify-center items-center p-1 font-sans shadow-inner transition-all ${
                    selectedDal ? "bg-amber-800" : "bg-gray-300 text-gray-500"
                  }`}>
                    <span className="text-[7px] font-mono tracking-tighter uppercase font-black text-white">Dal</span>
                    <span className="text-[9px] font-bold text-center text-white line-clamp-2 leading-none mt-1">
                      {selectedDal ? selectedDal.name : "EMPTY"}
                    </span>
                  </div>

                  {/* Katori slot 3: Salad Bowl (Complimentary!) */}
                  <div className="absolute bottom-6 left-6 w-14 h-14 rounded-full border-2 border-gray-400 bg-emerald-700 flex flex-col justify-center items-center p-1 font-sans shadow-inner">
                    <span className="text-[7px] font-mono uppercase font-black text-white/90">Salad</span>
                    <span className="text-[8px] font-bold text-center text-white leading-none mt-0.5">
                      Onions
                    </span>
                  </div>

                  {/* Center stage slot: Clay-Oven Rotis / Paranthas */}
                  <div className={`w-28 h-28 rounded-full border-2 border-gray-400 flex flex-col justify-center items-center p-2 text-center transition-all shadow-md ${
                    selectedBreads.length > 0 ? "bg-amber-100 text-brand-dark scale-105 border-neutral-400" : "bg-gray-100 text-gray-400"
                  }`}>
                    <span className="text-[9px] font-mono uppercase font-black tracking-wider text-brand-spice">BREADS</span>
                    {selectedBreads.length > 0 ? (
                      <div className="mt-1">
                        <span className="text-[10px] font-black block leading-none text-brand-dark uppercase">
                          {selectedBreads[0].name}
                        </span>
                        {selectedBreads.length > 1 && (
                          <span className="text-[9px] font-bold text-brand-spice block mt-1">
                            + {selectedBreads.length - 1} MORE
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-[9px] font-semibold text-gray-400 mt-1">NONE</span>
                    )}
                  </div>

                </div>
              </div>

              {/* Quick Specs Overview details */}
              <div className="flex gap-4 items-center justify-center font-mono mt-6 text-xs">
                <span className="flex items-center gap-1 bg-brand-cream border-2 border-brand-dark py-1.5 px-3.5 rounded-full text-brand-dark font-bold">
                  <Flame className="w-3.5 h-3.5 text-brand-saffron" />
                  <span>{totalCalories} kCal</span>
                </span>
                
                <span className="flex items-center gap-1 bg-green-100 border-2 border-green-800 py-1.5 px-3.5 rounded-full text-green-950 font-bold">
                  <Check className="w-3.5 h-3.5 text-green-700" />
                  <span>PURE VEG</span>
                </span>
              </div>
            </div>

            {/* Price breakdown block */}
            <div className="border-t-2 border-brand-dark/10 pt-6 mt-6 text-left">
              <div className="space-y-2 font-sans mb-6 text-xs">
                <div className="flex justify-between items-center text-gray-500 font-medium">
                  <span>Selected Curry Style</span>
                  <span className="font-mono text-brand-dark font-bold">₹{selectedCurry?.price ? selectedCurry.price.toFixed(2) : "0.00"}</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-medium">
                  <span>Traditional Spiced Dal</span>
                  <span className="font-mono text-brand-dark font-bold">₹{selectedDal?.price ? selectedDal.price.toFixed(2) : "0.00"}</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-medium">
                  <span>Clay-Oven Handmade Breads ({selectedBreads.length})</span>
                  <span className="font-mono text-brand-dark font-bold">₹{breadPrices.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-gray-500 font-medium">
                  <span>Complementary Onions & Mint Humour</span>
                  <span className="font-mono text-green-700 text-xs uppercase tracking-widest font-black">COMPLIMENTARY</span>
                </div>
                
                <div className="h-0.5 bg-brand-dark/10 my-3" />
                
                <div className="flex justify-between items-center font-serif font-black text-brand-dark">
                  <span className="text-sm uppercase tracking-wide">Estimated Plate Cost</span>
                  <span className="font-mono text-2xl text-brand-spice">₹{totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleReset}
                  className="bg-brand-cream hover:bg-brand-dark hover:text-white text-brand-dark p-3 rounded-xl transition cursor-pointer border-2 border-brand-dark"
                  title="Reset plate configuration"
                  id="reset-thali-builder"
                >
                  <RefreshCcw className="w-5 h-5" />
                </button>

                <button
                  onClick={() => setShowConfirmModal(true)}
                  disabled={!selectedCurry && !selectedDal && selectedBreads.length === 0}
                  className={`flex-1 text-center font-black text-xs uppercase tracking-widest py-4 rounded-xl transition border-2 border-brand-dark cursor-pointer flex items-center justify-center gap-1.5 shadow-md ${
                    (!selectedCurry && !selectedDal && selectedBreads.length === 0)
                      ? "opacity-30 cursor-not-allowed text-gray-400 bg-transparent border-brand-dark/20"
                      : "bg-brand-saffron hover:bg-brand-dark hover:text-white text-white"
                  }`}
                  id="order-custom-thali"
                >
                  Confirm & View Recipe
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Thali Order Success Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/70 backdrop-blur-sm">
          <div 
            className="bg-brand-cream rounded-[36px] p-8 w-full max-w-lg relative shadow-2xl border-4 border-brand-dark text-left"
            id="thali-confirm-dialog"
          >
            <button
              onClick={() => setShowConfirmModal(false)}
              className="absolute top-5 right-5 text-brand-dark hover:bg-brand-spice hover:text-white p-2 rounded-full font-black cursor-pointer border-2 border-brand-dark bg-white transition"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="serif-accent text-3xl font-serif font-black text-brand-dark uppercase m-0 leading-tight">
              Thali Plate Recipe
            </h3>
            <p className="text-xs text-brand-spice uppercase font-mono tracking-widest font-black block mt-1">
              Prem Vaishnu Dhaba custom configuration
            </p>

            <div className="h-0.5 bg-brand-dark/10 my-4" />

            <div className="bg-white rounded-2xl p-5 border-2 border-brand-dark font-mono text-xs text-brand-dark mb-6 space-y-2">
              <p className="font-bold border-b border-brand-dark/10 pb-2 mb-2">🍽️ PLATTER SUMMARY DETAILS:</p>
              
              {selectedCurry ? (
                <div className="flex justify-between">
                  <span>• CURRY: {selectedCurry.name}</span>
                  <span className="font-bold">₹{selectedCurry.price.toFixed(2)}</span>
                </div>
              ) : (
                <p className="text-gray-400">• Curry Slot: [Unselected]</p>
              )}

              {selectedDal ? (
                <div className="flex justify-between">
                  <span>• LENTIL: {selectedDal.name}</span>
                  <span className="font-bold">₹{selectedDal.price.toFixed(2)}</span>
                </div>
              ) : (
                <p className="text-gray-400">• Dal Slot: [Unselected]</p>
              )}

              {selectedBreads.length > 0 ? (
                selectedBreads.map((b, i) => (
                  <div key={i} className="flex justify-between">
                    <span>• BREAD: {b.name}</span>
                    <span className="font-bold">₹{b.price.toFixed(2)}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">• Bread Slot: [No Breads - Add rotis/naan!]</p>
              )}

              <div className="flex justify-between text-emerald-800">
                <span>• Complementary Onion Salad & Spicy Mint Saffron Humour</span>
                <span className="font-black uppercase tracking-wider text-[10px]">Complimentary</span>
              </div>

              <div className="h-px bg-brand-dark/10 my-2 pt-2" />
              <div className="flex justify-between text-sm font-black border-t border-brand-dark/20 pt-2 text-brand-spice">
                <span>TOTAL COST RATE ESTIMATED</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <p className="text-xs text-gray-500 font-semibold mb-6">
              Show this recipe specs to the cook at the checkout counter of Kochar Market Chowk to cook your fresh custom combination!
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleCopyTicket}
                className="flex-1 bg-brand-saffron hover:bg-brand-dark text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl border-2 border-brand-dark transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                <span>{copiedText ? "COPIED TO CLIPBOARD!" : "COPY RECIPE TEXT"}</span>
              </button>

              <button
                onClick={() => setShowConfirmModal(false)}
                className="bg-white hover:bg-brand-dark hover:text-white text-brand-dark font-black text-xs uppercase tracking-widest py-4 px-6 rounded-xl border-2 border-brand-dark transition cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
