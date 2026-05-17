import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import { auth } from "@/src/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      navigate("/");
    } catch (err: any) {
      setError("Gagal mendaftar. Email mungkin sudah terdaftar.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-paper px-4">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-navy z-0" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] premium-shadow border border-gray-100 p-8 md:p-12 relative z-10"
      >
        <div className="text-center space-y-4 mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center">
              <span className="text-gold font-serif font-bold text-xl">MD</span>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-navy">
              Property
            </span>
          </Link>
          <h1 className="text-3xl font-serif font-bold text-navy">Buat Akun Baru</h1>
          <p className="text-gray-500 italic">Mulai perjalanan properti Anda hari ini</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Username</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold" />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Lengkap"
                className="w-full bg-paper border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full bg-paper border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold transition-all"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold ml-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 karakter"
                className="w-full bg-paper border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-gold transition-all"
                required
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium italic">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-navy text-white rounded-2xl py-4 font-bold premium-shadow hover:bg-navy/90 transition-all flex items-center justify-center gap-2 group"
          >
            Daftar Sekarang
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <p className="text-gray-500 text-sm italic">
            Dengan mendaftar, Anda menyetujui <a href="#" className="text-gold underline">Syarat & Ketentuan</a> kami.
          </p>
          <p className="text-center text-gray-500 text-sm">
            Sudah punya akun? <Link to="/login" className="text-gold font-bold hover:underline">Masuk Di Sini</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
