"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, MapPin, Calendar, Star, X, ChevronLeft, ChevronRight } from "lucide-react";

const projectsData = [
  {
    id: 1,
    name: "Lagos Executive Tower",
    category: "Commercial",
    location: "Victoria Island, Lagos",
    completionDate: "2023-12-15",
    shortDescription: "A 25-story luxury office complex with modern amenities and sustainable design features.",
    fullDescription: "The Lagos Executive Tower stands as a testament to modern Nigerian architecture, combining cutting-edge design with sustainable building practices. This 25-story commercial complex features state-of-the-art office spaces, retail outlets, and premium amenities including a rooftop garden and smart building management systems.",
    mainImage: "/building construction2.jpg",
    images: ["/building construction2.jpg", "/building construction.jpg", "/road construction.jpg"],
    timeline: "18 months",
    client: "Metropolitan Holdings Ltd.",
    testimonial: "Outstanding work! The team delivered beyond our expectations with exceptional attention to detail.",
    rating: 5,
    featured: true,
  },
  {
    id: 2,
    name: "Abuja Residential Estate",
    category: "Residential",
    location: "Gwarinpa, Abuja",
    completionDate: "2023-08-20",
    shortDescription: "Modern residential estate with 150 luxury homes featuring contemporary Nigerian architecture.",
    fullDescription: "This exclusive residential estate represents the pinnacle of modern Nigerian living. Each of the 150 homes is designed with contemporary aesthetics while respecting traditional Nigerian architectural elements. The estate includes parks, a clubhouse, and 24/7 security.",
    mainImage: "/site project.jpg",
    images: ["/site project.jpg", "/renovation.jpg", "/project management.jpg"],
    timeline: "24 months",
    client: "Abuja Development Authority",
    testimonial: "A masterpiece of residential development. Quality and craftsmanship at its finest.",
    rating: 5,
    featured: true,
  },
  {
    id: 3,
    name: "Port Harcourt Shopping Mall",
    category: "Commercial",
    location: "GRA, Port Harcourt",
    completionDate: "2023-06-10",
    shortDescription: "State-of-the-art shopping complex with entertainment facilities and modern retail spaces.",
    fullDescription: "This ultra-modern shopping mall brings world-class retail experience to Port Harcourt. The complex features over 200 retail outlets, a cinema complex, food court, and entertainment facilities spread across four levels with premium finishes throughout.",
    mainImage: "/projectect management.jpg",
    images: ["/projectect management.jpg", "/site work.jpg", "/completed building.jpg"],
    timeline: "20 months",
    client: "Rivers State Commerce Board",
    testimonial: "Exceptional project delivery. The mall has exceeded all expectations and visitor targets.",
    rating: 5,
    featured: false,
  },
  {
    id: 4,
    name: "Kano Industrial Complex",
    category: "Industrial",
    location: "Sharada, Kano",
    completionDate: "2024-03-15",
    shortDescription: "Modern manufacturing facility with sustainable energy solutions and efficient layouts.",
    fullDescription: "This industrial complex showcases modern manufacturing infrastructure with integrated solar power systems and efficient layouts. The facility includes multiple production halls, administrative offices, and worker amenities designed for maximum productivity.",
    mainImage: "/machinary hiring.jpg",
    images: ["/machinary hiring.jpg", "/site construction.png", "/road construction.jpg"],
    timeline: "15 months",
    client: "Northern Industries Ltd.",
    testimonial: "Professional execution and timely delivery. Highly recommended for industrial projects.",
    rating: 4,
    featured: false,
  },
];

const categories = ["All", "Commercial", "Residential", "Industrial", "Infrastructure"];

