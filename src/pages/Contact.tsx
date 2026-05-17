import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Hubungi Kami</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy mt-2">Masukan & Pertanyaan</h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="bg-navy p-10 rounded-[2.5rem] text-white space-y-10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-1/2 translate-x-1/2" />
               <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-gold">Informasi Kontak</h3>
                  <p className="text-gray-400 font-light">Tim kami siap membantu Anda 24/7.</p>
               </div>

               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group hover:border-gold transition-all">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Telepon</p>
                      <p className="font-bold">+62 812 3456 7890</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group hover:border-gold transition-all">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Email</p>
                      <p className="font-bold">support@mdproperty.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 group hover:border-gold transition-all">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Kantor</p>
                      <p className="font-bold">Jl. Modern 123, Jakarta</p>
                    </div>
                  </div>
               </div>

               <div className="pt-8 border-t border-white/10">
                  <p className="text-sm mb-4 italic">Social Media:</p>
                  <div className="flex gap-4">
                    {/* Social icons here */}
                    <div className="w-10 h-10 bg-white/5 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold transition-all cursor-pointer">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-12 rounded-[2.5rem] premium-shadow border border-gray-100">
               {submitted ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center py-20 space-y-6"
                 >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                       <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-navy">Pesan Terkirim!</h3>
                    <p className="text-gray-500 max-w-sm mx-auto italic">
                      Terima kasih telah menghubungi kami. Tim kami akan menghubungi Anda sesegera mungkin.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="text-gold font-bold underline"
                    >
                      Kirim pesan lagi
                    </button>
                 </motion.div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Nama Lengkap</label>
                          <input 
                             type="text" 
                             required
                             placeholder="John Doe"
                             className="w-full bg-paper border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-gold transition-all font-medium"
                             value={formData.name}
                             onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Email Address</label>
                          <input 
                             type="email" 
                             required
                             placeholder="john@example.com"
                             className="w-full bg-paper border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-gold transition-all font-medium"
                             value={formData.email}
                             onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Subjek</label>
                       <input 
                          type="text" 
                          required
                          placeholder="Pertanyaan Mengenai Properti..."
                          className="w-full bg-paper border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-gold transition-all font-medium"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Pesan Anda</label>
                       <textarea 
                          rows={6}
                          required
                          placeholder="Tulis pesan lengkap Anda di sini..."
                          className="w-full bg-paper border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:border-gold transition-all font-medium resize-none"
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                       />
                    </div>

                    <button 
                       type="submit"
                       className="w-full bg-navy text-white py-5 rounded-2xl font-bold premium-shadow hover:bg-navy/90 transition-all flex items-center justify-center gap-3 group"
                    >
                       Kirim Pesan
                       <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                 </form>
               )}
            </div>
          </div>
        </div>

        <div className="mt-24 rounded-[3rem] overflow-hidden premium-shadow h-[500px] bg-gray-200">
           <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126906.90159495!2d106.7451016625!3d-6.229728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bfdf36fdfb1!2sSouth%20Jakarta%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
           />
        </div>
      </div>
    </div>
  );
}
