"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { FaBuilding, FaTools, FaProjectDiagram, FaDraftingCompass, FaRoad, FaTractor } from "react-icons/fa";
import { X, CheckCircle } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Building Construction",
    description: "Complete residential and commercial building construction services from foundation to finishing, delivering quality structures that stand the test of time.",
    image: "/building construction.jpg",
    icon: FaBuilding,
    features: ["Residential Buildings", "Commercial Complexes", "Industrial Structures", "Foundation to Finishing"],
  },
  {
    id: 2,
    title: "Renovations",
    description: "Transform your existing spaces with our expert renovation services. We breathe new life into homes and offices with modern designs and quality craftsmanship.",
    image: "/renovation.jpg",
    icon: FaTools,
    features: ["Home Renovations", "Office Makeovers", "Structural Repairs", "Modern Upgrades"],
  },
  {
    id: 3,
    title: "Project Management",
    description: "Comprehensive project management ensuring timely delivery, budget control, and seamless coordination of all construction phases from planning to completion.",
    image: "/project management.jpg",
    icon: FaProjectDiagram,
    features: ["Budget Control", "Timeline Management", "Quality Oversight", "Vendor Coordination"],
  },
  {
    id: 4,
    title: "Architectural Design",
    description: "Innovative architectural design services that blend functionality with aesthetic appeal, creating spaces that inspire and serve your unique vision.",
    image: "/completed building.jpg",
    icon: FaDraftingCompass,
    features: ["Concept Design", "3D Visualization", "Structural Planning", "Interior Layouts"],
  },
  {
    id: 5,
    title: "Road Construction",
    description: "Professional road construction and infrastructure development services including highways, rural roads, parking lots, and pavement solutions with modern equipment.",
    image: "/road construction.jpg",
    icon: FaRoad,
    features: ["Highways", "Rural Roads", "Parking Lots", "Pavement Solutions"],
  },
  {
    id: 6,
    title: "Tractor & Machinery Hiring",
    description: "Comprehensive heavy machinery rental services including excavators, bulldozers, tractors, and specialized construction equipment with skilled operators available.",
    image: "/site work.jpg",
    icon: FaTractor,
    features: ["Excavators", "Bulldozers", "Tractors", "Skilled Operators"],
  },
];

const ServiceCard = ({ service, index, onClick }) => {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => onClick(service)}
      className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 dark:border-slate-700/50"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={service.image}
          alt={`${service.title} by Mburubu Construction`}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
        <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
          {service.description}
        </p>
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
          <span className="inline-flex items-center text-amber-600 dark:text-amber-400 font-semibold text-sm group-hover:gap-2 transition-all duration-300">
            Learn More
            <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const ServiceModal = ({ service, onClose }) => {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl bg-white dark:bg-slate-800 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-56 sm:h-72">
          <Image
            src={service.image}
            alt={service.title}
            width={800}
            height={400}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <Icon className="w-10 h-10 text-amber-400 mb-2" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{service.title}</h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            {service.description}
          </p>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">What We Offer</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>
          <a
            href="/contact"
            className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-3.5 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get a Quote for This Service
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const OurServices = () => {
  const [activeService, setActiveService] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm tracking-widest uppercase">Our Expertise</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-3 mb-4">Our Services</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Delivering excellence across all aspects of construction with innovative solutions, quality craftsmanship, and unwavering commitment to your vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} onClick={setActiveService} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-14"
        >
          <p className="text-slate-600 dark:text-slate-400 mb-6 text-lg">
            Ready to bring your construction project to life?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-300"
          >
            Get Started Today
          </a>
        </motion.div>
      </div>

      {activeService && (
        <ServiceModal service={activeService} onClose={() => setActiveService(null)} />
      )}
    </section>
  );
};

export default OurServices;