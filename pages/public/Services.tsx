
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle2, Star
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';

const Services: React.FC = () => {
  const { data } = useSite();

  return (
    <Layout>
      <section className="bg-zinc-900 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">Our Expertise</h2>
          <h1 className="text-5xl md:text-6xl font-black font-heading mb-6">Printing & Advertising Solutions</h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Explore our comprehensive range of high-quality printing services designed to elevate your brand presence.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {data.services.map((service) => (
              <div key={service.id} className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-zinc-100 transition duration-500">
                <div className="h-64 overflow-hidden relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition"></div>
                  <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest">
                    {service.category}
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                   <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
                   <p className="text-zinc-500 mb-8 flex-grow leading-relaxed">
                     {service.description}
                   </p>
                   <ul className="mb-8 space-y-2">
                     <li className="flex items-center gap-2 text-sm text-zinc-600">
                       <CheckCircle2 size={16} className="text-red-600" /> High-Resolution Output
                     </li>
                     <li className="flex items-center gap-2 text-sm text-zinc-600">
                       <CheckCircle2 size={16} className="text-red-600" /> Weather-Resistant Material
                     </li>
                     <li className="flex items-center gap-2 text-sm text-zinc-600">
                       <CheckCircle2 size={16} className="text-red-600" /> Express Service Available
                     </li>
                   </ul>
                   <Link to="/contact" className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold uppercase text-center hover:bg-red-600 transition shadow-lg flex items-center justify-center gap-2">
                     Enquire Now <ArrowRight size={18} />
                   </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
             <div>
                <div className="text-red-600 font-black text-5xl mb-4">15+</div>
                <div className="uppercase font-bold tracking-widest text-xs text-zinc-400">Years Industry Experience</div>
             </div>
             <div>
                <div className="text-red-600 font-black text-5xl mb-4">500+</div>
                <div className="uppercase font-bold tracking-widest text-xs text-zinc-400">Active Clients</div>
             </div>
             <div>
                <div className="text-red-600 font-black text-5xl mb-4">24h</div>
                <div className="uppercase font-bold tracking-widest text-xs text-zinc-400">Average Turnaround</div>
             </div>
             <div>
                <div className="text-red-600 font-black text-5xl mb-4">100%</div>
                <div className="uppercase font-bold tracking-widest text-xs text-zinc-400">Quality Satisfaction</div>
             </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
