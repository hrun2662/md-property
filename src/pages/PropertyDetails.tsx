import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { 
  MapPin, Bed, Bath, Square, Share2, Star, CheckCircle, 
  ChevronLeft, MessageSquare, Phone, Calendar, Download, PlayCircle
} from "lucide-react";
import { formatPrice, cn } from "@/src/lib/utils";

const propertiesData: Record<string, any> = {
  "1": {
    id: "1",
    title: "The Heritage Mansion",
    price: 15500000000,
    location: "Kebayoran Baru, Jakarta Selatan",
    beds: 5,
    baths: 6,
    size: 450,
    landSize: 600,
    type: "Sale",
    category: "house",
    description: "Rumah klasik modern di jantung Kebayoran Baru. Desain arsitektur yang mewah dengan sentuhan heritage yang kental. Lokasi sangat strategis, bebas banjir, dan keamanan 24 jam. Dilengkapi dengan kolam renang pribadi, taman luas, dan carport untuk 4 mobil.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0bb2a6cbe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Pool", "Garden", "Security 24h", "Basement", "Classic Style", "Walk-in Closet"],
    agent: {
      name: "Budi Santoso",
      phone: "+6281234567890",
      photo: "https://i.pravatar.cc/150?u=budi",
      rating: 4.9,
      experience: "8 Tahun"
    }
  },
  "2": {
    id: "2",
    title: "Skylight Penthouse",
    price: 8200000000,
    location: "Sudirman, Jakarta Pusat",
    beds: 3,
    baths: 3,
    size: 180,
    landSize: 200,
    type: "Sale",
    category: "apartment",
    description: "Penthouse mewah dengan pemandangan cakrawala Jakarta yang menakjubkan. Terletak di lantai tertinggi gedung SCBD, unit ini menawarkan privasi total dan kemewahan modern. Jendela setinggi langit-langit memungkinkan cahaya alami melimpah sepanjang hari.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["City View", "Concierge", "Gym", "Private Elevator", "Smart Home", "Balcony"],
    agent: {
      name: "Siska Putri",
      phone: "+6281298765432",
      photo: "https://i.pravatar.cc/150?u=siska",
      rating: 5.0,
      experience: "5 Tahun"
    }
  },
  "3": {
    id: "3",
    title: "Azure Villa Resort",
    price: 45000000,
    location: "Uluwatu, Bali",
    beds: 4,
    baths: 4,
    size: 320,
    landSize: 800,
    type: "Rent",
    category: "villa",
    description: "Villa bernuansa tropis dengan pemandangan laut lepas di Uluwatu. Azure Villa menawarkan kedamaian dan ketenangan dengan arsitektur terbuka yang menyatu dengan alam. Cocok untuk liburan keluarga atau retret pribadi.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Ocean View", "Private Pool", "Fully Furnished", "Gazebo", "Outdoor Shower", "Chef Service"],
    agent: {
      name: "Made Wijaya",
      phone: "+6281122334455",
      photo: "https://i.pravatar.cc/150?u=made",
      rating: 4.8,
      experience: "10 Tahun"
    }
  },
  "4": {
    id: "4",
    title: "Green Valley Estate",
    price: 3200000000,
    location: "Sentul, Bogor",
    beds: 4,
    baths: 3,
    size: 250,
    landSize: 350,
    type: "Sale",
    category: "house",
    description: "Nikmati udara segar dan lingkungan hijau di Green Valley Estate, Sentul. Rumah ini didesain untuk keluarga yang menginginkan keseimbangan antara kehidupan urban dan alam. Terletak di area yang tenang dengan akses mudah ke jalan tol.",
    images: [
      "https://images.unsplash.com/photo-1512918766166-562e1a89c89e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0bb2a6cbe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Mountain View", "Backyard", "Clubhouse Access", "Solar Power", "Gated Community", "Carport 2 Cars"],
    agent: {
      name: "Andi Wijaya",
      phone: "+6281334455667",
      photo: "https://i.pravatar.cc/150?u=andi",
      rating: 4.7,
      experience: "4 Tahun"
    }
  },
  "5": {
    id: "5",
    title: "Modern Minimalist Loft",
    price: 12000000,
    location: "Gading Serpong, Tangerang",
    beds: 2,
    baths: 1,
    size: 85,
    landSize: 0,
    type: "Rent",
    category: "apartment",
    description: "Loft modern yang stylish di pusat Gading Serpong. Sangat cocok untuk profesional muda atau pasangan baru. Lokasi dikelilingi oleh pusat perbelanjaan, kafe hits, dan universitas ternama.",
    images: [
      "https://images.unsplash.com/photo-1536376074432-bf121ef31104?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Fast Wi-Fi", "Community Lounge", "Near Transport", "Kitchenette", "Security Cards", "Laundry Room"],
    agent: {
      name: "Linda Tan",
      phone: "+6281987654321",
      photo: "https://i.pravatar.cc/150?u=linda",
      rating: 4.9,
      experience: "6 Tahun"
    }
  },
  "6": {
    id: "6",
    title: "Royal Oak Residence",
    price: 21000000000,
    location: "Menteng, Jakarta Pusat",
    beds: 6,
    baths: 7,
    size: 600,
    landSize: 850,
    type: "Sale",
    category: "house",
    description: "Simbol kemapanan di kawasan paling elit di Indonesia, Menteng. Royal Oak Residence adalah mahakarya arsitektur yang menggabungkan kemewahan tak lekang oleh waktu dengan fasilitas tercanggih. Setiap detail dikerjakan secara presisi.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Smart Security", "Wine Cellar", "Home Theater", "Library", "Guest House", "Grand Entrance"],
    agent: {
      name: "Robert Gunawan",
      phone: "+6281556677889",
      photo: "https://i.pravatar.cc/150?u=robert",
      rating: 5.0,
      experience: "15 Tahun"
    }
  },
  "7": {
    id: "7",
    title: "Sunset Valley Land",
    price: 4500000000,
    location: "Senggigi, Lombok",
    beds: 0,
    baths: 0,
    size: 0,
    landSize: 1500,
    type: "Sale",
    category: "land",
    description: "Tanah kavling eksklusif dengan pemandangan matahari terbenam yang spektakuler di Senggigi, Lombok. Cocok untuk dibangun villa mewah atau resort. Lokasi di perbukitan dengan akses jalan yang sudah aspal.",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Sunset View", "Hillside", "Asphalt Access", "PLN Ready", "Clear Title", "Strategic"],
    agent: {
      name: "Made Wijaya",
      phone: "+6281122334455",
      photo: "https://i.pravatar.cc/150?u=made",
      rating: 4.8,
      experience: "10 Tahun"
    }
  },
  "8": {
    id: "8",
    title: "Urban Studio Plus",
    price: 1500000,
    location: "Setiabudi, Jakarta Selatan",
    beds: 1,
    baths: 1,
    size: 45,
    landSize: 0,
    type: "Rent",
    category: "apartment",
    description: "Apartemen studio yang kompak namun fungsional di jantung Setiabudi. Di desain untuk efisiensi ruang tanpa mengorbankan kenyamanan. Sangat dekat dengan perkantoran dan stasiun MRT.",
    images: [
      "https://images.unsplash.com/photo-1536376074432-bf121ef31104?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Smart Lock", "Fully Furnished", "Pool Access", "Mini Market", "Security 24h", "Near MRT"],
    agent: {
      name: "Siska Putri",
      phone: "+6281298765432",
      photo: "https://i.pravatar.cc/150?u=siska",
      rating: 5.0,
      experience: "5 Tahun"
    }
  },
  "9": {
    id: "9",
    title: "Pine Forest Villa",
    price: 5500000000,
    location: "Dago Pakar, Bandung",
    beds: 3,
    baths: 2,
    size: 210,
    landSize: 300,
    type: "Sale",
    category: "villa",
    description: "Villa modern dengan pemandangan hutan pinus dan kota Bandung dari ketinggian Dago Pakar. Udara yang sejuk dan lingkungan yang tenang menjadikannya tempat pelarian yang sempurna dari hiruk pikuk kota.",
    images: [
      "https://images.unsplash.com/photo-1549517045-bc93de075e53?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512918766166-562e1a89c89e?auto=format&fit=crop&q=80&w=1200",
    ],
    features: ["Pine View", "Fireplace", "Wooden Deck", "Modern Kitchen", "Garage", "Gated"],
    agent: {
      name: "Andi Wijaya",
      phone: "+6281334455667",
      photo: "https://i.pravatar.cc/150?u=andi",
      rating: 4.7,
      experience: "4 Tahun"
    }
  }
};

