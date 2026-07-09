"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Clock,
  Shield,
  Lightbulb,
  Users,
  Award,
  Wrench,
  CheckCircle,
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Quality Construction",
    description: "We deliver exceptional craftsmanship using premium materials and proven construction methods that stand the test of time.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Our efficient project management ensures your construction project is completed on schedule without compromising quality.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "We maintain the highest safety standards on every job site, protecting our workers and your property throughout the project.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "We leverage cutting-edge technology and modern construction techniques to bring your vision to life efficiently.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our skilled professionals bring decades of combined experience to ensure excellence in every aspect of your project.",
  },
  {
    icon: Award,
    title: "Proven Excellence",
    description: "With numerous successful projects and satisfied clients, we've built a reputation for delivering outstanding results.",
  },
  {
    icon: Wrench,
    title: "Full-Service Solutions",
    description: "From design to completion, we offer comprehensive construction services tailored to your specific needs and budget.",
  },
  {
    icon: CheckCircle,
    title: "Quality Assurance",
    description: "Our rigorous quality control processes ensure every detail meets our high standards and your expectations.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" },
  }),
};

const FeatureCard = ({ feature, index }) => {
  const Icon = feature.icon;
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-white dark:bg-slate-800/80 rounded-2xl p-6 sm:p-7 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-slate-700/50 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-400/5 to-transparent rounded-bl-full" />
      <div className="relative z-10">
        <div className="w-14 h-14 bg-gradient-to-br from-amber-400/20 to-orange-500/20 dark:from-amber-400/10 dark:to-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-amber-600 dark:text-amber-400 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-300" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-300">
          {feature.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
};

const FeaturedSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-3 mb-4">
            Why Choose Mburubu Construction
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver construction projects that exceed expectations
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-14"
        >
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-300 active:scale-95"
          >
            Start Your Project Today
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;