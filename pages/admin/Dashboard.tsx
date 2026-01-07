
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, FileText, Image as ImageIcon, Settings, 
  LogOut, Plus, ExternalLink, MousePointer2, Users, Eye
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const AdminDashboard: React.FC = () => {
  const { data } = useSite();
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('monika_admin_auth');
    navigate('/admin/login');
  };

  const stats = [
    { label: 'Total Services', value: data.services.length, icon: MousePointer2, color: 'bg-blue-500' },
    { label: 'Blog Posts', value: data.posts.length, icon: FileText, color: 'bg-purple-500' },
    { label: 'Gallery Images', value: data.gallery.length, icon: ImageIcon, color: 'bg-orange-500' },
    { label: 'Total Visits', value: '1,284', icon: Eye, color: 'bg-green-500' },
  ];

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
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-600 text-white font-bold transition">
            <LayoutDashboard size={20} /> Overview
          </Link>
          <Link to="/admin/content" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition">
            <FileText size={20} /> Content Manager
          </Link>
          <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition">
            <Settings size={20} /> Site Settings
          </Link>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-600/10 text-red-500 font-bold transition"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-grow p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-zinc-900">Dashboard</h1>
            <p className="text-zinc-500">Welcome back to Monika Advertising CMS.</p>
          </div>
          <Link to="/" target="_blank" className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-zinc-200 text-zinc-600 hover:text-red-600 transition">
            Visit Website <ExternalLink size={16} />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
              <div className="flex justify-between items-start mb-4">
                <div className={`${stat.color} p-3 rounded-xl text-white`}>
                  <stat.icon size={24} />
                </div>
              </div>
              <h3 className="text-3xl font-black text-zinc-900 mb-1">{stat.value}</h3>
              <p className="text-zinc-500 text-sm font-bold uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold mb-6 text-zinc-900">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link to="/admin/content?tab=services" className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:border-red-600 transition group">
            <div className="bg-zinc-100 p-4 rounded-full w-fit mb-4 group-hover:bg-red-50 group-hover:text-red-600 transition">
              <Plus size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Manage Services</h3>
            <p className="text-zinc-500 text-sm">Add or update your printing services, prices, and descriptions.</p>
          </Link>
          <Link to="/admin/content?tab=blog" className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:border-red-600 transition group">
            <div className="bg-zinc-100 p-4 rounded-full w-fit mb-4 group-hover:bg-red-50 group-hover:text-red-600 transition">
              <FileText size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Write Blog Post</h3>
            <p className="text-zinc-500 text-sm">Keep your audience engaged with the latest industry trends.</p>
          </Link>
          <Link to="/admin/settings" className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:border-red-600 transition group">
            <div className="bg-zinc-100 p-4 rounded-full w-fit mb-4 group-hover:bg-red-50 group-hover:text-red-600 transition">
              <Settings size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Update SEO</h3>
            <p className="text-zinc-500 text-sm">Optimize your website metadata to rank higher on search engines.</p>
          </Link>
        </div>

        {/* Recent Activity (Placeholder) */}
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
            <h3 className="font-bold text-zinc-900">Recent Services</h3>
            <Link to="/admin/content" className="text-red-600 text-sm font-bold">View All</Link>
          </div>
          <div className="divide-y divide-zinc-100">
            {data.services.slice(0, 5).map((service) => (
              <div key={service.id} className="p-4 flex items-center justify-between hover:bg-zinc-50 transition">
                <div className="flex items-center gap-4">
                  <img src={service.image} className="w-12 h-12 rounded object-cover" />
                  <div>
                    <h4 className="font-bold text-sm">{service.title}</h4>
                    <p className="text-xs text-zinc-500">{service.category}</p>
                  </div>
                </div>
                <button className="text-zinc-400 hover:text-zinc-900">
                  <Settings size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
