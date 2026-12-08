import React from "react";
import Link from "next/link";
import { FaYoutube } from "react-icons/fa";

const MburubuFooter = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-4">
              Mburubu Construction
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Building the future with innovative construction solutions. Your trusted partner for residential, commercial, and industrial projects across Nigeria.
            </p>
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-white mb-2 uppercase tracking-wider">Our Location</h4>
              <address className="text-slate-400 text-sm not-italic leading-relaxed">
                1B Azubuike Street
                <br />
                Liberty Estate
                <br />
                Enugu, Nigeria
              </address>
            </div>
            <div className="flex space-x-3">
              <a
                href="https://www.youtube.com/@mburubuconstruction"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-800 hover:bg-red-600 rounded-xl transition-all duration-300 transform hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Services</Link></li>
              <li><Link href="/projects" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Projects</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Building Construction</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Renovations</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Project Management</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Architectural Design</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Road Construction</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-amber-400 transition-colors text-sm">Tractor & Machinery Hiring</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>
                <a href="tel:+2348035696337" className="hover:text-amber-400 transition-colors">
                  +234 803 569 6337
                </a>
              </li>
              <li>
                <a href="mailto:info@mburubuconstruction.com" className="hover:text-amber-400 transition-colors">
                  info@mburubuconstruction.com
                </a>
              </li>
              <li className="text-slate-500">Mon - Fri: 8:00 AM - 6:00 PM</li>
              <li className="text-slate-500">Sat: 9:00 AM - 4:00 PM</li>
            </ul>
            <a
              href="/contact"
              className="inline-block mt-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-semibold py-2.5 px-5 rounded-full hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300"
            >
              Get a Quote
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs">
              &copy; {new Date().getFullYear()} Mburubu Construction. All rights reserved.
              
            </p>
            <p className="text-slate-500 text-xs mt-1">
            Website by{" "}
              <a href="https://joetech360.ng" className="hover:text-amber-400 transition-colors">
                Joetech
              </a>
            </p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-slate-500 hover:text-amber-400 text-xs transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-slate-500 hover:text-amber-400 text-xs transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MburubuFooter;
