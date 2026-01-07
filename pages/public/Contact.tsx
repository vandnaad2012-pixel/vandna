
import React from 'react';
import { 
  Phone, Mail, MapPin, Send, Facebook, Instagram, Linkedin, MessageCircle 
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import Layout from '../../components/Layout';

const Contact: React.FC = () => {
  const { data } = useSite();

  return (
    <Layout>
      <section className="bg-zinc-900 text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-red-600 font-bold uppercase tracking-widest mb-4">Get In Touch</h2>
          <h1 className="text-5xl font-black font-heading mb-6">Contact Us</h1>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Whether you have a question about services, pricing, or anything else, our team is ready to answer all your questions.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <span className="w-2 h-8 bg-red-600 rounded-full"></span>
                  Contact Information
                </h3>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="bg-red-50 p-4 rounded-2xl text-red-600 shadow-sm">
                      <MapPin size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 uppercase text-xs tracking-widest mb-2">Our Office</h4>
                      <p className="text-zinc-600 leading-relaxed">{data.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="bg-red-50 p-4 rounded-2xl text-red-600 shadow-sm">
                      <Phone size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 uppercase text-xs tracking-widest mb-2">Call Us</h4>
                      <p className="text-zinc-600">{data.contact.phone1}</p>
                      <p className="text-zinc-600">{data.contact.phone2}</p>
                    </div>
                  </div>

                  <div className="flex gap-6 items-start">
                    <div className="bg-red-50 p-4 rounded-2xl text-red-600 shadow-sm">
                      <Mail size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 uppercase text-xs tracking-widest mb-2">Email Address</h4>
                      <p className="text-zinc-600">{data.contact.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-zinc-900 mb-6">Follow Us</h4>
                <div className="flex gap-4">
                  <a href={data.contact.facebook} className="bg-zinc-100 p-3 rounded-full hover:bg-red-600 hover:text-white transition"><Facebook /></a>
                  <a href={data.contact.instagram} className="bg-zinc-100 p-3 rounded-full hover:bg-red-600 hover:text-white transition"><Instagram /></a>
                  <a href={data.contact.linkedin} className="bg-zinc-100 p-3 rounded-full hover:bg-red-600 hover:text-white transition"><Linkedin /></a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-zinc-50 p-8 md:p-12 rounded-3xl shadow-sm border border-zinc-100">
                <h3 className="text-2xl font-bold mb-8">Send Us a Message</h3>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Full Name</label>
                    <input type="text" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-600/5 focus:border-red-600 transition" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Email Address</label>
                    <input type="email" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-600/5 focus:border-red-600 transition" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Subject</label>
                    <input type="text" className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-600/5 focus:border-red-600 transition" placeholder="Inquiry about Printing Services" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-zinc-500 uppercase">Message</label>
                    <textarea rows={6} className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-red-600/5 focus:border-red-600 transition" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button type="submit" className="w-full md:w-auto bg-red-600 text-white px-12 py-5 rounded-xl font-bold uppercase tracking-wider hover:bg-red-700 transition flex items-center justify-center gap-3 shadow-lg shadow-red-600/20">
                      Send Message <Send size={20} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-zinc-200 relative">
        {/* Replace with actual iframe in production */}
        <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-white text-center p-8">
           <div className="max-w-md">
              <MapPin size={64} className="mx-auto text-red-600 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Visit Our Office</h3>
              <p className="text-zinc-400 mb-8">{data.contact.address}</p>
              <a 
                href={`https://maps.google.com/?q=${encodeURIComponent(data.contact.address)}`} 
                target="_blank" 
                className="inline-block bg-white text-zinc-900 px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-red-600 hover:text-white transition"
              >
                Get Directions
              </a>
           </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