const ProjectCard = ({ project, onClick }) => (
  <motion.div layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -8, scale: 1.02 }} onClick={() => onClick(project)} className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-slate-700/50">
    <div className="relative h-56 overflow-hidden">
      <img src={project.mainImage} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
      {project.featured && <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-3 py-1 rounded-full text-xs font-semibold">Featured</div>}
      <div className="absolute top-4 right-4 bg-white/90 text-slate-800 px-3 py-1 rounded-full text-xs font-medium">{project.category}</div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">{project.name}</h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">{project.shortDescription}</p>
      <div className="flex items-center justify-between mb-4 text-xs text-slate-500">
        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{project.location}</span>
        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(project.completionDate).toLocaleDateString()}</span>
      </div>
      <button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-300">View Details</button>
    </div>
  </motion.div>
);

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  useEffect(() => { const h = (e) => { if (e.key === "Escape") onClose(); }; if (isOpen) window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, [isOpen, onClose]);
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-800 shadow-2xl">
            <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"><X className="w-5 h-5" /></button>
            <div className="relative h-72 md:h-96">
              <img src={project.images[currentImageIndex]} alt={project.name} className="w-full h-full object-cover" />
              {project.images.length > 1 && (
                <>
                  <button onClick={() => setCurrentImageIndex(p => p === 0 ? project.images.length - 1 : p - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronLeft className="w-5 h-5" /></button>
                  <button onClick={() => setCurrentImageIndex(p => p === project.images.length - 1 ? 0 : p + 1)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"><ChevronRight className="w-5 h-5" /></button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">{project.images.map((_, i) => (<button key={i} onClick={() => setCurrentImageIndex(i)} className={`w-2.5 h-2.5 rounded-full ${i === currentImageIndex ? "bg-white" : "bg-white/50"}`} />))}</div>
                </>
              )}
            </div>
            <div className="p-6 sm:p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4">{project.name}</h2>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full text-sm font-medium">{project.category}</span>
                    <div className="flex text-amber-500">{[...Array(project.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-current" />))}</div>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">{project.fullDescription}</p>
                  <div className="p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl mb-6">
                    <p className="italic text-slate-600 dark:text-slate-400">&ldquo;{project.testimonial}&rdquo;</p>
                    <p className="text-amber-600 dark:text-amber-400 font-medium mt-2">- {project.client}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Project Details</h3>
                  <div className="space-y-4 mb-8">
                    {[{ label: "Location", value: project.location }, { label: "Completed", value: new Date(project.completionDate).toLocaleDateString() }, { label: "Timeline", value: project.timeline }, { label: "Client", value: project.client }].map((d, i) => (
                      <div key={i} className="flex justify-between py-2 border-b border-gray-100 dark:border-slate-700">
                        <span className="text-slate-500 text-sm">{d.label}</span><span className="font-medium text-sm">{d.value}</span>
                      </div>
                    ))}
                  </div>
                  <a href="/contact" className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-3.5 px-6 rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all duration-300 shadow-lg">Start Similar Project</a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects = projectsData.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.location.toLowerCase().includes(searchTerm.toLowerCase()) || p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300 pt-20">
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10"><div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl" /><div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl" /></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Building Nigeria's<span className="block text-transparent bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text">Future Today</span>
          </motion.h1>
          <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">Discover our portfolio of exceptional construction projects across Nigeria. From commercial towers to residential estates, we build with excellence.</motion.p>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full hover:shadow-xl hover:shadow-amber-500/20 transform hover:scale-105 transition-all duration-300">Get Free Quote</a>
          </motion.div>
        </div>
      </motion.section>

      <div className="py-8 bg-white dark:bg-slate-800/50 border-b border-gray-100 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="text" placeholder="Search projects..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all outline-none" />
            </div>
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Filter className="text-slate-400 w-4 h-4" />
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg" : "bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-600"}`}>{cat}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Our Projects</h2>
            <p className="text-slate-500 dark:text-slate-400">Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}{searchTerm && ` for "${searchTerm}"`}{activeCategory !== "All" && ` in ${activeCategory}`}</p>
          </div>
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence>{filteredProjects.map((project) => (<ProjectCard key={project.id} project={project} onClick={(p) => { setSelectedProject(p); setIsModalOpen(true); }} />))}</AnimatePresence>
          </motion.div>
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-2">No projects found</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8">Try adjusting your search terms or filters.</p>
              <button onClick={() => { setSearchTerm(""); setActiveCategory("All"); }} className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all">Clear Filters</button>
            </div>
          )}
        </div>
      </main>

      <section className="py-16 bg-white dark:bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">Let's bring your vision to life with our expertise and commitment to excellence.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300">Get Free Quote</a>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setSelectedProject(null); }} />
    </div>
  );
}