
import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';

const Blog: React.FC = () => {
  const { data } = useSite();

  return (
    <Layout>
      <section className="bg-zinc-950 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">Latest Insights</h2>
          <h1 className="text-5xl font-black font-heading mb-6">Our Blog & News</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Tips, trends, and stories from the frontlines of the printing and advertising world.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Blog Posts */}
            <div className="lg:col-span-2 space-y-12">
              {data.posts.map(post => (
                <article key={post.id} className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl transition duration-500">
                  <div className="h-96 overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  </div>
                  <div className="p-10 md:p-14">
                    <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">
                      <span className="flex items-center gap-2"><Calendar size={14} className="text-red-600" /> {new Date(post.date).toLocaleDateString()}</span>
                      <span className="flex items-center gap-2"><User size={14} className="text-red-600" /> By {post.author}</span>
                      <span className="flex items-center gap-2"><Tag size={14} className="text-red-600" /> {post.category}</span>
                    </div>
                    <h3 className="text-3xl font-black font-heading text-zinc-900 mb-6 group-hover:text-red-600 transition">
                      {post.title}
                    </h3>
                    <p className="text-zinc-500 text-lg leading-relaxed mb-8">
                      {post.content.slice(0, 200)}...
                    </p>
                    <button className="bg-zinc-950 text-white px-10 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-red-600 transition flex items-center gap-2">
                      Read Full Article <ArrowRight size={20} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-12">
               <div className="bg-zinc-50 p-10 rounded-3xl border border-zinc-100">
                  <h4 className="text-xl font-bold mb-6 border-b border-red-600 pb-2 inline-block">Search Blog</h4>
                  <div className="relative">
                     <input type="text" placeholder="Type here..." className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl" />
                  </div>
               </div>

               <div className="bg-zinc-50 p-10 rounded-3xl border border-zinc-100">
                  <h4 className="text-xl font-bold mb-6 border-b border-red-600 pb-2 inline-block">Categories</h4>
                  <ul className="space-y-4">
                     {['Printing Tech', 'Marketing Tips', 'Case Studies', 'Company News'].map(cat => (
                        <li key={cat} className="flex justify-between items-center group cursor-pointer">
                           <span className="text-zinc-600 group-hover:text-red-600 font-bold transition">{cat}</span>
                           <span className="bg-white px-2 py-1 rounded text-[10px] font-black border border-zinc-100">12</span>
                        </li>
                     ))}
                  </ul>
               </div>

               <div className="bg-red-600 p-10 rounded-3xl text-white shadow-2xl shadow-red-600/20">
                  <h4 className="text-xl font-bold mb-4">Newsletter</h4>
                  <p className="text-red-100 mb-6 text-sm">Subscribe to get latest updates and discount offers directly in your inbox.</p>
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-xl placeholder:text-red-100 text-white mb-4 outline-none focus:bg-white/30" />
                  <button className="w-full bg-white text-red-600 py-3 rounded-xl font-bold uppercase text-sm">Subscribe Now</button>
               </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
