"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Phone, Mail, X, CheckCircle, ArrowUp } from "lucide-react";
import { useEffect } from "react";

const services = [
  {
id: "building-construction",
    title: "Building Construction",
    shortDesc: "Complete residential and commercial building construction services from foundation to finishing.",
    description: "Complete residential and commercial building construction services from foundation to finishing, delivering quality structures that stand the test of time. We specialize in creating beautiful, functional spaces that reflect Nigerian culture while incorporating modern amenities and sustainable building practices.",
    image: "/building construction.jpg",
    features: ["Custom Home Design", "Luxury Apartments", "Commercial Complexes", "Housing Estates"],
  },
  {
    id: "renovations",
    title: "Renovations",
    shortDesc: "Transform your existing spaces with our expert renovation services and modern designs.",
    image: "/renovation.jpg",
    features: ["Building Upgrades", "Interior Remodeling", "Structural Repairs", "Modernization"],
  },
  {
    id: "project-management",
    title: "Project Management",
    shortDesc: "Comprehensive project management ensuring timely delivery and budget control.",
    image: "/project management.jpg",
    description: "Comprehensive project management ensuring timely delivery, budget control, and seamless coordination of all construction phases from planning to completion. Our proven systems ensure every project runs smoothly.",
    features: ["Project Planning", "Cost Estimation", "Quality Assurance", "Timeline Management"],
  },
  {
    id: "architectural-design",
    title: "Architectural Design",
    shortDesc: "Innovative architectural design services that blend functionality with aesthetic appeal.",
    image: "/completed building.jpg",
    description: "Innovative architectural design services that blend functionality with aesthetic appeal, creating spaces that inspire and serve your unique vision. Our award-winning design team brings creativity to every project.",
    features: ["Concept Design", "3D Visualization", "Structural Planning", "Interior Layouts"],
  },
  {
    id: "road-construction",
    title: "Road Construction",
    shortDesc: "Professional road construction and infrastructure development services.",
    image: "/road construction.jpg",
    description: "Professional road construction and infrastructure development services including highways, rural roads, parking lots, and pavement solutions with modern equipment and techniques. We build the backbone of Nigeria's infrastructure.",
    features: ["Highway Construction", "Rural Roads", "Parking Lots", "Pavement Solutions"],
  },
  {
    id: "tractor-hiring",
    title: "Tractor & Machinery Hiring",
    shortDesc: "Comprehensive heavy machinery rental services with skilled operators available.",
    image: "/site work.jpg",
    description: "Comprehensive heavy machinery rental services including excavators, bulldozers, tractors, and specialized construction equipment with skilled operators available for your projects.",
    features: ["Excavators", "Bulldozers", "Tractors", "Skilled Operators"],
  },
];

const ServiceModal = ({ service, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-800 shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"><X className="w-5 h-5" /></button>
        <div className="relative h-56 sm:h-64">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
          <div className="absolute bottom-6 left-6"><h2 className="text-2xl sm:text-3xl font-bold text-white">{service.title}</h2></div>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">{service.description}</p>
          <h3 className="text-lg font-bold mb-4">Our Services Include:</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {service.features.map((f, i) => (
              <div key={i} className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0" /><span className="text-slate-700 dark:text-slate-300 text-sm">{f}</span></div>
            ))}
          </div>
          <a href="/contact" className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-3.5 px-6 rounded-full transition-all duration-300 shadow-lg">Get a Quote for This Service</a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MburubuServicesPage = () => {
  const [activeModal, setActiveModal] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 pt-20">
      {/* Breadcrumb */}
      <nav className="bg-white dark:bg-slate-800/50 py-3 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
            <a href="/" className="hover:text-amber-600 transition-colors">Home</a><ChevronRight size={14} /><span className="text-amber-600 font-medium">Services</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10"><div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl" /><div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" /></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">Building Nigeria's Future</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">Premier construction services across Nigeria with over 15 years of excellence, innovation, and commitment to quality craftsmanship.</motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
            <a href="/contact" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full hover:shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-300">Contact Us Today</a>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm tracking-widest uppercase">Our Expertise</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">Our Construction Services</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">From residential homes to large-scale infrastructure, we deliver exceptional construction solutions tailored to Nigeria's unique needs.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setActiveModal(service)}
              className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 dark:border-slate-700/50"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">{service.shortDesc}</p>
                <ul className="space-y-1 mb-4">
                  {service.features.slice(0, 2).map((f, i) => (
                    <li key={i} className="flex items-center text-xs text-slate-500"><CheckCircle className="w-3 h-3 text-green-500 mr-2" />{f}</li>
                  ))}
                </ul>
                <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-1 group/btn">
                  Learn More <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }} className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Build Your Dream Project?</motion.h2>
            <motion.p variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.2 } } }} className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Partner with Nigeria's trusted construction experts. Let's bring your vision to life with our proven expertise and dedicated craftsmanship.</motion.p>
            <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: 0.4 } } }} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+2348035696337" className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"><Phone className="w-5 h-5 mr-2" />Call Us Today</a>
              <a href="/contact" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-bold rounded-full transition-all duration-300 transform hover:scale-105"><Mail className="w-5 h-5 mr-2" />Get Free Quote</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>{activeModal && <ServiceModal service={activeModal} onClose={() => setActiveModal(null)} />}</AnimatePresence>

      {showScrollTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-amber-500 to-orange-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default MburubuServicesPage;