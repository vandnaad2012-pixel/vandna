
import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, Settings, 
  LogOut, Plus, Trash2, Edit2, Save, X, Search
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { Service, Post, GalleryImage } from '../../types';

const ContentManager: React.FC = () => {
  const { data, updateServices, updatePosts, updateGallery } = useSite();
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'services';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Filter state
  const [searchTerm, setSearchTerm] = useState('');

  const handleDeleteService = (id: string) => {
    if (confirm('Delete this service?')) {
      updateServices(data.services.filter(s => s.id !== id));
    }
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const serviceData: Service = {
      id: editingItem?.id || Date.now().toString(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      image: formData.get('image') as string || 'https://picsum.photos/800/600',
      icon: formData.get('icon') as string || 'Printer',
      category: formData.get('category') as string,
    };

    if (editingItem) {
      updateServices(data.services.map(s => s.id === editingItem.id ? serviceData : s));
    } else {
      updateServices([...data.services, serviceData]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-zinc-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-zinc-800">
          <h2 className="font-black font-heading text-xl uppercase tracking-tighter">
            ADMIN<span className="text-red-600">PANEL</span>
          </h2>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition">
            <LayoutDashboard size={20} /> Overview
          </Link>
          <Link to="/admin/content" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 text-white font-bold transition">
            <FileText size={20} /> Content Manager
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition">
            <Settings size={20} /> Site Settings
          </Link>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-600/10 text-red-500 font-bold transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-grow p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-zinc-900">Content Manager</h1>
            <p className="text-zinc-500">Add, edit or delete website components.</p>
          </div>
          <button 
            onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-red-700 transition"
          >
            <Plus size={20} /> Add New {activeTab.slice(0, -1)}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-zinc-200 mb-8">
          {['services', 'blog', 'gallery'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition relative ${
                activeTab === tab ? 'text-red-600' : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-red-600 rounded-t"></div>}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="mb-6 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <input 
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Grid/List of Content */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.services.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).map(service => (
              <div key={service.id} className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden group">
                <div className="h-40 relative">
                  <img src={service.image} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button 
                      onClick={() => { setEditingItem(service); setIsModalOpen(true); }}
                      className="p-2 bg-white/90 backdrop-blur text-zinc-600 rounded-lg hover:bg-red-600 hover:text-white transition shadow-sm"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteService(service.id)}
                      className="p-2 bg-white/90 backdrop-blur text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition shadow-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-[10px] font-black uppercase text-zinc-400 mb-1">{service.category}</div>
                  <h3 className="font-bold text-zinc-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-zinc-500 line-clamp-2">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Other Tabs Placeholder */}
        {(activeTab === 'blog' || activeTab === 'gallery') && (
           <div className="p-12 bg-white rounded-3xl text-center border-2 border-dashed border-zinc-200">
              <div className="bg-zinc-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ImageIcon className="text-zinc-300" size={40} />
              </div>
              <h3 className="font-bold text-zinc-900">Manage {activeTab} Content</h3>
              <p className="text-zinc-500 text-sm max-w-xs mx-auto mt-2">Use the "Add New" button above to start populating your website's {activeTab}.</p>
           </div>
        )}
      </main>

      {/* Edit Modal (Service) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
              <h3 className="font-black text-xl text-zinc-900">
                {editingItem ? 'Edit' : 'Add New'} Service
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-zinc-400 hover:text-zinc-900 transition">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSaveService} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Service Title</label>
                  <input 
                    name="title"
                    defaultValue={editingItem?.title}
                    required
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Category</label>
                  <input 
                    name="category"
                    defaultValue={editingItem?.category}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Description</label>
                  <textarea 
                    name="description"
                    rows={4}
                    defaultValue={editingItem?.description}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Image URL</label>
                  <input 
                    name="image"
                    defaultValue={editingItem?.image}
                    placeholder="https://picsum.photos/800/600"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase">Icon Name (Lucide)</label>
                  <input 
                    name="icon"
                    defaultValue={editingItem?.icon}
                    placeholder="Printer, Star, etc."
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/10 focus:border-red-600 transition"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-grow py-4 border border-zinc-200 rounded-xl font-bold uppercase tracking-wider text-zinc-500 hover:bg-zinc-50 transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-grow py-4 bg-red-600 text-white rounded-xl font-bold uppercase tracking-wider hover:bg-red-700 transition shadow-lg shadow-red-600/20"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentManager;
