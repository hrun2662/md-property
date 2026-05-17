import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, MapPin, Bed, Bath, Square, SlidersHorizontal, ArrowRight, Star } from "lucide-react";
import { cn, formatPrice } from "@/src/lib/utils";
import { Link } from "react-router-dom";

const allProperties = [
  {
    id: "1",
    title: "The Heritage Mansion",
    price: 15500000000,
    location: "Kebayoran Baru, Jakarta Selatan",
    beds: 5,
    baths: 6,
    size: 450,
    type: "Sale",
    category: "house",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "2",
    title: "Skylight Penthouse",
    price: 8200000000,
    location: "Sudirman, Jakarta Pusat",
    beds: 3,
    baths: 3,
    size: 180,
    type: "Sale",
    category: "apartment",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "3",
    title: "Azure Villa Resort",
    price: 45000000,
    location: "Uluwatu, Bali",
    beds: 4,
    baths: 4,
    size: 320,
    type: "Rent",
    category: "villa",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "4",
    title: "Green Valley Estate",
    price: 3200000000,
    location: "Sentul, Bogor",
    beds: 4,
    baths: 3,
    size: 250,
    type: "Sale",
    category: "house",
    image: "https://images.unsplash.com/photo-1512918766166-562e1a89c89e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "5",
    title: "Modern Minimalist Loft",
    price: 12000000,
    location: "Gading Serpong, Tangerang",
    beds: 2,
    baths: 1,
    size: 85,
    type: "Rent",
    category: "apartment",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "6",
    title: "Royal Oak Residence",
    price: 21000000000,
    location: "Menteng, Jakarta Pusat",
    beds: 6,
    baths: 7,
    size: 600,
    type: "Sale",
    category: "house",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "7",
    title: "Sunset Valley Land",
    price: 4500000000,
    location: "Senggigi, Lombok",
    beds: 0,
    baths: 0,
    size: 1500,
    type: "Sale",
    category: "land",
    image: "https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "8",
    title: "Urban Studio Plus",
    price: 1500000,
    location: "Setiabudi, Jakarta Selatan",
    beds: 1,
    baths: 1,
    size: 45,
    type: "Rent",
    category: "apartment",
    image: "https://images.unsplash.com/photo-1536376074432-bf121ef31104?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "9",
    title: "Pine Forest Villa",
    price: 5500000000,
    location: "Dago Pakar, Bandung",
    beds: 3,
    baths: 2,
    size: 210,
    type: "Sale",
    category: "villa",
    image: "https://images.unsplash.com/photo-1549517045-bc93de075e53?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Properties() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = allProperties.filter(p => {
    const matchesCategory = filter === "all" || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.location.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16 space-y-6 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Jelajahi</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy mt-2">Daftar Properti</h1>
          </motion.div>
          
          <div className="flex flex-col md:flex-row gap-4 mt-12 bg-white p-2 rounded-2xl md:rounded-full premium-shadow border border-gray-100">
            <div className="flex-grow flex items-center px-6 gap-3">
              <Search className="text-gold w-5 h-5" />
              <input 
                type="text" 
                placeholder="Cari lokasi, nama properti..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 py-3 text-navy font-medium placeholder:text-gray-400"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-paper rounded-xl md:rounded-full text-navy font-bold hover:bg-gray-100 transition-all border border-gray-100"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filter
            </button>
            <button className="px-10 py-4 bg-navy text-white rounded-xl md:rounded-full font-bold hover:bg-navy/90 transition-all premium-shadow">
              Cari
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {["all", "house", "apartment", "villa", "land"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-8 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all border",
                filter === cat 
                  ? "bg-navy text-white border-navy premium-shadow" 
                  : "bg-white text-navy/60 border-gray-100 hover:border-gold hover:text-navy"
              )}
            >
              {cat === "all" ? "Semua" : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((prop) => (
              <motion.div
                layout
                key={prop.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-3xl overflow-hidden premium-shadow hover:translate-y-[-10px] transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={prop.image} 
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-white",
                      prop.type === "Sale" ? "bg-navy" : "bg-gold"
                    )}>
                      {prop.type === "Sale" ? "Dijual" : "Disewa"}
                    </span>
                  </div>
                  <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-all">
                    <Star className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-bold text-navy group-hover:text-gold transition-colors">
                      {prop.title}
                    </h3>
                    <p className="flex items-center gap-1 text-gray-500 text-sm italic">
                      <MapPin className="w-4 h-4 text-gold shrink-0" />
                      {prop.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-navy">
                        <Bed className="w-4 h-4" />
                        <span className="font-bold">{prop.beds}</span>
                      </div>
                      <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Kamar</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-navy">
                        <Bath className="w-4 h-4" />
                        <span className="font-bold">{prop.baths}</span>
                      </div>
                      <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Mandi</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-navy">
                        <Square className="w-4 h-4" />
                        <span className="font-bold">{prop.size}</span>
                      </div>
                      <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">M²</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6">
                    <p className="text-xl font-bold text-navy">
                      {formatPrice(prop.price)}
                    </p>
                    <Link 
                      to={`/property/${prop.id}`}
                      className="p-3 bg-paper rounded-xl text-navy hover:bg-gold hover:text-white transition-all transform active:scale-95"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center space-y-4">
            <h2 className="text-2xl font-serif font-bold text-navy">Tidak ada properti ditemukan.</h2>
            <p className="text-gray-500 italic">Coba ubah filter atau kata kunci pencarian Anda.</p>
            <button 
              onClick={() => { setFilter("all"); setSearch(""); }}
              className="text-gold font-bold underline"
            >
              Reset Filter
            </button>
          </div>
        )}

        <div className="mt-20 flex justify-center gap-4">
          <button className="w-12 h-12 bg-white text-navy rounded-xl flex items-center justify-center font-bold border border-gray-100 hover:border-gold transition-all">
            1
          </button>
          <button className="w-12 h-12 bg-white text-navy rounded-xl flex items-center justify-center font-bold border border-gray-100 hover:border-gold transition-all opacity-50">
            2
          </button>
        </div>
      </div>
    </div>
  );
}
