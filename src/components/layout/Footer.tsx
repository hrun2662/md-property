import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center transform rotate-3">
                <span className="text-navy font-serif font-bold text-xl">MD</span>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight text-white">
                Property
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-xs">
              Temukan properti terbaik dengan layanan profesional dan terpercaya. 
              Mewujudkan hunian impian Anda adalah misi utama kami.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-gold hover:text-navy transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-gold hover:text-navy transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-gold hover:text-navy transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-gold hover:text-navy transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/properties" className="text-gray-400 hover:text-white transition-colors">Semua Properti</Link></li>
              <li><Link to="/agents" className="text-gray-400 hover:text-white transition-colors">Agen Properti</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">Tentang Kami</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Artikel & Berita</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Kontak Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                <span className="text-gray-400">Jl. Property Modern No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span className="text-gray-400">+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span className="text-gray-400">hello@mdproperty.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Newsletter</h4>
            <p className="text-gray-400 mb-4">Dapatkan update properti terbaru langsung di email Anda.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-gold transition-colors text-white"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-gold text-navy rounded-lg hover:bg-gold-light transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm italic">
            &copy; {new Date().getFullYear()} MD Property. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 italic">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
