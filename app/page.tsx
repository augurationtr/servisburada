export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0f14] text-white font-sans">

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-[#0d0f14]/90 backdrop-blur border-b border-white/10 px-8 flex items-center justify-between h-16">
        <div className="text-3xl font-black tracking-widest">
          Servis<span className="text-[#e8512a]">Burada</span>
        </div>
        <div className="flex gap-6 text-sm font-semibold text-gray-400">
          <a href="#" className="hover:text-white transition">Servisler</a>
          <a href="#" className="hover:text-white transition">Topluluk</a>
          <a href="#" className="hover:text-white transition">Marka Grupları</a>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 text-sm font-bold border border-white/20 rounded-lg hover:border-[#e8512a] hover:text-[#e8512a] transition">
            Giriş Yap
          </button>
          <button className="px-4 py-2 text-sm font-bold bg-[#e8512a] rounded-lg hover:bg-[#d94420] transition">
            Üye Ol
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center px-8 py-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(232,81,42,0.12),transparent)] pointer-events-none" />
        <div className="inline-block bg-[#e8512a]/10 border border-[#e8512a]/30 text-[#e8512a] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
          🔧 Türkiye'nin Servis Topluluğu
        </div>
        <h1 className="text-7xl font-black tracking-tight leading-none mb-6">
          Güvenilir Servis<br />
          <span className="text-[#e8512a]">Gerçek Yorumlar</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Arabanızı götürmeden önce gerçek deneyimleri okuyun. İl, ilçe ve marka bazında binlerce servis yorumu.
        </p>

        {/* SEARCH */}
        <div className="bg-[#181c28] border border-white/10 rounded-2xl p-6 max-w-3xl mx-auto shadow-2xl">
          <div className="grid grid-cols-4 gap-3">
            {["📍 İl", "📌 İlçe", "🚗 Araç Markası", "🔧 Tamir Konusu"].map((label) => (
              <div key={label} className="flex flex-col gap-1">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">{label}</label>
                <select className="bg-[#13161e] border border-white/10 text-white px-3 py-2 rounded-lg text-sm font-medium focus:outline-none focus:border-[#e8512a]">
                  <option>Seçin...</option>
                </select>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-[#e8512a] hover:bg-[#d94420] text-white font-bold py-3 rounded-xl transition text-sm tracking-wide">
            🔍 SERVİS ARA
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="flex justify-center gap-16 py-8 border-y border-white/10">
        {[
          { num: "18.400+", label: "Servis Yorumu" },
          { num: "3.200+", label: "Kayıtlı Servis" },
          { num: "42.000+", label: "Topluluk Üyesi" },
          { num: "81", label: "İl Kapsama" },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-4xl font-black text-[#e8512a]">{s.num}</div>
            <div className="text-xs font-semibold text-gray-500 mt-1 tracking-wide">{s.label}</div>
          </div>
        ))}
      </section>

      {/* SERVİSLER */}
      <section className="max-w-6xl mx-auto px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-black tracking-tight">
            En Çok <span className="text-[#e8512a]">Yorumlanan</span> Servisler
          </h2>
          <a href="#" className="text-sm font-bold text-[#e8512a] hover:opacity-70 transition">Tümünü Gör →</a>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {[
            { icon: "🔧", name: "Yılmaz Oto Servis", location: "Kadıköy, İstanbul", rating: "4.9", reviews: "312", tags: ["Motor", "Şanzıman", "VW Uzmanı"], badge: "✓ Doğrulandı", badgeColor: "text-green-400 bg-green-400/10 border-green-400/20" },
            { icon: "⚡", name: "Tekniker Elektrik", location: "Şişli, İstanbul", rating: "4.7", reviews: "198", tags: ["Elektrik", "ECU", "BMW · Mercedes"], badge: "🔥 Popüler", badgeColor: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" },
            { icon: "🎨", name: "Usta Kaporta & Boya", location: "Üsküdar, İstanbul", rating: "4.8", reviews: "244", tags: ["Kaporta", "Boya", "Tüm Markalar"], badge: "✓ Doğrulandı", badgeColor: "text-green-400 bg-green-400/10 border-green-400/20" },
          ].map((s) => (
            <div key={s.name} className="bg-[#181c28] border border-white/10 rounded-xl p-6 hover:border-[#e8512a]/40 hover:-translate-y-1 transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 bg-[#e8512a]/10 rounded-xl flex items-center justify-center text-xl">{s.icon}</div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full border ${s.badgeColor}`}>{s.badge}</span>
              </div>
              <div className="font-bold text-lg mb-1">{s.name}</div>
              <div className="text-sm text-gray-400 mb-3">📍 {s.location}</div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-yellow-400 text-sm">★★★★★</span>
                <span className="font-black">{s.rating}</span>
                <span className="text-xs text-gray-500">({s.reviews} yorum)</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map(tag => (
                  <span key={tag} className="bg-[#13161e] border border-white/10 text-gray-400 text-xs px-2 py-0.5 rounded">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  )
}