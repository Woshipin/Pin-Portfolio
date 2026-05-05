import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Github, Calendar, User, X, ExternalLink, Layers, ChevronLeft, ChevronRight } from 'lucide-react';

// ==========================================
// 真实项目数据
// ==========================================
type Project = {
  id: string;
  title: string;
  date: string;
  role?: string;
  shortDesc: string;
  fullDesc: string[];
  techStack: string[];
  images: string[];
};

const PROJECTS_DATA: Project[] = [
  {
    id: "1",
    title: "CRM System",
    date: "10/2025 – 12/2025",
    role: "Junior Full Stack Developer",
    shortDesc: "An internal CRM system supporting customer lead management and daily operations.",
    fullDesc: [
      "Worked as a Junior Full Stack Developer on a freelance basis for Hua Cheng Education, contributing to the development and deployment of an internal CRM system hosted on Hostinger.",
      "The system supports customer lead management, including interest, location, education level, and lead sources, with customizable lead forms.",
      "Assisted in implementing user authentication and role-based access control based on IAM concepts.",
      "Integrated email notifications, WhatsApp API for sending messages and images, invoice and receipt generation, basic reporting, and activity logging."
    ],
    techStack: ["Laravel", "Flutter", "MySQL", "Hostinger", "WhatsApp API", "IAM"],
    images: [
      "https://picsum.photos/seed/crm1/800/600",
      "https://picsum.photos/seed/crm2/800/600",
      "https://picsum.photos/seed/crm3/800/600"
    ]
  },
  {
    id: "2",
    title: "Final Year & Web Project",
    date: "14/10/2024 – 09/01/2025",
    shortDesc: "Full-stack web applications researched for modern user-friendly interfaces.",
    fullDesc: [
      "Developed full-stack web applications using HTML, CSS, PHP, JavaScript, and MySQL.",
      "Researched modern user-friendly interfaces, optimized code, and wrote unit tests to ensure robust system performance."
    ],
    techStack: ["HTML", "CSS", "PHP", "JavaScript", "MySQL", "Unit Testing"],
    images: [
      "https://picsum.photos/seed/fyp1/800/600",
      "https://picsum.photos/seed/fyp2/800/600"
    ]
  },
  {
    id: "3",
    title: "Smart Accommodation Reservation",
    date: "14/10/2024 – 09/01/2025",
    shortDesc: "A booking system with a user-friendly interface and PayPal integration.",
    fullDesc: [
      "Developed and implemented a booking system using HTML, CSS, JavaScript, PHP, Laravel Framework and MySQL.",
      "Designed a user-friendly interface, implemented booking functionality, and integrated Paypal for secure payment processing."
    ],
    techStack: ["Laravel", "PHP", "JavaScript", "MySQL", "PayPal API"],
    images: [
      "https://picsum.photos/seed/acc1/800/600",
      "https://picsum.photos/seed/acc2/800/600",
      "https://picsum.photos/seed/acc3/800/600"
    ]
  },
  {
    id: "4",
    title: "Food Ordering System",
    date: "01/11/2023 – 20/12/2023",
    shortDesc: "A food ordering system featuring secure payment processing via Stripe.",
    fullDesc: [
      "Developed and implemented the ordering system using HTML, CSS, JavaScript, PHP, Laravel Framework, and MySQL.",
      "Designed a user-friendly interface, implemented ordering functionality, and integrated Stripe API for payment processing."
    ],
    techStack: ["Laravel", "PHP", "JavaScript", "MySQL", "Stripe API"],
    images: [
      "https://picsum.photos/seed/food1/800/600",
      "https://picsum.photos/seed/food1b/800/600"
    ]
  },
  {
    id: "5",
    title: "Food Ordering Website System",
    date: "15/04/2025 – 25/05/2025",
    shortDesc: "A comprehensive front-end and back-end food ordering platform.",
    fullDesc: [
      "Development of the core functions of the front-end and back-end of the system.",
      "Back-end built with Laravel and Livewire, front-end designed with Tailwind CSS and DaisyUI.",
      "Users can register, browse menu, etc., and the system automatically generates electronic invoices."
    ],
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "DaisyUI"],
    images: [
      "https://picsum.photos/seed/food2/800/600",
      "https://picsum.photos/seed/food2b/800/600",
      "https://picsum.photos/seed/food2c/800/600"
    ]
  }
];

