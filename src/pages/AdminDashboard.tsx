import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  BarChart, Users, Home, Settings, LogOut, Plus, 
  Trash2, Edit3, Eye, Search, Filter, Home as HomeIcon
} from "lucide-react";
import { auth, db } from "@/src/lib/firebase";
import { collection, query, getDocs, deleteDoc, doc, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { formatPrice, cn } from "@/src/lib/utils";

export default function AdminDashboard() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = auth.onAuthStateChanged((user) => {
      if (!user) navigate("/login");
    });
    return () => checkAuth();
  }, [navigate]);

  useEffect(() => {
    const fetchProps = async () => {
      const q = query(collection(db, "properties"));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProperties(list);
      setLoading(false);
    };
    fetchProps();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Hapus properti ini?")) {
      await deleteDoc(doc(db, "properties", id));
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const handleLogout = () => {
    auth.signOut();
    navigate("/");
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-navy text-white hidden lg:flex flex-col p-6 sticky top-20 h-[calc(100vh-80px)]">
        <div className="space-y-8 flex-grow">
          <div className="px-4">
             <p className="text-xs uppercase tracking-widest text-gold font-bold">Admin Panel</p>
             <h2 className="text-xl font-serif font-bold mt-1">MD Property</h2>
          </div>
          
          <nav className="space-y-2">
             {[
               { id: "overview", icon: BarChart, label: "Overview" },
               { id: "properties", icon: Home, label: "Properti Saya" },
               { id: "agents", icon: Users, label: "Agen" },
               { id: "settings", icon: Settings, label: "Pengaturan" },
             ].map((item) => (
               <button
                 key={item.id}
                 onClick={() => setActiveTab(item.id)}
                 className={cn(
                   "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all",
                   activeTab === item.id ? "bg-gold text-navy shadow-lg" : "text-white/60 hover:text-white hover:bg-white/5"
                 )}
               >
                 <item.icon className="w-5 h-5" />
                 {item.label}
               </button>
             ))}
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 transition-all font-medium"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 lg:p-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
           <div>
              <h1 className="text-4xl font-serif font-bold text-navy capitalize">{activeTab}</h1>
              <p className="text-gray-500 italic mt-1 font-light">Kelola listing dan data properti Anda secara real-time.</p>
           </div>
           {activeTab === "properties" && (
             <button className="flex items-center gap-2 bg-gold text-navy px-8 py-3 rounded-xl font-bold hover:bg-gold-light transition-all premium-shadow">
                <Plus className="w-5 h-5" /> Tambah Properti
             </button>
           )}
        </header>

        {activeTab === "overview" && (
          <div className="space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: "Total Properti", val: "124", icon: Home, color: "bg-blue-50 text-blue-600" },
                  { label: "Properti Terjual", val: "86", icon: Users, color: "bg-green-50 text-green-600" },
                  { label: "Pendapatan Bulan Ini", val: "2.4M", icon: BarChart, color: "bg-gold/10 text-gold" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl premium-shadow border border-gray-100 flex items-center gap-6">
                     <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", stat.color)}>
                        <stat.icon className="w-7 h-7" />
                     </div>
                     <div>
                        <p className="text-3xl font-bold text-navy">{stat.val}</p>
                        <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">{stat.label}</p>
                     </div>
                  </div>
                ))}
             </div>

             <div className="bg-white p-10 rounded-[2.5rem] premium-shadow border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-navy mb-8">Aktivitas Terakhir</h3>
                <div className="space-y-6">
                   {[1, 2, 3].map(i => (
                     <div key={i} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center text-gold"><Plus className="w-5 h-5" /></div>
                           <div>
                              <p className="font-bold text-navy">Properti baru ditambahkan</p>
                              <p className="text-sm text-gray-400 italic">2 jam yang lalu oleh Admin</p>
                           </div>
                        </div>
                        <button className="text-navy hover:text-gold transition-colors"><Eye className="w-5 h-5" /></button>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {activeTab === "properties" && (
          <div className="bg-white rounded-[2.5rem] premium-shadow border border-gray-100 overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full max-w-sm">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                   <input type="text" placeholder="Cari properti..." className="w-full bg-gray-50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-gold" />
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-navy transition-colors">
                   <Filter className="w-4 h-4" /> Filter Lanjut
                </button>
             </div>
             
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                         <th className="px-8 py-4 text-xs uppercase tracking-widest text-gray-400 font-bold">Properti</th>
                         <th className="px-8 py-4 text-xs uppercase tracking-widest text-gray-400 font-bold">Harga</th>
                         <th className="px-8 py-4 text-xs uppercase tracking-widest text-gray-400 font-bold">Tipe</th>
                         <th className="px-8 py-4 text-xs uppercase tracking-widest text-gray-400 font-bold">Status</th>
                         <th className="px-8 py-4 text-xs uppercase tracking-widest text-gray-400 font-bold">Aksi</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-50">
                      {loading ? (
                        <tr><td colSpan={5} className="text-center py-10 font-italic text-gray-400">Memuat data...</td></tr>
                      ) : properties.length === 0 ? (
                        <tr><td colSpan={5} className="text-center py-10 font-italic text-gray-400">Belum ada properti.</td></tr>
                      ) : (
                        properties.map((p) => (
                          <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                             <td className="px-8 py-6">
                                <div className="flex items-center gap-4">
                                   <div className="w-16 h-12 bg-gray-200 rounded-lg overflow-hidden">
                                      {p.images?.[0] && <img src={p.images[0]} className="w-full h-full object-cover" />}
                                   </div>
                                   <div>
                                      <p className="font-bold text-navy leading-tight">{p.title}</p>
                                      <p className="text-xs text-gray-400 italic">{p.location}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-8 py-6 font-bold text-navy font-mono text-sm">{formatPrice(p.price)}</td>
                             <td className="px-8 py-6 font-medium text-gray-500 capitalize">{p.type}</td>
                             <td className="px-8 py-6">
                                <span className={cn(
                                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                  p.status === "sale" ? "bg-blue-50 text-blue-600" : "bg-gold/10 text-gold"
                                )}>
                                   {p.status}
                                </span>
                             </td>
                             <td className="px-8 py-6">
                                <div className="flex items-center gap-3">
                                   <button className="p-2 bg-paper rounded-lg text-gray-400 hover:text-gold transition-colors"><Edit3 className="w-4 h-4" /></button>
                                   <button 
                                      onClick={() => handleDelete(p.id)}
                                      className="p-2 bg-paper rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                                   >
                                      <Trash2 className="w-4 h-4" />
                                   </button>
                                </div>
                             </td>
                          </tr>
                        ))
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        )}
      </main>
    </div>
  );
}
