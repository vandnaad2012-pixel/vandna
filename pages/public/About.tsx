
import React from 'react';
import { 
  CheckCircle2, Target, Eye, Award, Clock, Heart
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';

const About: React.FC = () => {
  const { data } = useSite();

  return (
    <Layout>
      <section className="bg-zinc-950 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">Who We Are</h2>
          <h1 className="text-5xl font-black font-heading mb-6">About {data.businessName}</h1>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Dedicated to providing superior printing and advertising services that help brands communicate effectively and vibrantly.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
                <img 
                  src="https://images.unsplash.com/photo-1542744094-24638eff58bb?q=80&w=1000&auto=format&fit=crop" 
                  alt="Our Office" 
                  className="rounded-3xl shadow-2xl"
                />
             </div>
             <div>
                <h3 className="text-3xl font-black font-heading text-zinc-900 mb-6">Our Journey & Strengths</h3>
                <p className="text-zinc-600 text-lg leading-relaxed mb-8">
                  Founded with a vision to revolutionize the advertising landscape in Agra, Monika Advertising has grown into a leading agency known for its commitment to quality and innovation. 
                </p>
                <p className="text-zinc-600 text-lg leading-relaxed mb-10">
                  We specialize in indoor and outdoor advertisement solutions, catering to a diverse range of clients from small businesses to large corporations. Our technical expertise in UV printing, Flex, and LED signage sets us apart.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   <div className="flex gap-3 items-center">
                      <CheckCircle2 className="text-red-600" />
                      <span className="font-bold text-zinc-900">Premium Printing Tech</span>
                   </div>
                   <div className="flex gap-3 items-center">
                      <CheckCircle2 className="text-red-600" />
                      <span className="font-bold text-zinc-900">Custom Signage Solutions</span>
                   </div>
                   <div className="flex gap-3 items-center">
                      <CheckCircle2 className="text-red-600" />
                      <span className="font-bold text-zinc-900">Client-First Approach</span>
                   </div>
                   <div className="flex gap-3 items-center">
                      <CheckCircle2 className="text-red-600" />
                      <span className="font-bold text-zinc-900">Competitive Pricing</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-12 rounded-3xl shadow-sm border border-zinc-100 text-center">
              <div className="bg-red-50 text-red-600 p-6 rounded-2xl w-fit mx-auto mb-8">
                 <Target size={48} />
              </div>
              <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter">Our Mission</h4>
              <p className="text-zinc-500 leading-relaxed">
                To empower businesses with impactful visual communications that drive growth and brand loyalty through precision printing.
              </p>
           </div>
           <div className="bg-white p-12 rounded-3xl shadow-sm border border-zinc-100 text-center">
              <div className="bg-red-50 text-red-600 p-6 rounded-2xl w-fit mx-auto mb-8">
                 <Eye size={48} />
              </div>
              <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter">Our Vision</h4>
              <p className="text-zinc-500 leading-relaxed">
                To be the most trusted and innovative advertising partner in India, setting global standards for quality and service.
              </p>
           </div>
           <div className="bg-white p-12 rounded-3xl shadow-sm border border-zinc-100 text-center">
              <div className="bg-red-50 text-red-600 p-6 rounded-2xl w-fit mx-auto mb-8">
                 <Heart size={48} />
              </div>
              <h4 className="text-2xl font-black mb-4 uppercase tracking-tighter">Our Values</h4>
              <p className="text-zinc-500 leading-relaxed">
                Integrity, Excellence, and Customer Success are at the heart of everything we do, every single day.
              </p>
           </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
