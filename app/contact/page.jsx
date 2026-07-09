"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, ChevronRight } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Enter a valid email";
    if (!formData.phone.trim()) errors.phone = "Phone is required";
    else if (!/^[\+]?[0-9\s\-\(\)]+$/.test(formData.phone)) errors.phone = "Enter a valid phone number";
    if (!formData.subject.trim()) errors.subject = "Subject is required";
    if (!formData.message.trim()) errors.message = "Message is required";
    else if (formData.message.trim().length < 10) errors.message = "Message must be at least 10 characters";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitStatus("success");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const contactInfo = {
    address: "1B Azubuike Street, Liberty Estate, Enugu, Nigeria",
    phone: "+234 803 569 6337",
    email: "info@mburubuconstruction.com",
    hours: "Monday - Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 4:00 PM\nSunday: Closed",
  };

  const FloatingInput = ({ type = "text", name, label, value, onChange, error, required }) => {
    const [focused, setFocused] = useState(false);
    const hasValue = value && value.length > 0;
    return (
      <div className="relative mb-5">
        <input type={type} name={name} value={value} onChange={onChange} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} required={required}
          className={`w-full px-4 pt-6 pb-2 text-slate-900 bg-white border-2 rounded-xl transition-all duration-300 focus:outline-none outline-none ${error ? "border-red-400" : "border-gray-200 focus:border-amber-500"}`} placeholder=""
        />
        <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${hasValue || focused ? "top-2 text-xs text-amber-600 font-medium" : "top-4 text-slate-400"} ${error ? "text-red-500" : ""}`}>
          {label} {required && <span className="text-red-400">*</span>}
        </label>
        {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
      </div>
    );
  };

  const FloatingTextarea = ({ name, label, value, onChange, error, required }) => {
    const [focused, setFocused] = useState(false);
    const hasValue = value && value.length > 0;
    return (
      <div className="relative mb-5">
        <textarea name={name} value={value} onChange={onChange} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} required={required} rows={4}
          className={`w-full px-4 pt-6 pb-2 text-slate-900 bg-white border-2 rounded-xl transition-all duration-300 focus:outline-none outline-none resize-vertical ${error ? "border-red-400" : "border-gray-200 focus:border-amber-500"}`} placeholder=""
        />
        <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${hasValue || focused ? "top-2 text-xs text-amber-600 font-medium" : "top-4 text-slate-400"} ${error ? "text-red-500" : ""}`}>
          {label} {required && <span className="text-red-400">*</span>}
        </label>
        {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 pt-20">
      {/* Breadcrumb */}
      <nav className="bg-white dark:bg-slate-800/50 py-3 px-4 sm:px-6 lg:px-8 border-b border-gray-100 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
            <a href="/" className="hover:text-amber-600 transition-colors">Home</a><ChevronRight size={14} /><span className="text-amber-600 font-medium">Contact</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10"><div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl" /><div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" /></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Contact <span className="text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">Mburubu Construction</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">Let's bring your construction dreams to life. We're here to help you build something amazing.</motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact-form" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300">Get Started Today</a>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 lg:p-10 border border-gray-100 dark:border-slate-700/50">
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-6 mb-8">
                {[
                  { icon: MapPin, bg: "bg-amber-100 dark:bg-amber-900/30", color: "text-amber-600 dark:text-amber-400", title: "Office Address", value: "1B Azubuike Street, Liberty Estate, Enugu, Nigeria" },
                  { icon: Phone, bg: "bg-green-100 dark:bg-green-900/30", color: "text-green-600 dark:text-green-400", title: "Phone Number", value: "+234 803 569 6337", href: "tel:+2348035696337" },
                  { icon: Mail, bg: "bg-purple-100 dark:bg-purple-900/30", color: "text-purple-600 dark:text-purple-400", title: "Email Address", value: "info@mburubuconstruction.com", href: "mailto:info@mburubuconstruction.com" },
                  { icon: Clock, bg: "bg-orange-100 dark:bg-orange-900/30", color: "text-orange-600 dark:text-orange-400", title: "Office Hours", value: "Mon - Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 4:00 PM" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className={`${item.bg} p-3 rounded-xl group-hover:scale-110 transition-transform`}><item.icon className={`w-5 h-5 ${item.color}`} /></div>
                    <div>
                      <h3 className="font-semibold text-sm mb-0.5">{item.title}</h3>
                      {item.href ? <a href={item.href} className="text-amber-600 dark:text-amber-400 font-medium text-sm hover:underline">{item.value}</a> : <p className="text-slate-500 dark:text-slate-400 text-sm whitespace-pre-line">{item.value}</p>}
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://www.google.com/maps/search/1B+Azubuike+Street+Liberty+Estate+Enugu+Nigeria" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm text-amber-600 dark:text-amber-400 font-medium hover:gap-2 transition-all">
                <MapPin className="w-4 h-4 mr-1" />View on Google Maps
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div id="contact-form" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 lg:p-10 border border-gray-100 dark:border-slate-700/50">
              <h2 className="text-3xl font-bold mb-2">Let's Build Together</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm">Send us a message and we'll get back to you within 24 hours.</p>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" /><div><p className="text-green-800 dark:text-green-300 font-medium text-sm">Message sent successfully!</p><p className="text-green-700 dark:text-green-400 text-xs">We'll get back to you within 24 hours.</p></div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FloatingInput name="name" label="Full Name" value={formData.name} onChange={handleInputChange} error={formErrors.name} required />
                  <FloatingInput type="email" name="email" label="Email Address" value={formData.email} onChange={handleInputChange} error={formErrors.email} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FloatingInput type="tel" name="phone" label="Phone Number" value={formData.phone} onChange={handleInputChange} error={formErrors.phone} required />
                  <FloatingInput name="subject" label="Subject" value={formData.subject} onChange={handleInputChange} error={formErrors.subject} required />
                </div>
                <FloatingTextarea name="message" label="Your Message" value={formData.message} onChange={handleInputChange} error={formErrors.message} required />
                <button type="submit" disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-3.5 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-16">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-slate-700/50">
            <div className="p-8 pb-4">
              <h2 className="text-3xl font-bold mb-2">Visit Our Office</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Located at 1B Azubuike Street, Liberty Estate, Enugu, Nigeria.</p>
            </div>
            <div className="h-80 lg:h-96">
              <iframe
                loading="lazy"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7898234567893!2d3.4165!3d6.4302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjUnNDkuMiJOIDPCsDI0JzU5LjQiRQ!5e0!3m2!1sen!2sng!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" referrerPolicy="no-referrer-when-downgrade"
                title="Mburubu Construction Office Location"
                className="rounded-b-3xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;