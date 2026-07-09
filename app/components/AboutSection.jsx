"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const AboutUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 bg-white dark:bg-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-amber-400/20 to-orange-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/site construction.png"
                  alt="Mburubu Construction team at work"
                  width={600}
                  height={450}
                  className="w-full h-[400px] sm:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-full bg-amber-400/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium">Over 500 projects delivered across Nigeria</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="text-amber-600 dark:text-amber-400 font-semibold text-sm tracking-widest uppercase">
              About Mburubu Construction
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
              Building Excellence Since 2010
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />

            <div className="space-y-5">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Welcome to{" "}
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  Mburubu Construction
                </span>
                , your trusted partner in building excellence. Located at 1B Azubuike Street, Liberty Estate, Enugu, we bring years of expertise and dedication to every project we undertake.
              </p>

              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                At Mburubu Construction, we are unwavering in our commitment to four core principles that define everything we do: uncompromising{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">quality</span> in craftsmanship, rigorous{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">safety</span> standards, cutting-edge{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">innovation</span> in construction techniques, and reliable{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-200">timely delivery</span>.
              </p>

              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                From residential homes to commercial developments, we transform your vision into reality with precision, professionalism, and passion for excellence.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="/about"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Learn More
                <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/contact"
                className="inline-flex items-center px-6 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 font-semibold rounded-full transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;