// ==========================================
// 图片自动/手动轮播组件
// ==========================================
const ImageCarousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images.length]);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-full rounded-2xl border-[6px] md:border-8 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 group">
      <div 
        className="flex w-full h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, i) => (
          <img key={i} src={img} alt={`Slide ${i}`} className="w-full h-full object-cover flex-shrink-0" />
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button onClick={prevSlide} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black/40 hover:bg-black/70 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextSlide} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-black/40 hover:bg-black/70 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm">
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
            {images.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// ==========================================
// 主页面组件
// ==========================================
const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 md:py-20 min-h-screen overflow-hidden font-sans relative">
      
      {/* 注入原版 GitHub 按钮的渐变跑马灯动画 */}
      <style>{`
        @keyframes custom-gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-hover:hover {
          animation: custom-gradient 3s ease infinite;
        }
      `}</style>

      <div className="container mx-auto px-4 md:px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-16 text-slate-800 dark:text-white"
        >
          Featured Projects
        </motion.h2>

        <div className="space-y-16 lg:space-y-20">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

// ==========================================
// 首页缩略卡片
// ==========================================
const ProjectCard: React.FC<{ project: Project; index: number; onOpen: () => void }> = ({ project, index, onOpen }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -80 : 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, type: "spring" }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-6 lg:gap-10`}
    >
      <div className="w-full lg:w-1/2 perspective-1000 group z-10 cursor-pointer" onClick={onOpen}>
        <motion.div
          whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
          style={{ 
            transformStyle: "preserve-3d",
            transform: isEven 
              ? "perspective(1000px) rotateY(15deg) rotateZ(2deg)" 
              : "perspective(1000px) rotateY(-15deg) rotateZ(-2deg)"
          }}
          className="relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#04befe]/20 transition-all duration-500 ease-out border-[3px] border-white dark:border-slate-700 bg-slate-900"
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
          <img src={project.images[0]} alt={project.title} className="w-full h-[220px] md:h-[280px] object-cover" />
          <div className="absolute top-3 right-3 z-20 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider">
            Project 0{project.id}
          </div>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-5 md:p-6 rounded-3xl shadow-lg border border-gray-100 dark:border-slate-700 hover:shadow-xl hover:border-[#04befe]/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-xs font-bold text-[#6253e1] dark:text-[#04befe] mb-3 bg-[#6253e1]/10 dark:bg-[#04befe]/10 w-fit px-2.5 py-1 rounded-md">
            <Calendar size={14} /> {project.date}
          </div>
          <div className="flex items-center gap-3 justify-start mb-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#04befe] to-[#6253e1] text-white shadow-md shrink-0">
              <Code2 size={20} />
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white leading-tight">
              {project.title}
            </h3>
          </div>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            {project.shortDesc}
          </p>
          <div className="pt-2 flex justify-start">
             <button onClick={onOpen} className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-md hover:scale-105 transition-transform font-bold text-sm">
               View Details <ExternalLink size={16} />
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// 详细信息弹窗 Modal
// ==========================================
const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-900/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl bg-white dark:bg-[#0b0f1a] rounded-2xl md:rounded-[2rem] shadow-2xl flex flex-col md:flex-row overflow-hidden relative border border-slate-200 dark:border-slate-700 mt-16 md:mt-10"
        style={{ maxHeight: 'calc(100vh - 80px)' }}
      >
        <button 
          onClick={onClose} 
          className="absolute top-3 right-3 md:top-5 md:right-5 z-50 p-2 md:p-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-red-500 hover:text-white text-slate-800 dark:text-white rounded-full transition-colors shadow-lg"
        >
          <X size={20} />
        </button>

        {/* 左侧/上方：多图轮播区 */}
        <div className="w-full md:w-1/2 h-56 sm:h-72 md:h-full shrink-0 relative bg-slate-50 dark:bg-[#0f1523] p-4 md:p-6 lg:p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
          <ImageCarousel images={project.images} />
        </div>

        {/* 右侧/下方：内容与技能区 */}
        <div className="w-full md:w-1/2 flex flex-col overflow-y-auto p-5 md:p-8 lg:p-10 custom-scrollbar">
          
          <div className="flex-grow">
            {/* 项目标题缩小了 */}
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4 pr-10">
              {project.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
               <div className="flex items-center gap-1.5 text-xs font-bold text-white bg-gradient-to-r from-[#04befe] to-[#6253e1] px-3 py-1.5 rounded-lg shadow-sm">
                 <Calendar size={14} /> {project.date}
               </div>
               {project.role && (
                 <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg">
                   <User size={14} /> {project.role}
                 </div>
               )}
            </div>

            <div className="mb-8">
              <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <Code2 size={18} className="text-[#04befe]" /> Project Details
              </h3>
              <ul className="space-y-4">
                {project.fullDesc.map((desc, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#04befe] to-[#6253e1] shrink-0 mt-2 shadow-sm"></span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <Layers size={18} className="text-[#6253e1]" /> Technologies Used
            </h3>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, i) => (
                <span key={i} className="px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-[#04befe] transition-colors cursor-default shadow-sm">
                  {tech}
                </span>
              ))}
            </div>

            {/* =========================================
                完美还原原版 GitHub 按钮 (黑色底+紫色渐变Hover)
                ========================================= */}
            <a 
              href="https://github.com/Woshipin" 
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-max inline-flex justify-center items-center gap-3 px-6 py-3 bg-[#0d1117] text-white rounded-2xl border border-[#fff] shadow-md group transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-violet-600 hover:via-cyan-500 hover:to-violet-600 hover:bg-[length:200%_100%] animate-gradient-hover"
            >
              <Github size={24} className="group-hover:scale-110 transition-transform" />
              <span className="font-bold text-lg">GitHub</span>
            </a>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default Projects;