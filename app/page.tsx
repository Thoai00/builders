"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, User, MapPin, Home, DollarSign, 
  ArrowRight, Menu, X, ArrowUpRight, CheckCircle2, 
  Bed, Bath, ChevronDown, Check, Heart, Square, Phone, Mail, Star,
  Calendar, Clock, ArrowLeft
} from 'lucide-react';
import { DM_Sans } from 'next/font/google';

const dmSans = DM_Sans({ 
  subsets: ['latin'], 
  weight: ['400', '500', '700'] 
});

// --- 1. TYPESCRIPT INTERFACES ---

interface Agent {
  name: string;
  phone: string;
}

interface Property {
  id: number;
  title: string;
  location: string;
  type: string;
  price: number;
  priceLabel: string;
  status: string;
  image: string;
  beds: number;
  baths: number;
  sqft: number;
  rating: number;
  description: string;
  agent: Agent;
}

interface CustomDropdownProps {
  icon: React.ElementType;
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
  placeholder: string;
}

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

// --- 2. DATA ---
const PROPERTY_DATA: Property[] = [
  {
    id: 1,
    title: "Woodland Apart",
    location: "London, UK",
    type: "Duplex House",
    price: 12000,
    priceLabel: "$12,000",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop",
    beds: 3,
    baths: 2,
    sqft: 1250,
    rating: 4.8,
    description: "Nestled in the quiet suburbs of London, Woodland Apart offers a perfect blend of nature and modern living. Featuring floor-to-ceiling windows, a private garden, and state-of-the-art kitchen facilities.",
    agent: { name: "Sarah Jenkins", phone: "+44 20 7123 4567" }
  },
  {
    id: 2,
    title: "The Old Rectory",
    location: "Oxford, UK",
    type: "Villa",
    price: 8500,
    priceLabel: "$8,500/mo",
    status: "For Rent",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop",
    beds: 5,
    baths: 4,
    sqft: 3400,
    rating: 4.9,
    description: "A historic gem in Oxford, The Old Rectory has been renovated to meet contemporary standards while preserving its classic charm. Expansive grounds, a swimming pool, and a guest house included.",
    agent: { name: "James Wilson", phone: "+44 18 6543 2109" }
  },
  {
    id: 3,
    title: "Square House",
    location: "Manchester, UK",
    type: "Penthouse",
    price: 32000,
    priceLabel: "$32,000",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop",
    beds: 2,
    baths: 2,
    sqft: 950,
    rating: 4.5,
    description: "Modern minimalist living at its finest. The Square House is located in the heart of Manchester's creative district. Ideal for young professionals seeking style and convenience.",
    agent: { name: "Emily Clark", phone: "+44 16 1987 6543" }
  },
  {
    id: 4,
    title: "Modern Loft",
    location: "New York, USA",
    type: "Penthouse",
    price: 150000,
    priceLabel: "$150,000",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2574&auto=format&fit=crop",
    beds: 4,
    baths: 3,
    sqft: 2100,
    rating: 5.0,
    description: "Breathtaking skyline views from this luxury penthouse in NYC. Open concept living, private elevator access, and a rooftop terrace perfect for entertaining guests.",
    agent: { name: "Michael Ross", phone: "+1 212 555 0199" }
  },
  {
    id: 5,
    title: "Sunny Villa",
    location: "California, USA",
    type: "Villa",
    price: 95000,
    priceLabel: "$95,000",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
    beds: 6,
    baths: 5,
    sqft: 4500,
    rating: 4.7,
    description: "Experience the Californian dream in this sunny villa. Minutes away from the beach, this property boasts a home theater, wine cellar, and a massive infinity pool.",
    agent: { name: "David Chen", phone: "+1 310 555 0123" }
  },
  {
    id: 6,
    title: "Cozy Duplex",
    location: "Chicago, USA",
    type: "Duplex House",
    price: 45000,
    priceLabel: "$45,000",
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2670&auto=format&fit=crop",
    beds: 3,
    baths: 2,
    sqft: 1800,
    rating: 4.6,
    description: "A warm and inviting duplex in a friendly Chicago neighborhood. Hardwood floors, fireplace, and detached garage make this a perfect family starter home.",
    agent: { name: "Jessica Alva", phone: "+1 312 555 0155" }
  }
];

