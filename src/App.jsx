import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Phone, Mail, MapPin, CheckCircle2, ChevronRight, Star, 
  Droplets, Shield, Clock, ThumbsUp, Wrench, Menu, X, ArrowRight,
  ChevronDown, Quote, Building2, Home, ArrowRightCircle
} from 'lucide-react';

// Images setup (assuming they are placed in public/images/)
const IMAGES = {
  hero: '/images/hero_cleaning_1782154855617.png',
  before: '/images/before_driveway_1782154867749.png',
  after: '/images/after_driveway_1782154877607.png',
  service1: '/images/service_driveway_1782154904561.png',
  service2: '/images/service_roof_1782154917572.png',
  service3: '/images/service_commercial_1782154927804.png',
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const BeforeAfterSlider = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-2xl cursor-ew-resize select-none shadow-2xl"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchEnd={() => setIsDragging(false)}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      <img src={beforeImage} alt="Before" className="absolute inset-0 w-full h-full object-cover" draggable="false" />
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover max-w-none" draggable="false" />
      </div>
      
      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-primary">
          <div className="flex gap-1">
            <div className="w-0.5 h-4 bg-gray-400 rounded-full"></div>
            <div className="w-0.5 h-4 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>
      
      <div className="absolute top-6 left-6 bg-dark/80 backdrop-blur text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wider">BEFORE</div>
      <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur text-white px-4 py-1 rounded-full text-sm font-semibold tracking-wider">AFTER</div>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Results', href: '#results' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  const services = [
    { title: 'Driveway Cleaning', desc: 'Restore your driveway to its former glory. We remove oil stains, moss, algae, and years of built-up grime.', icon: <Home className="w-6 h-6" />, image: IMAGES.service1 },
    { title: 'Roof Cleaning', desc: 'Safe, soft-wash roof cleaning that removes moss and lichen without damaging your tiles. Prolong your roof\'s life.', icon: <Home className="w-6 h-6" />, image: IMAGES.service2 },
    { title: 'Commercial Exterior Cleaning', desc: 'Keep your business looking professional. We clean building facades, car parks, and commercial walkways.', icon: <Building2 className="w-6 h-6" />, image: IMAGES.service3 },
    { title: 'Patio & Decking', desc: 'Get ready for summer. We safely pressure wash patios and decking to remove slip hazards and restore colour.', icon: <Droplets className="w-6 h-6" />, image: IMAGES.after },
  ];

  const faqs = [
    { q: 'Do you offer free quotes?', a: 'Yes, we provide free, no-obligation quotes for all residential and commercial projects across the UK.' },
    { q: 'What surfaces can you clean?', a: 'We clean driveways, patios, roofs, render, brickwork, decking, and commercial building facades.' },
    { q: 'Are you fully insured?', a: 'Absolutely. We carry comprehensive public liability insurance for both residential and commercial work.' },
    { q: 'How long does the process take?', a: 'Most residential driveways and patios take half a day. Commercial projects vary depending on scale. We will provide a time estimate with your quote.' },
  ];

  return (
    <div className="font-sans text-slate-800 bg-slate-50 overflow-x-hidden">
      {/* Header */}
      <header className="fixed w-full z-50 bg-dark/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <Droplets className="w-8 h-8 text-primary" />
              <span className="text-2xl font-display font-bold tracking-tight">The Jet Wash Team</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="bg-primary hover:bg-primary-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-primary/30">
                Get Free Quote
              </a>
            </nav>

            <button className="md:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-xl text-white font-medium hover:text-primary">
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-primary text-white px-6 py-4 rounded-xl font-bold text-lg mt-4 shadow-xl">
                Get Free Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-dark">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img src={IMAGES.hero} alt="Professional exterior cleaning" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-transparent"></div>
        </motion.div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white mb-6">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold tracking-wide uppercase">Nationwide UK Commercial & Residential</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6 text-balance">
              Restore Your Exterior. <br/>
              <span className="text-primary">Restore Your Pride.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed text-balance">
              Professional exterior cleaning that delivers dramatic results. From residential driveways to commercial building facades, we bring your property back to life.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-primary hover:bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1 shadow-xl shadow-primary/30">
                Get Free Quote <ArrowRight className="w-5 h-5" />
              </a>
              <a href="tel:08001234567" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white py-10 border-b border-slate-200 relative z-20 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <MapPin />, text: "Nationwide UK Coverage" },
              { icon: <Shield />, text: "Fully Insured & Safe" },
              { icon: <Wrench />, text: "Professional Equipment" },
              { icon: <Star />, text: "5-Star Rated Service" },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-3 group"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <span className="font-semibold text-slate-700">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section (Before/After) */}
      <section id="results" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Dramatic Transformations</h2>
            <p className="text-lg text-slate-600">See the difference professional exterior cleaning makes. Slide to reveal the stunning results we achieve for our clients every day.</p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <BeforeAfterSlider beforeImage={IMAGES.before} afterImage={IMAGES.after} />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-dark text-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Premium Exterior Cleaning Services</h2>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-semibold">
              View all services <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-slate-800 border border-slate-700 hover:border-primary/50 transition-all"
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-dark/40 group-hover:bg-transparent transition-colors z-10"></div>
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 relative z-20 -mt-10 bg-slate-800/90 backdrop-blur-md mx-4 mb-4 rounded-2xl border border-slate-700 group-hover:border-primary/30 transition-colors">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mb-6 -mt-10 shadow-lg shadow-primary/30">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-6">{service.desc}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 text-white font-semibold group/btn">
                    Get Quote <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform text-primary" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Our 4-Step Process</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10"></div>
            {[
              { step: '01', title: 'Request Quote', desc: 'Fill out our form or call us for a free, no-obligation quote.' },
              { step: '02', title: 'Schedule Service', desc: 'We book a convenient time that works around your schedule.' },
              { step: '03', title: 'Professional Clean', desc: 'Our team arrives fully equipped to deliver outstanding results.' },
              { step: '04', title: 'Enjoy Results', desc: 'Step back and admire your beautifully restored exterior.' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center relative"
              >
                <div className="w-24 h-24 mx-auto bg-white border-8 border-slate-50 rounded-full flex items-center justify-center text-2xl font-display font-bold text-primary shadow-xl shadow-slate-200/50 mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Trusted by Property Owners</h2>
            <p className="text-lg text-slate-600">Don't just take our word for it. Here's what our customers have to say about our exterior cleaning services.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "James Harrison", role: "Homeowner", text: "Absolutely incredible service. My driveway looks brand new again. The team was professional, on time, and left no mess behind." },
              { name: "Sarah Mitchell", role: "Property Manager", text: "We use The Jet Wash Team for all our commercial properties. Their attention to detail and reliability are unmatched in the industry." },
              { name: "David Clarke", role: "Homeowner", text: "They completely transformed my moss-covered roof. It looks amazing and has added years to its lifespan. Highly recommended." },
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="flex text-accent mb-6 gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <Quote className="w-10 h-10 text-slate-200 mb-4" />
                <p className="text-slate-700 text-lg mb-8 italic">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary text-lg">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{review.name}</h4>
                    <span className="text-sm text-slate-500">{review.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ & Contact Split */}
      <section id="faq" className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* FAQ */}
            <div>
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Got Questions?</span>
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-10">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                    <button 
                      className="w-full text-left px-6 py-5 font-semibold text-slate-900 flex justify-between items-center"
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    >
                      {faq.q}
                      <ChevronDown className={`w-5 h-5 text-primary transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeFaq === i && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-6 pb-5 text-slate-600"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div id="contact" className="bg-dark rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-display font-bold mb-2">Request a Free Quote</h3>
                <p className="text-slate-400 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
                
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                      <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Phone</label>
                      <input type="tel" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="07123 456789" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Service Required</label>
                    <select className="w-full bg-slate-800/50 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none">
                      <option>Driveway Cleaning</option>
                      <option>Roof Cleaning</option>
                      <option>Commercial Cleaning</option>
                      <option>Patio / Decking</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Postcode</label>
                    <input type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" placeholder="AB12 3CD" />
                  </div>
                  <button type="submit" className="w-full bg-primary hover:bg-primary-600 text-white font-bold py-4 rounded-xl mt-4 transition-colors flex items-center justify-center gap-2">
                    Get My Free Quote <ArrowRightCircle className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Ready to Transform Your Property?</h2>
          <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">Get in touch today for a free, no-obligation quote and see the difference professional exterior cleaning can make.</p>
          <a href="#contact" className="inline-flex items-center gap-2 bg-dark hover:bg-slate-800 text-white px-10 py-5 rounded-full font-bold text-xl transition-transform transform hover:-translate-y-1 shadow-2xl">
            Get Free Quote <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-slate-400 py-16 border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 text-white mb-6">
                <Droplets className="w-8 h-8 text-primary" />
                <span className="text-2xl font-display font-bold">The Jet Wash Team</span>
              </div>
              <p className="mb-6 leading-relaxed">Professional exterior cleaning services nationwide across the UK. Bringing properties back to life with premium results.</p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">f</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">in</a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">ig</a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-primary transition-colors">Driveway Cleaning</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roof Cleaning</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Patio & Decking</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Commercial Exterior</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Render Cleaning</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-3">
                <li><a href="#why-us" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#results" className="hover:text-primary transition-colors">Our Work</a></li>
                <li><a href="#testimonials" className="hover:text-primary transition-colors">Testimonials</a></li>
                <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>Nationwide Coverage<br/>United Kingdom</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:08001234567" className="hover:text-white transition-colors">0800 123 4567</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <a href="mailto:info@thejetwashteam.co.uk" className="hover:text-white transition-colors">info@thejetwashteam.co.uk</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center md:flex md:justify-between md:text-left">
            <p>&copy; {new Date().getFullYear()} The Jet Wash Team. All rights reserved.</p>
            <div className="flex gap-6 justify-center mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
