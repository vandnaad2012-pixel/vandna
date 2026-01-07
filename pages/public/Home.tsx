
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Printer, ShieldCheck, Zap, Users, Star, 
  CheckCircle2, Clock, MapPin, Phone
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';

const Home: React.FC = () => {
  const { data } = useSite();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-zinc-950 text-white overflow-hidden">
        {/* Background Overlay with Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-red-600"></span>
              Modern Advertising Solutions
            </h2>
            <h1 className="text-5xl md:text-7xl font-black font-heading mb-6 leading-[1.1]">
              {data.businessName} <br />
              <span className="text-red-600">{data.tagline}</span>
            </h1>
            <p className="text-lg text-zinc-300 mb-10 max-w-xl leading-relaxed">
              We provide high-quality printing and complete indoor-outdoor advertising solutions for your business success. From Flex to LED boards, we cover it all.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="bg-red-600 text-white px-8 py-4 rounded font-bold uppercase hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-600/20">
                Our Services <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="bg-white text-zinc-950 px-8 py-4 rounded font-bold uppercase hover:bg-zinc-100 transition">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats or Trust Badges */}
        <div className="absolute bottom-0 right-0 p-8 hidden xl:block">
           <div className="bg-red-600 p-8 rounded-tl-3xl shadow-2xl">
              <div className="flex gap-12">
                 <div className="text-center">
                    <p className="text-4xl font-black">15+</p>
                    <p className="text-xs uppercase font-bold text-red-100">Years Experience</p>
                 </div>
                 <div className="text-center">
                    <p className="text-4xl font-black">10k+</p>
                    <p className="text-xs uppercase font-bold text-red-100">Projects Done</p>
                 </div>
                 <div className="text-center">
                    <p className="text-4xl font-black">100%</p>
                    <p className="text-xs uppercase font-bold text-red-100">Client Trust</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-red-600 font-bold uppercase tracking-widest mb-2">Printing Excellence</h2>
              <h3 className="text-4xl font-black font-heading text-zinc-900">Our Premium Services</h3>
            </div>
            <Link to="/services" className="text-zinc-600 font-bold hover:text-red-600 transition flex items-center gap-1 group">
              View All Services <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.services.slice(0, 6).map((service) => (
              <div key={service.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition group border border-zinc-100">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded shadow-lg">
                    <Printer size={20} />
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-3 text-zinc-900">{service.title}</h4>
                  <p className="text-zinc-500 mb-6 line-clamp-2">
                    {service.description}
                  </p>
                  <Link to="/contact" className="text-red-600 font-black uppercase text-sm flex items-center gap-1 hover:gap-3 transition-all">
                    Enquire Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-zinc-100 rounded-3xl overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop" 
                 alt="Our Workshop" 
                 className="w-full h-full object-cover"
               />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-10 rounded-2xl shadow-2xl border border-zinc-50 hidden md:block">
               <div className="flex flex-col items-center gap-2">
                  <ShieldCheck size={48} className="text-red-600" />
                  <span className="text-zinc-900 font-black text-2xl uppercase tracking-tighter">Verified Agency</span>
               </div>
            </div>
          </div>
          <div>
            <h2 className="text-red-600 font-bold uppercase tracking-widest mb-2">Why Partner With Us?</h2>
            <h3 className="text-4xl font-black font-heading text-zinc-900 mb-8 leading-tight">
              Crafting Powerful Visual Identities for Every Business
            </h3>
            <p className="text-lg text-zinc-600 mb-12 leading-relaxed">
              At MONIKA ADVERTISING, we combine artistic creativity with cutting-edge printing technology. We don't just print; we build brands that stand out in a crowded market.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="bg-red-50 text-red-600 p-3 rounded-lg h-fit">
                  <Zap size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Ultra Fast Delivery</h4>
                  <p className="text-sm text-zinc-500">We value your time. Quick turnaround for all projects.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 text-red-600 p-3 rounded-lg h-fit">
                  <Star size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Premium Quality</h4>
                  <p className="text-sm text-zinc-500">Only high-grade materials and latest technology.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 text-red-600 p-3 rounded-lg h-fit">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">Expert Team</h4>
                  <p className="text-sm text-zinc-500">Skilled professionals with years of experience.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 text-red-600 p-3 rounded-lg h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 mb-1">24/7 Support</h4>
                  <p className="text-sm text-zinc-500">Dedicated assistance for all your queries.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-black font-heading mb-6">Ready to Boost Your Brand Visibility?</h2>
          <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
            Get in touch with us today for a free consultation and a competitive quote for your next advertising project.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href={`tel:${data.contact.phone1}`} className="bg-zinc-950 text-white px-10 py-4 rounded-full font-bold uppercase hover:bg-zinc-800 transition shadow-xl">
              Call Us: {data.contact.phone1}
            </a>
            <Link to="/contact" className="bg-white text-red-600 px-10 py-4 rounded-full font-bold uppercase hover:bg-zinc-100 transition shadow-xl">
              Get Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-zinc-50">
        <div className="container mx-auto px-4">
          <p className="text-center text-zinc-400 font-bold uppercase tracking-widest mb-12">Trusted By Companies Across India</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
            {/* Dummy Client Logos */}
            <div className="text-3xl font-black text-zinc-900">CORPCO</div>
            <div className="text-3xl font-black text-zinc-900">BRANDX</div>
            <div className="text-3xl font-black text-zinc-900">NEXUS</div>
            <div className="text-3xl font-black text-zinc-900">GLOBAL</div>
            <div className="text-3xl font-black text-zinc-900">TECHNI</div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
