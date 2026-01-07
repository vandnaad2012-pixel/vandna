
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Settings, 
  LogOut, Globe, Palette, PhoneCall, Shield, Save, RotateCcw
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const SettingsManager: React.FC = () => {
  const { data, updateSEO, updateTheme, updateContact, updateGeneral, resetToDefaults } = useSite();
  const [activeTab, setActiveTab] = useState('seo');
  const [success, setSuccess] = useState(false);

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    updateSEO({
      metaTitle: fd.get('metaTitle') as string,
      metaDescription: fd.get('metaDescription') as string,
      keywords: fd.get('keywords') as string,
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    updateContact({
      phone1: fd.get('phone1') as string,
      phone2: fd.get('phone2') as string,
      email: fd.get('email') as string,
      address: fd.get('address') as string,
      whatsapp: fd.get('whatsapp') as string,
      facebook: fd.get('facebook') as string,
      instagram: fd.get('instagram') as string,
      linkedin: fd.get('linkedin') as string,
    });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar - Shared across admin */}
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
          <Link to="/admin/content" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition">
            <FileText size={20} /> Content Manager
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 text-white font-bold transition">
            <Settings size={20} /> Site Settings
          </Link>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-600/10 text-red-500 font-bold transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-grow p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-zinc-900">Site Settings</h1>
            <p className="text-zinc-500">Configure global site options, SEO, and aesthetics.</p>
          </div>
          {success && <span className="text-green-600 font-bold bg-green-50 px-4 py-2 rounded-lg border border-green-100 flex items-center gap-2 animate-bounce">
            <Save size={18} /> Settings Saved!
          </span>}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Tabs Menu */}
          <div className="space-y-2">
            <button 
              onClick={() => setActiveTab('seo')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl text-sm font-bold transition ${activeTab === 'seo' ? 'bg-white shadow-sm text-red-600' : 'text-zinc-500 hover:bg-zinc-100'}`}
            >
              <Globe size={20} /> SEO & Meta Data
            </button>
            <button 
              onClick={() => setActiveTab('contact')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl text-sm font-bold transition ${activeTab === 'contact' ? 'bg-white shadow-sm text-red-600' : 'text-zinc-500 hover:bg-zinc-100'}`}
            >
              <PhoneCall size={20} /> Contact Details
            </button>
            <button 
              onClick={() => setActiveTab('theme')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl text-sm font-bold transition ${activeTab === 'theme' ? 'bg-white shadow-sm text-red-600' : 'text-zinc-500 hover:bg-zinc-100'}`}
            >
              <Palette size={20} /> Design & Theme
            </button>
            <button 
              onClick={() => setActiveTab('system')}
              className={`w-full flex items-center gap-3 p-4 rounded-xl text-sm font-bold transition ${activeTab === 'system' ? 'bg-white shadow-sm text-red-600' : 'text-zinc-500 hover:bg-zinc-100'}`}
            >
              <Shield size={20} /> System Tools
            </button>
          </div>

          {/* Form Area */}
          <div className="lg:col-span-3 bg-white p-10 rounded-3xl shadow-sm border border-zinc-100">
            {activeTab === 'seo' && (
              <form onSubmit={handleSaveSEO} className="space-y-6">
                <h3 className="text-xl font-bold border-b pb-4 mb-6">SEO Configuration</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Site Title</label>
                    <input name="metaTitle" defaultValue={data.seo.metaTitle} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Meta Description</label>
                    <textarea name="metaDescription" rows={4} defaultValue={data.seo.metaDescription} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Keywords (Comma separated)</label>
                    <input name="keywords" defaultValue={data.seo.keywords} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                </div>
                <button type="submit" className="bg-zinc-900 text-white px-10 py-4 rounded-xl font-bold uppercase hover:bg-red-600 transition">Save SEO Settings</button>
              </form>
            )}

            {activeTab === 'contact' && (
              <form onSubmit={handleSaveContact} className="space-y-6">
                <h3 className="text-xl font-bold border-b pb-4 mb-6">Contact & Social Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Primary Phone</label>
                    <input name="phone1" defaultValue={data.contact.phone1} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">WhatsApp Number</label>
                    <input name="whatsapp" defaultValue={data.contact.whatsapp} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Full Office Address</label>
                    <input name="address" defaultValue={data.contact.address} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Email Address</label>
                    <input name="email" defaultValue={data.contact.email} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl" />
                  </div>
                </div>
                <button type="submit" className="bg-zinc-900 text-white px-10 py-4 rounded-xl font-bold uppercase hover:bg-red-600 transition">Update Contacts</button>
              </form>
            )}

            {activeTab === 'theme' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold border-b pb-4 mb-6">Visual Customization</h3>
                <div className="p-8 bg-zinc-50 rounded-2xl text-center border-2 border-dashed border-zinc-200">
                  <p className="text-zinc-500 font-bold mb-4">Color Palette & Typography Controls</p>
                  <div className="flex justify-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-red-600 shadow-lg border-2 border-white"></div>
                    <div className="w-12 h-12 rounded-full bg-zinc-900 shadow-lg border-2 border-white"></div>
                    <div className="w-12 h-12 rounded-full bg-zinc-500 shadow-lg border-2 border-white"></div>
                  </div>
                  <p className="text-xs text-zinc-400">Premium theme customization is unlocked for paid plans.</p>
                </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="space-y-12">
                <div>
                  <h3 className="text-xl font-bold text-red-600 mb-2">Danger Zone</h3>
                  <p className="text-zinc-500 text-sm mb-6">Be careful with these operations as they cannot be undone.</p>
                  <div className="p-6 border border-red-100 rounded-2xl bg-red-50/50 flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-zinc-900">Reset Factory Defaults</h4>
                      <p className="text-sm text-zinc-500">Wipe all customizations and return to original site data.</p>
                    </div>
                    <button 
                      onClick={() => { if(confirm('Are you sure?')) resetToDefaults(); }}
                      className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition flex items-center gap-2"
                    >
                      <RotateCcw size={18} /> Reset All
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsManager;
