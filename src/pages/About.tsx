import { motion } from "motion/react";
import { CheckCircle, Award, ShieldCheck, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Tentang Kami</span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy leading-tight">
                Membangun <span className="text-gold italic">Masa Depan</span> Melalui Hunian.
              </h1>
            </div>
            <p className="text-lg text-gray-600 font-light leading-relaxed italic">
              MD Property bukan sekadar agen real estate. Kami adalah mitra Anda dalam merancang masa depan. Sejak 2014, kami telah membantu ribuan keluarga menemukan tempat yang mereka sebut rumah.
            </p>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <h3 className="text-3xl font-serif font-bold text-navy">12th</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Tahun Keunggulan</p>
               </div>
               <div className="space-y-2">
                  <h3 className="text-3xl font-serif font-bold text-navy">98%</h3>
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Klien Puas</p>
               </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-[4rem] overflow-hidden premium-shadow transform rotate-3">
               <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=90&w=800" alt="Office" className="w-full h-[600px] object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[3rem] shadow-2xl space-y-4 hidden md:block">
               <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center">
                  <Award className="w-10 h-10 text-gold" />
               </div>
               <p className="font-serif font-bold text-2xl text-navy">Agen Terpercaya 2026</p>
               <p className="text-sm text-gray-500 italic">Diberikan oleh Real Estate Association</p>
            </div>
          </motion.div>
        </div>

        <section className="py-24 space-y-16">
           <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Nilai-Nilai Kami</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { title: "Integritas", desc: "Kejujuran dan transparansi adalah pondasi dari setiap transaksi yang kami lakukan.", icon: ShieldCheck },
                { title: "Keamanan", desc: "Kami memastikan setiap properti memiliki legalitas yang jelas dan aman untuk dimiliki.", icon: Zap },
                { title: "Layanan Cepat", desc: "Waktu Anda berharga. Kami merespons setiap permintaan dengan kecepatan dan akurasi.", icon: CheckCircle },
              ].map((v, i) => (
                <div key={i} className="bg-white p-12 rounded-[2.5rem] premium-shadow border border-gray-100 space-y-6 text-center hover:border-gold transition-all">
                   <div className="w-16 h-16 bg-paper mx-auto rounded-2xl flex items-center justify-center text-gold">
                      <v.icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-serif font-bold text-navy">{v.title}</h3>
                   <p className="text-gray-500 italic leading-relaxed">{v.desc}</p>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
}
