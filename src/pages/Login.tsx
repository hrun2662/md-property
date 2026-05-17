import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, ArrowRight, Home as HomeIcon } from "lucide-react";
import { auth } from "@/src/lib/firebase";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err: any) {
      setError("Email atau password salah.");
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err) {
      setError("Gagal login dengan Google.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-paper px-4">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-navy z-0" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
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
          <h1 className="text-3xl font-serif font-bold text-navy">Selamat Datang</h1>
          <p className="text-gray-500 italic">Masuk untuk mengelola properti impian Anda</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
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
                placeholder="********"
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
            Masuk Sekarang
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 space-y-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold"><span className="bg-white px-4 text-gray-400">Atau</span></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full bg-white border border-gray-200 text-navy py-4 rounded-2xl flex items-center justify-center gap-3 font-bold hover:bg-gray-50 transition-all"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Lanjutkan dengan Google
          </button>

          <p className="text-center text-gray-500 text-sm">
            Belum punya akun? <Link to="/register" className="text-gold font-bold hover:underline">Daftar Sekarang</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
