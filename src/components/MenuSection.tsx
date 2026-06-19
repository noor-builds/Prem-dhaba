import { useState, useMemo } from "react";
import { MenuItem } from "../types";
import { MENU_ITEMS } from "../menuData";
import { Search, Flame, Sparkles, Filter, Leaf, Info, Star } from "lucide-react";

interface MenuSectionProps {
  onAddItemToThali: (item: MenuItem) => void;
}

export default function MenuSection({ onAddItemToThali }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Curry" | "Dal" | "Bread" | "Special">("All");
  const [selectedItemDetail, setSelectedItemDetail] = useState<MenuItem | null>(null);

  // Filter items based on category and search query
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Matches category
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      // Matches search query
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        item.name.toLowerCase().includes(query) || 
        item.englishName.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Categories metadata
  const categories = [
    { key: "All", label: "Full Menu", icon: Sparkles },
    { key: "Special", label: "Saffron Specials", icon: Star },
    { key: "Curry", label: "Special Curries", icon: Filter },
    { key: "Dal", label: "Authentic Dals", icon: Flame },
    { key: "Bread", label: "Clay Oven Breads", icon: Leaf },
  ] as const;

  return (
    <section className="py-20 px-4 md:px-12 bg-white border-b-8 border-brand-dark" id="live-menu-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-left mb-16 border-l-8 border-brand-saffron pl-6 md:pl-8">
          <span className="text-brand-spice font-mono text-xs font-black tracking-widest uppercase block mb-1">
            Prem Vaishnu Fresh Cooking
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight text-brand-dark m-0 leading-none">
            OUR STREET <span className="italic text-brand-spice">LIVE MENU.</span>
          </h2>
          <p className="text-gray-600 max-w-2xl text-sm md:text-base leading-relaxed mt-4 font-sans font-medium">
            Explore legendary vegetarian staples prepared fresh every single morning. We cook standard with premium vegetables and brush all breads with melted natural Amul butter.
          </p>
        </div>

        {/* Filter Bar & Search Input with High-Contrast Solid Borders */}
        <div className="bg-brand-cream p-6 rounded-[32px] border-4 border-brand-dark shadow-[8px_8px_0px_0px_#2A1B0E] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 mb-12">
          
          {/* Categories Tab selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-none w-full lg:w-auto">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all border-2 border-brand-dark cursor-pointer ${
                    isActive 
                      ? "bg-brand-dark text-white shadow-sm" 
                      : "bg-white hover:bg-brand-spice hover:text-white text-brand-dark"
                  }`}
                  id={`cat-btn-${cat.key}`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? "text-brand-saffron" : "text-brand-spice"}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search box with solid details */}
          <div className="relative w-full lg:w-80">
            <Search className="absolute left-4 top-4.5 w-4.5 h-4.5 text-brand-dark" />
            <input
              type="text"
              placeholder="SEARCH PUNJABI FOOD..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-3 border-brand-dark rounded-full py-3.5 pl-11 pr-12 text-xs font-black tracking-wider text-brand-dark placeholder-brand-dark/50 uppercase focus:outline-none focus:ring-0 focus:bg-brand-cream transition-all"
              id="menu-search-input"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-3 bg-brand-spice hover:bg-brand-dark text-white text-[9px] uppercase font-mono font-black tracking-wider rounded-lg px-2.5 py-1.5 cursor-pointer"
                id="clear-search"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-brand-cream rounded-[32px] py-16 px-6 text-center border-4 border-dashed border-brand-dark/25">
            <span className="text-5xl block animate-bounce">🍲</span>
            <h3 className="text-brand-dark font-serif font-black mt-4 text-xl uppercase">No Matching Dishes Found</h3>
            <p className="text-gray-500 text-xs mt-1 font-medium">Try another keyword name or choose a different category filter from above.</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="mt-6 bg-brand-dark hover:bg-brand-spice text-white font-black text-xs uppercase tracking-widest px-6 py-3 rounded-full cursor-pointer transition-all"
              id="reset-filters"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const chilies = Array.from({ length: item.spicyLevel });
              return (
                <div 
                  key={item.id}
                  className="bg-white rounded-[28px] p-6 border-3 border-brand-dark hover:shadow-[6px_6px_0px_0px_rgb(245,130,32)] transition-all duration-350 flex flex-col justify-between group"
                  id={`item-card-${item.id}`}
                >
                  <div>
                    {/* Header: Class labels & Pricing */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`inline-flex items-center gap-1.5 text-[9px] font-black font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border-2 border-brand-dark ${
                        item.category === "Special" 
                          ? "bg-amber-100 text-amber-950" 
                          : "bg-emerald-100 text-emerald-950"
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {item.category}
                      </span>
                      <span className="font-serif font-black text-lg text-brand-spice">
                        ₹{item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Dish Name */}
                    <h3 className="text-lg font-serif font-black text-brand-dark m-0 group-hover:text-brand-saffron transition duration-200 uppercase">
                      {item.name}
                    </h3>
                    
                    {/* English translation name */}
                    <p className="text-[11px] font-mono font-bold text-gray-400 mt-1 truncate uppercase tracking-wider">
                      {item.englishName}
                    </p>

                    {/* Description */}
                    <p className="text-gray-600 text-xs leading-relaxed mt-3 line-clamp-3 font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Interactive Area */}
                  <div className="flex items-center justify-between border-t border-brand-dark/10 pt-4 mt-6">
                    {/* Spicy Level Indicator */}
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-gray-400 font-mono font-bold uppercase tracking-wider">SPICE:</span>
                      <div className="flex items-center gap-0.5">
                        {chilies.map((_, i) => (
                          <Flame key={i} className="w-3.5 h-3.5 text-brand-saffron fill-brand-saffron animate-pulse" />
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedItemDetail(item)}
                        className="bg-brand-cream hover:bg-brand-dark hover:text-white text-brand-dark p-2.5 rounded-xl transition-colors cursor-pointer border-2 border-brand-dark"
                        title="Ingredients details info"
                        id={`btn-info-${item.id}`}
                      >
                        <Info className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onAddItemToThali(item)}
                        className="bg-brand-saffron hover:bg-brand-dark text-white hover:text-white text-xs px-4 py-2 rounded-xl font-black uppercase tracking-wider transition duration-200 cursor-pointer flex items-center gap-1.5 border-2 border-brand-dark"
                        id={`btn-add-${item.id}`}
                      >
                        <span>Add</span>
                        <span className="font-mono text-sm leading-none">+</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Interactive Item Details Dialog Modal */}
        {selectedItemDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/70 backdrop-blur-sm">
            <div 
              className="bg-brand-cream rounded-[36px] p-8 w-full max-w-md relative shadow-2xl border-4 border-brand-dark"
              id="menu-detail-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItemDetail(null)}
                className="absolute top-5 right-5 text-brand-dark hover:bg-brand-spice hover:text-white p-2 rounded-full font-black cursor-pointer border-2 border-brand-dark bg-white transition"
                id="close-modal-detail"
              >
                ✕
              </button>

              <div className="text-left mt-2">
                <span className="inline-flex items-center gap-1.5 bg-brand-dark text-white border-2 border-brand-dark rounded-full px-3.5 py-1 text-[9px] font-black font-mono uppercase tracking-wider mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Vegetarian · {selectedItemDetail.category}
                </span>

                <h3 className="serif-accent text-3xl font-serif font-black text-brand-dark m-0 leading-tight uppercase">
                  {selectedItemDetail.name}
                </h3>
                <span className="text-xs text-brand-spice uppercase font-mono tracking-widest font-black block mt-1">
                  {selectedItemDetail.englishName}
                </span>

                <div className="h-0.5 bg-brand-dark/10 my-5" />

                <label className="block text-[9px] text-brand-dark/50 font-mono uppercase tracking-widest font-black mb-1">
                  Dish Description
                </label>
                <p className="text-gray-800 text-sm leading-relaxed mb-6 font-medium">
                  {selectedItemDetail.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6 bg-white rounded-2xl p-4 border-2 border-brand-dark font-mono text-xs text-brand-dark">
                  <div>
                    <span className="block text-[8px] text-gray-400 uppercase font-bold tracking-wider">PRICE RATE</span>
                    <span className="text-xl font-serif font-black text-brand-spice">₹{selectedItemDetail.price.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-gray-400 uppercase font-bold tracking-wider">SPICINESS</span>
                    <span className="flex items-center gap-1 font-black text-xs uppercase mt-1">
                      {selectedItemDetail.spicyLevel === 1 && "Mild Accent"}
                      {selectedItemDetail.spicyLevel === 2 && "Medium Fire"}
                      {selectedItemDetail.spicyLevel === 3 && "Full Punjabi"}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => {
                      onAddItemToThali(selectedItemDetail);
                      setSelectedItemDetail(null);
                    }}
                    className="w-full bg-brand-saffron hover:bg-brand-dark text-white hover:text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl border-2 border-brand-dark transition cursor-pointer flex items-center justify-center gap-2"
                    id="modal-add-to-thali"
                  >
                    Add to custom thali plate
                  </button>
                  
                  <button
                    onClick={() => setSelectedItemDetail(null)}
                    className="w-full bg-white hover:bg-brand-dark hover:text-white text-brand-dark font-black text-xs uppercase tracking-widest py-3.5 rounded-xl border-2 border-brand-dark transition cursor-pointer"
                    id="modal-close-action"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
