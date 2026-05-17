import { motion } from "motion/react";
import { useLocation } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "Tips Membeli Rumah Pertama untuk Milenial",
    excerpt: "Membeli rumah pertama adalah langkah besar. Berikut adalah panduan lengkap untuk memastikan Anda membuat pilihan yang tepat.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    date: "12 Mei, 2026",
    category: "Tips"
  },
  {
    id: 2,
    title: "Prediksi Investasi Properti di Tahun 2026",
    excerpt: "Analisis mendalam mengenai pasar properti di Indonesia dan area mana yang paling menjanjikan untuk investasi jangka panjang.",
    image: "https://images.unsplash.com/photo-1582408921715-18e7806365c1?auto=format&fit=crop&q=80&w=800",
    date: "08 Mei, 2026",
    category: "Investasi"
  },
  {
    id: 3,
    title: "Rahasia Desain Interior Mewah dengan Budget Terjangkau",
    excerpt: "Anda tidak perlu menghabiskan banyak uang untuk membuat rumah terlihat seperti mansion. Cek rahasianya di sini.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faeaa6?auto=format&fit=crop&q=80&w=800",
    date: "01 Mei, 2026",
    category: "Interior"
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-24 bg-paper min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-20 space-y-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold font-bold tracking-[.3em] uppercase text-sm">Wawasan & Berita</span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-navy mt-2">MD Property Blog</h1>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden premium-shadow group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-gold text-navy px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {post.category}
                </span>
              </div>
              <div className="p-8 space-y-4">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{post.date}</p>
                <h2 className="text-2xl font-serif font-bold text-navy group-hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-500 font-light leading-relaxed line-clamp-3 italic">
                  {post.excerpt}
                </p>
                <button className="text-navy font-bold flex items-center gap-2 hover:text-gold transition-colors pt-4">
                  BACA SELENGKAPNYA <div className="w-5 h-[1px] bg-gold" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
