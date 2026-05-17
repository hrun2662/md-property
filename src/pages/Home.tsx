import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, Home as HomeIcon, Bed, Bath, Square, ArrowRight, Star, Quote } from "lucide-react";
import { cn, formatPrice } from "@/src/lib/utils";
import { Link } from "react-router-dom";

const featuredProperties = [
  {
    id: "1",
    title: "The Heritage Mansion",
    price: 15500000000,
    location: "Kebayoran Baru, Jakarta Selatan",
    beds: 5,
    baths: 6,
    size: 450,
    type: "Sale",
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
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
  },
];

const testimonials = [
  {
    name: "Andi Wijaya",
    role: "CEO Tech Ventures",
    review: "Mencari rumah di MD Property sangat mudah. Timnya profesional dan memberikan rekomendasi yang sangat sesuai dengan selera saya.",
    avatar: "https://i.pravatar.cc/150?u=andi",
    rating: 5,
  },
  {
    name: "Siska Putri",
    role: "Architect",
    review: "Antarmuka websitenya sangat modern dan bersih. Detail properti yang disediakan sangat lengkap, bahkan ada virtual tour-nya.",
    avatar: "https://i.pravatar.cc/150?u=siska",
    rating: 5,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=90&w=1920" 
            alt="Luxury Mansion"
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <div className="container relative z-10 text-center text-white space-y-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight tracking-tight">
              Temukan Rumah 
              <span className="text-gold italic block">Impian Anda</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mt-6 max-w-2xl mx-auto font-light">
              Eksplorasi koleksi properti premium kami di lokasi paling eksklusif. 
              Kenyamanan dan gaya hidup mewah menanti Anda.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="glass p-3 md:p-6 rounded-2xl md:rounded-[2.5rem] w-full max-w-4xl mx-auto shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="flex items-center gap-3 px-4 border-b md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0">
                <MapPin className="text-gold w-5 h-5" />
                <div className="text-left">
                  <p className="text-xs uppercase tracking-widest text-white/60 font-bold">Lokasi</p>
                  <select className="bg-transparent border-none text-white focus:ring-0 w-full cursor-pointer font-medium p-0">
                    <option className="text-navy">Jakarta</option>
                    <option className="text-navy">Bali</option>
                    <option className="text-navy">Bandung</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center gap-3 px-4 border-b md:border-b-0 md:border-r border-white/20 pb-4 md:pb-0">
                <HomeIcon className="text-gold w-5 h-5" />
                <div className="text-left">
                  <p className="text-xs uppercase tracking-widest text-white/60 font-bold">Tipe</p>
                  <select className="bg-transparent border-none text-white focus:ring-0 w-full cursor-pointer font-medium p-0">
                    <option className="text-navy">Rumah</option>
                    <option className="text-navy">Apartemen</option>
                    <option className="text-navy">Villa</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 pb-4 md:pb-0">
                <Search className="text-gold w-5 h-5" />
                <div className="text-left">
                  <p className="text-xs uppercase tracking-widest text-white/60 font-bold">Harga</p>
                  <select className="bg-transparent border-none text-white focus:ring-0 w-full cursor-pointer font-medium p-0">
                    <option className="text-navy">1 - 5 Milyar</option>
                    <option className="text-navy">5 - 10 Milyar</option>
                    <option className="text-navy">10 Milyar +</option>
                  </select>
                </div>
              </div>

              <button className="bg-gold hover:bg-gold-light text-navy font-bold py-4 px-8 rounded-xl md:rounded-2xl transition-all h-full premium-shadow flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Cari Rumah
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-1 h-12 bg-white/30 rounded-full after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-4 after:bg-white after:rounded-full after:animate-scroll-down" />
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-paper">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Koleksi Pilihan</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Properti Eksklusif</h2>
            </div>
            <Link to="/properties" className="group flex items-center gap-2 text-navy font-bold tracking-widest hover:text-gold transition-colors">
              LIHAT SEMUA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProperties.map((prop, i) => (
              <motion.div
                key={prop.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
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
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center text-white">
            <div className="space-y-2">
              <p className="text-5xl font-serif font-bold text-gold">12+</p>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">Tahun Pengalaman</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-serif font-bold text-gold">500+</p>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">Rumah Terjual</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-serif font-bold text-gold">80+</p>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">Agen Handal</p>
            </div>
            <div className="space-y-2">
              <p className="text-5xl font-serif font-bold text-gold">98%</p>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">Customer Puas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-paper">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-20 space-y-4">
            <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Testimoni</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Apa Kata Mereka?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[2.5rem] premium-shadow border border-gray-100 flex flex-col items-center text-center relative"
              >
                <Quote className="absolute top-8 left-8 w-12 h-12 text-gold/10" />
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-lg text-gray-600 mb-8 italic leading-relaxed">
                  "{t.review}"
                </p>
                <div className="flex items-center gap-4 text-left">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full" />
                  <div>
                    <h4 className="font-serif font-bold text-navy">{t.name}</h4>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-32 bg-paper">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-navy rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                Siap Menemukan Hunian <span className="text-gold italic">Impian Anda?</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Hubungi agen kami hari ini atau daftar untuk mendapatkan penawaran eksklusif setiap minggu.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link 
                  to="/register" 
                  className="bg-gold text-navy px-12 py-5 rounded-full font-bold text-lg hover:bg-gold-light transition-all premium-shadow"
                >
                  Daftar Sekarang
                </Link>
                <Link 
                  to="/contact" 
                  className="bg-white/10 text-white border border-white/20 px-12 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-md"
                >
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
