import { useState } from "react";
import { Phone, MapPin, Clock, Navigation, Check, Calendar, TrendingUp } from "lucide-react";

interface InfoSectionProps {
  isOpenNow: boolean;
  currentLocalTime: string;
}

export default function InfoSection({ isOpenNow, currentLocalTime }: InfoSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [selectedDay, setSelectedDay] = useState<"Weekday" | "Weekend">("Weekday");

  const addressText = "VRWQ+R87, Kochar Market Chowk, New Model Town, Model Gram, Ludhiana, Punjab 141001";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressText);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  // Busy profile simulator (Percentage heights)
  const weekdayHourlyDensity = [
    { hour: "8 AM", density: 15, label: "Usually not too busy · No wait" },
    { hour: "10 AM", density: 30, label: "Mild breakfast crowd" },
    { hour: "12 PM", density: 65, label: "Busy lunch service" },
    { hour: "2 PM", density: 80, label: "Peak hours · 5m wait" },
    { hour: "4 PM", density: 25, label: "Usually quiet" },
    { hour: "6 PM", density: 55, label: "Pre-dinner takeaway rush" },
    { hour: "8 PM", density: 95, label: "Peak dinner rush · 15m wait" },
    { hour: "10 PM", density: 70, label: "Steady late night diners" }
  ];

  const weekendHourlyDensity = [
    { hour: "8 AM", density: 35, label: "Steady morning walkers" },
    { hour: "10 AM", density: 60, label: "Popular parantha breakfasts" },
    { hour: "12 PM", density: 85, label: "Crowded weekend lunch" },
    { hour: "2 PM", density: 95, label: "Peak weekend lunch rush" },
    { hour: "4 PM", density: 45, label: "Usually quiet" },
    { hour: "6 PM", density: 75, label: "Busy takeaway orders" },
    { hour: "8 PM", density: 100, label: "Extremely crowded · 20m wait" },
    { hour: "10 PM", density: 90, label: "Late night diners rush" }
  ];

  const selectedHourlyDensity = selectedDay === "Weekday" ? weekdayHourlyDensity : weekendHourlyDensity;

  return (
    <section className="py-20 px-4 md:px-12 bg-white border-b-8 border-brand-dark text-left" id="contact-info-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title with custom brand layout */}
        <div className="text-left mb-16 border-l-8 border-brand-saffron pl-6 md:pl-8">
          <span className="text-brand-spice font-mono text-xs font-black tracking-widest uppercase block mb-1">
            Visit Prem Vaishnu Dhaba
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black tracking-tight text-brand-dark m-0 leading-none">
            HOURS & <span className="italic text-brand-spice">LOCATION.</span>
          </h2>
          <p className="text-gray-650 max-w-2xl text-sm md:text-base leading-relaxed mt-4 font-sans font-medium">
            Located directly at the historic Kochar Market Chowk in Ludhiana. Plan your visit during cooking peak hours or order fresh takeaway.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Card 1: Map Coordinates & Coordinates detail (Left column) */}
          <div className="lg:col-span-6 bg-brand-cream rounded-[32px] p-6 md:p-8 border-3 border-brand-dark flex flex-col justify-between shadow-[6px_6px_0px_0px_#2A1B0E]">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white border-2 border-brand-dark text-brand-spice rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-brand-saffron" />
                </div>
                <div>
                  <h3 className="serif-accent font-serif font-black text-brand-dark text-xl m-0 uppercase">Our Landmark Address</h3>
                  <span className="text-[10px] text-brand-spice font-mono font-black uppercase tracking-wider block mt-0.5">LUDHIANA, PUNJAB</span>
                </div>
              </div>

              {/* Physical Coordinates block with heavy box frame */}
              <div className="space-y-4 text-xs font-sans font-medium text-brand-dark/90 leading-relaxed bg-white border-2 border-brand-dark rounded-2xl p-5">
                <p className="m-0 font-bold uppercase tracking-tight text-brand-dark text-sm leading-normal">
                  {addressText}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <button
                    onClick={handleCopyAddress}
                    className="bg-brand-cream hover:bg-brand-dark hover:text-white text-brand-dark text-[10px] px-4 py-2 rounded-full border-2 border-brand-dark transition font-mono font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
                    id="copy-address-action"
                  >
                    {copiedAddress ? <Check className="w-3.5 h-3.5 text-green-600" /> : null}
                    <span>{copiedAddress ? "COPIED VALUE!" : "COPY DIRECTIONS"}</span>
                  </button>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Prem+Vaishnu+Dhaba+Kochar+Market+Ludhiana"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-saffron hover:bg-brand-dark text-white text-[10px] px-4 py-2 rounded-full border-2 border-brand-dark transition font-mono font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
                    id="find-maps-route"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>OPEN IN GOOGLE MAPS</span>
                  </a>
                </div>
              </div>

              {/* Quick Contact & Details */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 bg-white rounded-2xl border-2 border-brand-dark text-left">
                  <span className="text-[9px] text-gray-400 font-mono font-black uppercase tracking-widest block">TELEPHONE</span>
                  <a href="tel:09914701005" className="text-brand-dark font-serif font-black text-sm block mt-1 hover:text-brand-spice hover:underline transition">
                    099147 01005
                  </a>
                </div>

                <div className="p-4 bg-white rounded-2xl border-2 border-brand-dark text-left">
                  <span className="text-[9px] text-gray-400 font-mono font-black uppercase tracking-widest block">PREPARATIONS</span>
                  <span className="text-brand-dark font-serif font-black text-sm block mt-1">
                    Amul Yellow Ghee
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Timing block with heavy border */}
            <div className="border-t-2 border-brand-dark/10 pt-6 mt-8 flex justify-between items-center bg-brand-dark text-white -mx-6 -mb-6 md:-mx-8 md:-mb-8 p-6 rounded-b-[28px]">
              <div className="text-left flex items-start gap-3">
                <Clock className="w-5.5 h-5.5 text-brand-saffron mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[9px] text-white/50 font-mono tracking-widest block uppercase font-bold">Standard Timing Hours</span>
                  <span className="text-white text-xs font-black block mt-1 uppercase">
                    Daily 8:00 AM – 11:30 PM
                  </span>
                </div>
              </div>
              <span className={`inline-block text-[9px] font-mono font-bold tracking-widest px-3 py-1.5 rounded-full text-brand-dark ${isOpenNow ? "bg-green-400" : "bg-red-500 animate-pulse"}`}>
                {isOpenNow ? "OPEN NOW" : "CLOSED NOW"}
              </span>
            </div>
          </div>

          {/* Card 2: Popular Times Column chart representation with Bold borders */}
          <div className="lg:col-span-6 bg-brand-cream rounded-[32px] p-6 md:p-8 border-3 border-brand-dark flex flex-col justify-between shadow-[6px_6px_0px_0px_#2A1B0E]">
            <div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-white border-2 border-brand-dark text-brand-dark rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-brand-saffron" />
                  </div>
                  <div className="text-left">
                    <h3 className="serif-accent font-serif font-black text-brand-dark text-xl m-0 uppercase">Popular Times</h3>
                    <span className="text-[10px] text-brand-spice font-mono font-black uppercase tracking-wider block mt-0.5">DENSITY SCORE</span>
                  </div>
                </div>

                {/* Day selector matching Bold buttons */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-full border-2 border-brand-dark">
                  <button
                    onClick={() => setSelectedDay("Weekday")}
                    className={`text-[9.5px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider transition cursor-pointer ${
                      selectedDay === "Weekday" ? "bg-brand-dark text-white" : "text-brand-dark/60 hover:text-brand-dark"
                    }`}
                    id="day-weekday-btn"
                  >
                    Mon–Thu
                  </button>
                  <button
                    onClick={() => setSelectedDay("Weekend")}
                    className={`text-[9.5px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-wider transition cursor-pointer ${
                      selectedDay === "Weekend" ? "bg-brand-dark text-white" : "text-brand-dark/60 hover:text-brand-dark"
                    }`}
                    id="day-weekend-btn"
                  >
                    Fri–Sun
                  </button>
                </div>
              </div>

              {/* Graphical bar chart using high-contrast thick bars */}
              <div className="h-44 flex items-end gap-2 md:gap-3.5 pt-4 pb-2 border-b-2 border-brand-dark w-full relative">
                
                {/* Horizontal guide references */}
                <div className="absolute top-[25%] inset-x-0 border-t-2 border-dashed border-brand-dark/5" />
                <div className="absolute top-[65%] inset-x-0 border-t-2 border-dashed border-brand-dark/5" />

                {selectedHourlyDensity.map((hourObj) => {
                  return (
                    <div 
                      key={hourObj.hour} 
                      className="flex-1 flex flex-col items-center group relative h-full justify-end cursor-pointer"
                    >
                      {/* Interactive timing popup */}
                      <span className="absolute bottom-24 bg-brand-dark text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg shadow-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-all z-20 whitespace-nowrap">
                        {hourObj.label}
                      </span>

                      {/* Stacked bar with heavy outline bounds */}
                      <div 
                        className={`w-full rounded-t-lg transition-all duration-350 border-2 border-brand-dark ${
                          hourObj.density >= 85 
                            ? "bg-brand-spice" 
                            : hourObj.density >= 55 
                              ? "bg-brand-saffron" 
                              : "bg-white"
                        }`}
                        style={{ height: `${hourObj.density}%` }}
                      />

                      {/* Hour name text */}
                      <span className="text-[9px] font-mono font-black text-brand-dark/50 mt-2 block">
                        {hourObj.hour}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick summary calendar insights details */}
            <div className="flex gap-3 items-center bg-white border-2 border-brand-dark rounded-2xl p-4 mt-6">
              <Calendar className="w-6 h-6 text-brand-saffron flex-shrink-0" />
              <p className="text-[11px] text-gray-700 font-sans font-medium text-left m-0 uppercase tracking-tight">
                <strong>Local Tips:</strong> Mornings (10 AM) are highly popular for hot buttered paranthas, and dinner stays packed. Prepare order specs beforehand!
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
