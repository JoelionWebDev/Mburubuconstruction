"use client";
import { motion } from "framer-motion";
import { Award, Clock, Users, CheckCircle, Star, Phone, Mail, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" } }),
};

const AboutUsPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 pt-20">
      {/* Breadcrumb */}
      <nav className="bg-gray-50 dark:bg-slate-800/50 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
            <a href="/" className="hover:text-amber-600 transition-colors">Home</a>
            <ChevronRight size={14} />
            <span className="text-amber-600 font-medium">About Us</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Building Nigeria's Future
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Excellence in Construction, Innovation in Design, Trust in Every Project
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/projects" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full hover:shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-300">
              Our Projects
            </a>
            <a href="/contact" className="px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-full transform hover:scale-105 transition-all duration-300">
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-bold mb-4">Our Story</motion.h2>
            <motion.div variants={fadeUp} className="w-20 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
              <motion.p variants={fadeUp} className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Founded with a vision to transform Nigeria's construction landscape, Mburubu Construction has grown into one of the most trusted names in Nigerian construction, delivering over 500 successful projects across residential, commercial, and industrial sectors.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Our commitment to excellence, innovative building techniques, and sustainable construction practices has earned us recognition as a leader in the industry. We believe that every structure we build contributes to Nigeria's growth and prosperity.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Today, Mburubu Construction stands as a symbol of reliability and innovation, continuously pushing boundaries while maintaining the highest standards of safety, quality, and customer satisfaction.
              </motion.p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
              <motion.div variants={fadeUp} className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-2xl border-l-4 border-amber-500">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">To be Nigeria's premier construction company, setting the standard for quality, innovation, and sustainable building practices across Africa.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-orange-50 dark:bg-orange-900/10 p-8 rounded-2xl border-l-4 border-orange-500">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">To deliver exceptional construction solutions that exceed client expectations while contributing to Nigeria's infrastructure development through innovation, quality, and integrity.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.span variants={fadeUp} className="text-amber-600 dark:text-amber-400 font-semibold text-sm tracking-widest uppercase">Why Choose Us</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-bold mt-3 mb-4">Why Choose Mburubu Construction</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">We combine expertise, innovation, and dedication to deliver construction solutions that stand the test of time.</motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Quality Workmanship", desc: "We maintain the highest standards of craftsmanship in every project, using premium materials and proven construction techniques.", color: "amber" },
              { icon: Clock, title: "Timely Delivery", desc: "Our proven project management system ensures all projects are completed on schedule without compromising quality.", color: "blue" },
              { icon: Users, title: "Expert Team", desc: "Our skilled professionals bring years of experience and continuous training to deliver exceptional results.", color: "green" },
              { icon: CheckCircle, title: "Safety First", desc: "We prioritize safety in all operations, maintaining zero-accident worksites through rigorous safety protocols.", color: "red" },
              { icon: Star, title: "Customer Satisfaction", desc: "Our client-centric approach ensures 100% satisfaction with transparent communication throughout the project lifecycle.", color: "purple" },
              { icon: CheckCircle, title: "Innovation & Technology", desc: "We leverage cutting-edge technology and modern construction methods to deliver efficient, sustainable solutions.", color: "indigo" },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-800 p-7 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-slate-700/50"
              >
                <feature.icon className="w-10 h-10 text-amber-600 dark:text-amber-400 mb-5" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Build Your Dream Project?</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">Let's discuss how Mburubu Construction can bring your vision to life with our expertise and dedication to excellence.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+2348035696337" className="inline-flex items-center px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl">
                <Phone className="w-5 h-5 mr-2" />
                Call Us Now
              </a>
              <a href="/contact" className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-bold rounded-full transition-all duration-300 transform hover:scale-105">
                <Mail className="w-5 h-5 mr-2" />
                Get Quote
              </a>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-8 text-slate-400">Available 24/7 for consultations</motion.p>
            <motion.p variants={fadeUp} className="text-amber-400 text-sm mt-2">+234 803 569 6337 | info@mburubuconstruction.com</motion.p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;