
import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';
import { Maximize2, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const { data } = useSite();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const categories = ['All', ...new Set(data.gallery.map(img => img.category))];
  const filteredGallery = filter === 'All' 
    ? data.gallery 
    : data.gallery.filter(img => img.category === filter);

  return (
    <Layout>
      <section className="bg-zinc-900 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">Our Portfolio</h2>
          <h1 className="text-5xl font-black font-heading mb-6">Excellence in Action</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            A visual showcase of our best printing and signage projects for clients across various sectors.
          </p>
        </div>
      </section>

      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition shadow-sm ${
                  filter === cat ? 'bg-red-600 text-white' : 'bg-white text-zinc-500 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGallery.map(img => (
              <div 
                key={img.id} 
                className="group relative h-80 bg-zinc-200 rounded-3xl overflow-hidden cursor-pointer shadow-lg"
                onClick={() => setLightbox(img.url)}
              >
                <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-8">
                  <div className="bg-red-600 text-white w-fit px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest mb-2">
                    {img.category}
                  </div>
                  <h4 className="text-white text-xl font-bold">{img.title}</h4>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="bg-white/90 p-3 rounded-full text-zinc-900">
                    <Maximize2 size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
          <button 
            onClick={() => setLightbox(null)}
            className="absolute top-8 right-8 text-white hover:text-red-600 transition"
          >
            <X size={48} />
          </button>
          <img src={lightbox} className="max-w-full max-h-[85vh] rounded-xl shadow-2xl shadow-red-600/10" />
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