export default function PropertyDetails() {
  const { id } = useParams();
  const prop = propertiesData[id || "1"];

  if (!prop) return <div className="pt-32 text-center">Property not found</div>;

  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <Link to="/properties" className="inline-flex items-center gap-2 text-navy hover:text-gold transition-colors mb-8 font-bold tracking-widest uppercase text-sm">
          <ChevronLeft className="w-5 h-5" />
          Kembali ke Daftar
        </Link>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px] mb-12">
          <div className="md:col-span-2 relative overflow-hidden rounded-3xl premium-shadow ring-1 ring-gold/10">
            <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover" />
            <button className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-md px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white transition-all">
              <PlayCircle className="w-5 h-5" />
              Liat Video Tour
            </button>
          </div>
          <div className="grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-3xl premium-shadow ring-1 ring-gold/10">
              <img src={prop.images[1]} alt={prop.title} className="w-full h-full object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-3xl premium-shadow ring-1 ring-gold/10">
              <img src={prop.images[2]} alt={prop.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-navy/40 flex items-center justify-center cursor-pointer hover:bg-navy/30 transition-all">
                <span className="text-white font-bold text-xl">+ 12 Foto Lagi</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <span className="px-4 py-1 bg-gold text-navy font-bold rounded-full text-xs uppercase tracking-widest">
                    Pilihan Utama
                  </span>
                  <span className="px-4 py-1 bg-navy/5 text-navy font-bold rounded-full text-xs uppercase tracking-widest">
                    {prop.category}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-navy leading-tight">
                  {prop.title}
                </h1>
                <p className="flex items-center gap-2 text-gray-500 italic text-lg">
                  <MapPin className="w-5 h-5 text-gold shrink-0" />
                  {prop.location}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm uppercase text-gray-400 font-bold tracking-widest mb-1">Harga Penawaran</p>
                <h2 className="text-4xl font-bold text-navy">{formatPrice(prop.price)}</h2>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white rounded-[2rem] premium-shadow border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center">
                  <Bed className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy">{prop.beds}</p>
                  <p className="text-xs uppercase text-gray-400 font-bold tracking-widest">Kamar Tidur</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center">
                  <Bath className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy">{prop.baths}</p>
                  <p className="text-xs uppercase text-gray-400 font-bold tracking-widest">Kamar Mandi</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center">
                  <Square className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy">{prop.size}</p>
                  <p className="text-xs uppercase text-gray-400 font-bold tracking-widest">B'guna (m²)</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-paper rounded-xl flex items-center justify-center">
                  <Square className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy">{prop.landSize}</p>
                  <p className="text-xs uppercase text-gray-400 font-bold tracking-widest">Tanah (m²)</p>
                </div>
              </div>
            </div>

            <section className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-navy">Deskripsi Properti</h3>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                {prop.description}
              </p>
            </section>

            <section className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-navy">Fitur & Fasilitas</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {prop.features.map((f: string) => (
                  <div key={f} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-gold transition-all">
                    <CheckCircle className="w-5 h-5 text-gold" />
                    <span className="font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-serif font-bold text-navy">Lokasi</h3>
                <button className="text-gold font-bold underline flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Buka di Maps
                </button>
              </div>
              <div className="h-96 rounded-3xl overflow-hidden bg-gray-200 premium-shadow">
                {/* Mock Map */}
                <div className="w-full h-full bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-6.2383,106.8121&zoom=15&size=800x400&key=MOCK_KEY')] bg-cover flex items-center justify-center">
                   <div className="p-4 bg-white rounded-full shadow-xl">
                      <MapPin className="w-8 h-8 text-gold animate-bounce" />
                   </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar / Agent Info */}
          <div className="space-y-8">
             <div className="bg-white p-8 rounded-[2.5rem] premium-shadow border border-gray-100 sticky top-32">
                <div className="flex flex-col items-center text-center space-y-6">
                   <div className="relative">
                      <img src={prop.agent.photo} alt={prop.agent.name} className="w-24 h-24 rounded-full border-4 border-gold/10" />
                      <div className="absolute -bottom-2 -right-2 bg-gold text-navy p-1.5 rounded-lg shadow-lg">
                         <Star className="w-4 h-4 fill-navy" />
                      </div>
                   </div>
                   
                   <div>
                      <h4 className="text-2xl font-serif font-bold text-navy">{prop.agent.name}</h4>
                      <p className="text-xs uppercase text-gray-400 font-bold tracking-widest mt-1">Agen MD Property</p>
                   </div>

                   <div className="grid grid-cols-2 gap-4 w-full">
                      <div className="p-3 bg-paper rounded-2xl">
                         <p className="text-sm font-bold text-navy">{prop.agent.rating}</p>
                         <p className="text-[10px] text-gray-400 uppercase tracking-widest">Rating</p>
                      </div>
                      <div className="p-3 bg-paper rounded-2xl">
                         <p className="text-sm font-bold text-navy">{prop.agent.experience}</p>
                         <p className="text-[10px] text-gray-400 uppercase tracking-widest">Pengalaman</p>
                      </div>
                   </div>

                   <div className="w-full space-y-4 pt-4">
                      <button 
                        onClick={() => window.open(`https://wa.me/${prop.agent.phone}`, '_blank')}
                        className="w-full py-4 bg-[#25D366] text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all premium-shadow"
                      >
                         <MessageSquare className="w-5 h-5" />
                         Chat WhatsApp
                      </button>
                      <button className="w-full py-4 bg-navy text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-navy/90 transition-all">
                         <Phone className="w-5 h-5" />
                         Hubungi Telp
                      </button>
                      <button className="w-full py-4 bg-white border-2 border-navy/10 text-navy rounded-2xl font-bold flex items-center justify-center gap-3 hover:border-gold transition-all">
                        <Calendar className="w-5 h-5" />
                        Jadwal Survei
                      </button>
                   </div>

                   <div className="pt-6 border-t border-gray-100 w-full flex justify-between items-center text-sm">
                      <button className="text-gray-400 hover:text-gold flex items-center gap-2">
                        <Share2 className="w-4 h-4" /> Bagikan
                      </button>
                      <button className="text-gray-400 hover:text-red-500 flex items-center gap-2">
                        <Star className="w-4 h-4" /> Simpan
                      </button>
                   </div>
                </div>
             </div>

             <div className="bg-navy p-8 rounded-[2.5rem] premium-shadow text-white space-y-6">
                <h4 className="text-xl font-serif font-bold text-gold">Download Brosur</h4>
                <p className="text-sm text-gray-400">Dapatkan spesifikasi teknis dan detail lengkap dalam format PDF.</p>
                <button className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl flex items-center justify-center gap-3 transition-all">
                   <Download className="w-5 h-5" /> UNDUH PDF
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