// --- 3. CUSTOM COMPONENTS ---

const CustomDropdown: React.FC<CustomDropdownProps> = ({ 
  icon: Icon, 
  label, 
  value, 
  options, 
  onChange, 
  placeholder 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          bg-[#FFF8F6] rounded-3xl px-6 py-4 flex items-center gap-4 cursor-pointer transition-all group border-2
          ${isOpen ? 'border-[#2D241F]/10 bg-white shadow-lg' : 'border-transparent hover:bg-[#F5EBE6]'}
        `}
      >
        <div className={`p-3 rounded-full text-[#2D241F] shadow-sm transition-transform duration-300 ${isOpen ? 'bg-[#2D241F] text-white scale-110' : 'bg-white group-hover:scale-110'}`}>
          <Icon size={20} />
        </div>
        <div className="flex-1">
          <label className="block text-xs font-bold text-[#2D241F] uppercase tracking-wider mb-1 opacity-50 select-none">
            {label}
          </label>
          <div className="flex justify-between items-center">
             <span className="font-medium text-[#2D241F] text-sm md:text-base truncate">
               {selectedOption ? selectedOption.label : placeholder}
             </span>
             <ChevronDown size={16} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}/>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
           {options.map((option) => (
             <div 
               key={option.value}
               onClick={() => { onChange(option.value); setIsOpen(false); }}
               className={`
                 px-6 py-3 text-sm cursor-pointer flex items-center justify-between transition-colors
                 ${value === option.value ? 'bg-[#FFF8F6] text-[#2D241F] font-bold' : 'text-gray-600 hover:bg-gray-50'}
               `}
             >
               {option.label}
               {value === option.value && <Check size={16} className="text-[#2D241F]" />}
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

// --- 4. PROPERTY DETAILS MODAL (WITH BOOKING FLOW) ---
const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  // Booking State
  const [bookingStep, setBookingStep] = useState<'details' | 'form' | 'success'>('details');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  
  // Available Time Slots
  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", 
    "01:00 PM", "02:00 PM", "04:00 PM"
  ];

  // Reset state when property changes or modal opens
  useEffect(() => {
    if (property) {
      setBookingStep('details');
      setSelectedDate('');
      setSelectedTime('');
    }
  }, [property]);

  const handleBookingSubmit = () => {
    // Simulate API call
    if (selectedDate && selectedTime) {
      setBookingStep('success');
    }
  };

  if (!property) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300 overflow-hidden">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white hover:shadow-lg transition-all">
          <X size={24} className="text-[#2D241F]" />
        </button>

        {/* --- LEFT: IMAGE SECTION --- */}
        <div className="w-full md:w-1/2 relative h-64 md:h-auto">
          <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold shadow-sm text-[#2D241F]">
            {property.status}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
            <div>
              <p className="text-sm opacity-90 mb-1">Price</p>
              <p className="text-3xl font-bold drop-shadow-md">{property.priceLabel}</p>
            </div>
            <div className="flex gap-2">
               <button className="bg-white/20 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors">
                 <Heart className="text-white fill-transparent hover:fill-red-500 hover:text-red-500 transition-colors" />
               </button>
            </div>
          </div>
        </div>

        {/* --- RIGHT: INFO / BOOKING SECTION --- */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col bg-white">
          
          {/* STEP 1: DETAILS VIEW */}
          {bookingStep === 'details' && (
            <div className="flex flex-col h-full animate-in slide-in-from-right duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-3xl font-bold text-[#2D241F]">{property.title}</h2>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm bg-yellow-50 px-2 py-1 rounded-lg">
                    <Star size={14} fill="currentColor"/> {property.rating}
                  </div>
                </div>
                
                <p className="text-[#6A5D55] flex items-center gap-2 mb-6 text-sm font-medium">
                  <MapPin size={16} /> {property.location}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-[#FFF8F6] p-4 rounded-2xl text-center">
                    <Bed size={20} className="mx-auto mb-2 text-[#2D241F] opacity-70"/>
                    <p className="font-bold text-[#2D241F]">{property.beds} Beds</p>
                  </div>
                  <div className="bg-[#FFF8F6] p-4 rounded-2xl text-center">
                    <Bath size={20} className="mx-auto mb-2 text-[#2D241F] opacity-70"/>
                    <p className="font-bold text-[#2D241F]">{property.baths} Baths</p>
                  </div>
                  <div className="bg-[#FFF8F6] p-4 rounded-2xl text-center">
                    <Square size={20} className="mx-auto mb-2 text-[#2D241F] opacity-70"/>
                    <p className="font-bold text-[#2D241F]">{property.sqft} sqft</p>
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-3">Description</h3>
                <p className="text-gray-500 leading-relaxed mb-8 text-sm">
                  {property.description}
                </p>

                {/* Agent Section */}
                <div className="mt-auto pt-8 border-t border-gray-100">
                  <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Listing Agent</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop" className="w-full h-full object-cover" alt="Agent"/>
                      </div>
                      <div>
                        <p className="font-bold text-[#2D241F]">{property.agent.name}</p>
                        <p className="text-xs text-gray-400">Real Estate Broker</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-3 rounded-full bg-[#FFF8F6] text-[#2D241F] hover:bg-[#2D241F] hover:text-white transition-colors">
                        <Phone size={18} />
                      </button>
                      <button className="p-3 rounded-full bg-[#FFF8F6] text-[#2D241F] hover:bg-[#2D241F] hover:text-white transition-colors">
                        <Mail size={18} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setBookingStep('form')}
                  className="mt-6 w-full bg-[#2D241F] text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg"
                >
                  Book Viewing
                </button>
            </div>
          )}

          {/* STEP 2: BOOKING FORM */}
          {bookingStep === 'form' && (
             <div className="flex flex-col h-full animate-in slide-in-from-right duration-300">
                <button 
                  onClick={() => setBookingStep('details')}
                  className="self-start flex items-center gap-2 text-sm text-gray-500 hover:text-[#2D241F] font-bold mb-6"
                >
                   <ArrowLeft size={16}/> Back to Details
                </button>
                
                <h2 className="text-2xl font-bold text-[#2D241F] mb-2">Schedule a Tour</h2>
                <p className="text-gray-500 text-sm mb-8">Select a convenient date and time to visit this property.</p>

                {/* Date Input */}
                <div className="mb-6">
                  <label className="block text-sm font-bold text-[#2D241F] mb-2">Select Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      className="w-full bg-[#FFF8F6] p-4 rounded-xl font-medium outline-none border-2 border-transparent focus:border-[#2D241F]/10 transition-colors"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                    <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20}/>
                  </div>
                </div>

                {/* Time Input */}
                <div className="mb-8">
                  <label className="block text-sm font-bold text-[#2D241F] mb-3">Select Time</label>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`
                          py-3 px-2 rounded-xl text-sm font-medium border-2 transition-all
                          ${selectedTime === time 
                            ? 'border-[#2D241F] bg-[#2D241F] text-white' 
                            : 'border-transparent bg-[#FFF8F6] text-gray-600 hover:bg-[#F5EBE6]'}
                        `}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                   <div className="bg-yellow-50 p-4 rounded-xl mb-4 flex gap-3 items-start">
                      <Clock size={20} className="text-yellow-600 shrink-0 mt-0.5"/>
                      <p className="text-xs text-yellow-800 leading-relaxed">
                        An agent will contact you shortly after confirmation to discuss specific meeting details.
                      </p>
                   </div>
                   <button 
                    onClick={handleBookingSubmit}
                    disabled={!selectedDate || !selectedTime}
                    className="w-full bg-[#2D241F] disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg"
                   >
                    Confirm Booking
                   </button>
                </div>
             </div>
          )}

          {/* STEP 3: SUCCESS CONFIRMATION */}
          {bookingStep === 'success' && (
            <div className="flex flex-col h-full items-center justify-center text-center animate-in zoom-in-95 duration-300">
               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                 <CheckCircle2 size={40} className="text-green-600"/>
               </div>
               <h2 className="text-3xl font-bold text-[#2D241F] mb-2">Booking Confirmed!</h2>
               <p className="text-gray-500 max-w-xs mx-auto mb-8">
                 You are booked for <span className="font-bold text-[#2D241F]">{selectedDate}</span> at <span className="font-bold text-[#2D241F]">{selectedTime}</span>.
                 We have sent a confirmation email to you.
               </p>
               
               <button 
                  onClick={onClose}
                  className="bg-[#2D241F] text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-all shadow-lg"
               >
                  Done
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


export default function DwelloPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Search State
  const [filters, setFilters] = useState({ location: '', type: 'any', budget: 'any' });
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(PROPERTY_DATA);
  
  // Modal State
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedProperty) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProperty]);

  const handleSearch = () => {
    const results = PROPERTY_DATA.filter(item => {
      const matchLocation = item.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchType = filters.type === 'any' || item.type === filters.type;
      let matchBudget = true;
      if (filters.budget === '10k-50k') matchBudget = item.price >= 10000 && item.price <= 50000;
      else if (filters.budget === '50k-100k') matchBudget = item.price > 50000 && item.price <= 100000;
      else if (filters.budget === '100k+') matchBudget = item.price > 100000;
      return matchLocation && matchType && matchBudget;
    });
    setFilteredProperties(results);
  };

  return (
    <div className={`min-h-screen bg-[#FFF8F6] text-[#2D241F] ${dmSans.className}`}>
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
        <div className={`
          w-[92%] max-w-7xl px-6 py-4 rounded-full flex items-center justify-between transition-all duration-300
          ${scrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-xl border border-white/20 text-[#2D241F]' 
            : 'bg-black/20 backdrop-blur-md border border-white/10 text-white'}
        `}>
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight cursor-pointer">
            <span className={`border-l-4 pl-2 ${scrolled ? 'border-[#2D241F]' : 'border-white'}`}>Build</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            {['Home', 'Service', 'Agents', 'Contact'].map((item) => (
              <a key={item} href="#" className="relative group overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">{item}</span>
                <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full opacity-70">{item}</span>
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className={`p-2 rounded-full cursor-pointer transition-colors ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}><Search size={20} /></div>
            <div className={`p-2 rounded-full cursor-pointer transition-colors ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'}`}><User size={20} /></div>
            <button className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 ${scrolled ? 'bg-[#2D241F] text-white hover:bg-black' : 'bg-white text-[#2D241F] hover:bg-[#E6D6CD]'}`}>
              Sign up <ArrowUpRight size={16} />
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative w-full h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 animate-[pulse_10s_ease-in-out_infinite]" style={{ backgroundImage: "url('/hero.jpg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#2D241F]/90 z-10"></div>

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 mt-10">
          <div className="grid md:grid-cols-12 gap-12 items-end">
            <div className="md:col-span-8 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                We have added 50+ new properties today
              </div>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-[0.9]">
                Find Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E6D6CD] to-white">Sanctuary.</span>
              </h1>
              
              <p className="text-white/80 text-lg md:text-xl max-w-xl leading-relaxed font-light">
                Explore our curated selection of exquisite properties meticulously tailored to your unique dream home vision.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-[#E6D6CD] text-[#2D241F] px-8 py-4 rounded-full font-bold hover:bg-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(230,214,205,0.3)]">
                  Start Exploring
                </button>
                <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center gap-2">
                  Watch Video
                </button>
              </div>
            </div>

            <div className="hidden md:flex md:col-span-4 flex-col gap-6 justify-end pb-2">
               <div className="bg-white/10 backdrop-blur-lg border border-white/10 p-6 rounded-3xl">
                  <div className="flex -space-x-4 mb-4">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" className="w-12 h-12 rounded-full border-2 border-white/20 object-cover" alt="User" />
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" className="w-12 h-12 rounded-full border-2 border-white/20 object-cover" alt="User" />
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" className="w-12 h-12 rounded-full border-2 border-white/20 object-cover" alt="User" />
                    <div className="w-12 h-12 rounded-full bg-[#E6D6CD] border-2 border-white/20 flex items-center justify-center text-xs font-bold text-[#2D241F] shadow-lg z-10">
                      +2k
                    </div>
                  </div>
                  <p className="text-white font-medium text-lg">12,000+ Happy Customers</p>
                  <div className="flex items-center gap-1 text-[#E6D6CD] text-sm mt-1">
                    <CheckCircle2 size={16} className="fill-current" /> 
                    <span>Verified Listings</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- FLOATING SEARCH BAR --- */}
      <div className="relative z-30 px-6 -mt-10 md:-mt-14 mb-0">
        <div className="max-w-6xl mx-auto bg-white p-4 rounded-4xl shadow-2xl flex flex-col md:flex-row items-center gap-2 md:gap-4 border border-gray-100">
          
          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
            <div className="bg-[#FFF8F6] rounded-3xl px-6 py-4 flex items-center gap-4 transition-all hover:bg-[#F5EBE6] cursor-pointer group border-2 border-transparent focus-within:border-[#2D241F]/10 focus-within:bg-white focus-within:shadow-lg">
               <div className="p-3 bg-white rounded-full text-[#2D241F] shadow-sm group-hover:scale-110 transition-transform group-focus-within:bg-[#2D241F] group-focus-within:text-white">
                 <MapPin size={20} />
               </div>
               <div className="w-full">
                 <label className="block text-xs font-bold text-[#2D241F] uppercase tracking-wider mb-1 opacity-50">Location</label>
                 <input 
                    type="text" 
                    placeholder="e.g. London" 
                    className="w-full bg-transparent outline-none text-[#2D241F] font-bold text-sm md:text-base placeholder:text-gray-400 placeholder:font-normal"
                    value={filters.location}
                    onChange={(e) => setFilters({...filters, location: e.target.value})}
                 />
               </div>
            </div>

            <CustomDropdown 
              icon={Home} label="Property" value={filters.type}
              onChange={(val) => setFilters({...filters, type: val})}
              placeholder="Select Type"
              options={[{ label: 'Any Property', value: 'any' }, { label: 'Duplex House', value: 'Duplex House' }, { label: 'Penthouse', value: 'Penthouse' }, { label: 'Villa', value: 'Villa' }]}
            />

            <CustomDropdown 
              icon={DollarSign} label="Budget" value={filters.budget}
              onChange={(val) => setFilters({...filters, budget: val})}
              placeholder="Select Range"
              options={[{ label: 'Any Price', value: 'any' }, { label: '$10k - $50k', value: '10k-50k' }, { label: '$50k - $100k', value: '50k-100k' }, { label: '$100k+', value: '100k+' }]}
            />
          </div>

          <button onClick={handleSearch} className="w-full md:w-auto bg-[#2D241F] text-white p-6 rounded-4xl font-bold hover:bg-black transition-all shadow-lg hover:shadow-2xl active:scale-95 flex items-center justify-center gap-2 group">
            <Search size={24} className="group-hover:scale-110 transition-transform"/>
            <span className="md:hidden">Search Properties</span>
          </button>
        </div>
      </div>

      {/* --- POPULAR RESIDENCES (IMPRESSIVE DESIGN) --- */}
      <section className="py-24 mt-32 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
           <div>
             <h2 className="text-4xl font-bold mb-4">Popular Residences</h2>
             <p className="text-[#6A5D55]">
               {filteredProperties.length > 0 
                 ? `Showing ${filteredProperties.length} properties matching your criteria.`
                 : "No properties found matching your search."}
             </p>
           </div>
           <a href="#" className="hidden md:flex items-center gap-2 font-bold hover:gap-4 transition-all">
             View all <ArrowRight size={18} />
           </a>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-8">
             {filteredProperties.map((property) => (
               <div 
                  key={property.id} 
                  onClick={() => setSelectedProperty(property)}
                  className="bg-white rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer border border-gray-100/80 flex flex-col overflow-hidden"
               >
                 {/* Card Image Container */}
                 <div className="relative h-80 overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    
                    {/* Status Badge */}
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold shadow-sm text-[#2D241F] uppercase tracking-wide">
                      {property.status}
                    </span>

                    {/* Like Button */}
                    <button className="absolute top-4 right-4 p-2.5 rounded-full bg-white/30 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-all shadow-sm z-10">
                      <Heart size={18} className="transition-transform group-hover:scale-110" />
                    </button>

                    {/* Gradient & Price Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90"></div>
                    
                    <div className="absolute bottom-5 left-5 text-white">
                      <p className="text-sm font-medium opacity-90 mb-0.5">Start from</p>
                      <p className="text-2xl font-bold tracking-tight">{property.priceLabel}</p>
                    </div>
                 </div>
                 
                 {/* Card Details */}
                 <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                       <h3 className="text-xl font-bold text-[#2D241F] leading-tight group-hover:text-orange-900 transition-colors">
                         {property.title}
                       </h3>
                       <div className="flex items-center gap-1 text-xs font-bold bg-yellow-400 text-[#2D241F] px-2 py-1 rounded-full">
                         <Star size={10} fill="currentColor"/> {property.rating}
                       </div>
                    </div>
                    
                    <p className="text-[#6A5D55] text-sm mb-5 flex items-center gap-1.5 font-medium">
                      <MapPin size={16} className="text-gray-400"/> {property.location}
                    </p>

                    {/* Features Row */}
                    <div className="flex items-center gap-4 text-[#2D241F] text-sm font-semibold mb-6">
                       <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
                         <Bed size={16} className="text-gray-400"/> {property.beds}
                       </span>
                       <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
                         <Bath size={16} className="text-gray-400"/> {property.baths}
                       </span>
                       <span className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">
                         <Square size={16} className="text-gray-400"/> {property.sqft}
                       </span>
                    </div>

                    <button className="mt-auto w-full py-4 rounded-2xl text-sm font-bold bg-[#FFF8F6] text-[#2D241F] group-hover:bg-[#2D241F] group-hover:text-white transition-all flex items-center justify-center gap-2">
                      View Details <ArrowUpRight size={16}/>
                    </button>
                 </div>
               </div>
             ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
             <div className="inline-block p-4 rounded-full bg-[#FFF8F6] mb-4">
               <Search size={32} className="opacity-50"/>
             </div>
             <h3 className="text-xl font-bold mb-2">No Properties Found</h3>
             <p className="text-gray-500">Try adjusting your budget or location filters.</p>
             <button 
                onClick={() => {
                  setFilters({ location: '', type: 'any', budget: 'any' });
                  setFilteredProperties(PROPERTY_DATA);
                }}
                className="mt-6 text-[#2D241F] font-bold underline"
              >
               Reset Filters
             </button>
          </div>
        )}
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#2D241F] text-[#FFF8F6] py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
           <div>
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
               <span className="border-l-4 border-[#FFF8F6] pl-2">Build</span>
             </h2>
             <p className="opacity-70 leading-relaxed">Bringing you closer to your dream home with the best technology and agents.</p>
           </div>
           <div>
             <h4 className="font-bold mb-4 text-lg">Service</h4>
             <ul className="space-y-3 opacity-80">
               <li><a href="#" className="hover:text-white transition-colors">Payment & Tax</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
               <li><a href="#" className="hover:text-white transition-colors">View Booking</a></li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold mb-4 text-lg">About</h4>
             <ul className="space-y-3 opacity-80">
               <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-white transition-colors">News</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold mb-4 text-lg">Our Location</h4>
             <p className="opacity-80 leading-relaxed">2972 Westheimer Rd. Santa Ana, Illinois 85486</p>
           </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#FFF8F6]/10 text-sm opacity-60 flex flex-col md:flex-row justify-between items-center">
          <p>© 2024 Build. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* --- MODAL INJECTION --- */}
      <PropertyModal 
        property={selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />

    </div>
  );
}