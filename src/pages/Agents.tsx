import { motion } from "motion/react";
import { Phone, Mail, Instagram, Star, Award, MapPin } from "lucide-react";

const agents = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Senior Property Consultant",
    photo: "https://i.pravatar.cc/150?u=budi",
    experience: "8 Tahun",
    rating: 4.9,
    deals: 124,
    location: "Jakarta Selatan",
    bio: "Spesialis properti mewah di kawasan Kebayoran Baru dan Pondok Indah."
  },
  {
    id: 2,
    name: "Siska Putri",
    role: "Residential Specialist",
    photo: "https://i.pravatar.cc/150?u=siska",
    experience: "5 Tahun",
    rating: 5.0,
    deals: 86,
    location: "Jakarta Pusat",
    bio: "Ahli dalam apartemen premium dan penthouse di pusat bisnis Jakarta."
  },
  {
    id: 3,
    name: "Made Wijaya",
    role: "Villa & Resort Advisor",
    photo: "https://i.pravatar.cc/150?u=made",
    experience: "10 Tahun",
    rating: 4.8,
    deals: 62,
    location: "Bali",
    bio: "Kenal setiap sudut Bali untuk investasi villa yang menguntungkan."
  },
  {
    id: 4,
    name: "Andi Wijaya",
    role: "Investment Consultant",
    photo: "https://i.pravatar.cc/150?u=andi",
    experience: "4 Tahun",
    rating: 4.7,
    deals: 45,
    location: "Tangerang & Serpong",
    bio: "Membantu milenial menemukan hunian pertama dengan potensi kenaikan nilai tinggi."
  },
  {
    id: 5,
    name: "Linda Tan",
    role: "Modern Living Specialist",
    photo: "https://i.pravatar.cc/150?u=linda",
    experience: "6 Tahun",
    rating: 4.9,
    deals: 93,
    location: "Jakarta Pusat",
    bio: "Fokus pada hunian modern dan minimalist dengan gaya hidup urban."
  },
  {
    id: 6,
    name: "Robert Gunawan",
    role: "Elite Estate Manager",
    photo: "https://i.pravatar.cc/150?u=robert",
    experience: "15 Tahun",
    rating: 5.0,
    deals: 210,
    location: "Seluruh Indonesia",
    bio: "Berpengalaman menangani transaksi besar untuk klien VVIP."
  }
];

export default function Agents() {
  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Tim Profesional</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy mt-2">Agen Handal Kami</h1>
            <p className="text-gray-500 max-w-2xl mx-auto italic mt-4 font-light leading-relaxed">
              Tim agen kami adalah para profesional yang telah melalui kurasi ketat untuk memastikan 
              Anda mendapatkan layanan terbaik dalam setiap transaksi properti.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {agents.map((agent, i) => (
            <motion.div 
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden premium-shadow group border border-gray-100 hover:border-gold transition-all duration-500"
            >
              <div className="relative p-8 text-center space-y-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-gold shadow-xl">
                    <img src={agent.photo} alt={agent.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-gold text-navy w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg">
                    {agent.rating}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-bold text-navy">{agent.name}</h3>
                  <p className="text-gold font-bold text-sm uppercase tracking-widest">{agent.role}</p>
                </div>

                <div className="flex items-center justify-center gap-6 py-4 border-y border-gray-50">
                  <div className="text-center">
                    <p className="text-xl font-bold text-navy">{agent.experience}</p>
                    <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Pengalaman</p>
                  </div>
                  <div className="w-px h-8 bg-gray-100" />
                  <div className="text-center">
                    <p className="text-xl font-bold text-navy">{agent.deals}</p>
                    <p className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Transaksi</p>
                  </div>
                </div>

                <p className="text-gray-500 italic text-sm font-light leading-relaxed">
                   "{agent.bio}"
                </p>

                <div className="flex items-center gap-2 justify-center text-gray-400 text-xs">
                   <MapPin className="w-3 h-3 text-gold" />
                   {agent.location}
                </div>

                <div className="flex gap-4 justify-center pt-4">
                  <button className="p-3 bg-paper rounded-full text-navy hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-paper rounded-full text-navy hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1">
                    <Mail className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-paper rounded-full text-navy hover:bg-gold hover:text-white transition-all transform hover:-translate-y-1">
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 bg-navy rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          <Award className="w-16 h-16 text-gold mx-auto relative z-10" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white relative z-10">Ingin Menjadi Bagian dari Kami?</h2>
          <p className="text-gray-400 max-w-xl mx-auto relative z-10">
            Kami selalu mencari individu berbakat dan berdedikasi untuk bergabung dengan jaringan agen properti terbaik di Indonesia.
          </p>
          <button className="bg-gold text-navy px-12 py-5 rounded-full font-bold text-lg hover:bg-gold-light transition-all premium-shadow relative z-10">
            Bergabung Sekarang
          </button>
        </motion.div>
      </div>
    </div>
  );
}
