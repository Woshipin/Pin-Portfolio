import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Code2, ChevronDown, ChevronUp, MapPin } from 'lucide-react';

const WORK_EXPERIENCE = [
  {
    id: 1,
    title: "Diploma Internship",
    company: "Rockbell Software SDN BHD",
    role: "IT Support and Program Developer",
    date: "10/2022 – 01/2023",
    location: "Johor Bahru, Johor Darul Ta'zim",
    shortDesc: "Developed an Electron.js desktop application for managing MSSQL data and provided comprehensive IT and hardware support for internal systems.",
    detailedDesc: "During my diploma internship, I developed a desktop application using Electron.js. The application served as a mini program for managing data in a Microsoft SQL Server database. I implemented key features such as importing and exporting data between Excel files and the database, allowing users to easily back up or migrate data between the system and their personal computers.\n\nIn addition to development work, I also provided IT support across various internal systems. This included assisting with data entry and updates in the Popcorn System, a restaurant food ordering platform used by store employees. I performed hardware support tasks such as checking and installing cashier machines. Furthermore, I offered customer support for the Million System, an accounting solution used by clients to manage finances, which involved handling support calls and troubleshooting system issues.",
    techStack: ["Electron", "HTML", "CSS", "jQuery", "JavaScript", "MSSQL"]
  },
  {
    id: 2,
    title: "Bachelor Internship",
    company: "FindTeam Technology",
    role: "Full Stack Developer",
    date: "03/2025 – 05/2025",
    location: "Johor Bahru, Johor Darul Ta'zim",
    shortDesc: "Participated in the full-stack development of a restaurant template system (Laravel, React) and maintained the Findhouse real-estate platform.",
    detailedDesc: "• Full Stack Development: I participated in the development of a restaurant template system based on Laravel, Livewire, Tailwind CSS, DaisyUI and MySQL, which supports user registration, menu browsing, shopping cart, ordering and dining mode selection. The backend provides menu management and order processing functions, automatically assigning numbers and generating electronic invoices.\n\n• Frontend CheckValue Interface: Developed a responsive interface module called CheckValue using Next.js, Tailwind CSS and DaisyUI for investors and public users. Designed the investor and FAQ pages with charts and cards to clearly display project information.\n\n• Fix and Maintain Findhouse System: Participated in the maintenance and optimization of the FindHouse real estate platform using React.js and Laravel. Fixed user footprints, map component anomalies, and form validation, significantly improving user experience and system stability.",
    techStack: ["Laravel", "Livewire", "React.js", "Next.js", "Tailwind CSS", "DaisyUI", "MySQL"]
  },
  {
    id: 3,
    title: "Freelance Junior Developer",
    company: "Hua Cheng Education",
    role: "Junior Full Stack Developer",
    date: "10/2025 – 12/2026",
    location: "Remote / Freelance",
    shortDesc: "Contributed to the development and deployment of an internal CRM system using Laravel and Flutter for customer lead management.",
    detailedDesc: "Worked as a Junior Full Stack Developer on a freelance basis for Hua Cheng Education, contributing to the development and deployment of an internal CRM system using Laravel (backend), Flutter (frontend), and MySQL, hosted on Hostinger. \n\nThe system supports customer lead management, including interest, location, education level, and lead sources, with customizable lead forms. Assisted in implementing user authentication and role-based access control based on IAM concepts, as well as integrating email notifications, WhatsApp API for sending messages and images, invoice and receipt generation, basic reporting, and activity logging to support daily operations.",
    techStack: ["Laravel", "Flutter", "MySQL", "Hostinger", "WhatsApp API", "IAM"]
  }
];

const Timeline: React.FC = () => {
  return (
    <section id="experience" className="py-12 md:py-16 min-h-screen bg-[#0F172A] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        
        {/* 标题 */}
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-white tracking-wide"
        >
          My Experience
        </motion.h2>

        <div className="relative">
          {/* 【完美居中修复】使用 -ml-[1px] 硬核居中，宽2px */}
          <div className="absolute left-[32px] md:left-1/2 -ml-[1px] top-0 bottom-0 w-[2px] bg-slate-800">
            {/* 动态时间轴线 */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-blue-500 rounded-full"
            />
          </div>

          {/* 经验卡片列表 */}
          <div className="space-y-12 md:space-y-16 relative z-10">
            {WORK_EXPERIENCE.map((milestone, index) => (
              <TimelineItem key={milestone.id} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem: React.FC<{ milestone: typeof WORK_EXPERIENCE[0], index: number }> = ({ milestone, index }) => {
  const isLeft = index % 2 === 0;
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`relative flex flex-col md:flex-row items-start md:items-center justify-between ${isLeft ? 'md:flex-row-reverse' : ''}`}>
      
      {/* 桌面端对齐占位符 */}
      <div className="hidden md:block w-[calc(50%-3rem)]"></div>

      {/* 【完美居中修复】避开 transform，使用 -ml-5 强行居中 (w-10的一半是5) */}
      {/* Mobile使用 top-6，Desktop使用 md:top-1/2 md:-mt-5 硬核垂直居中 */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
        className="absolute left-[32px] md:left-1/2 -ml-5 top-6 md:top-1/2 md:-mt-5 w-10 h-10 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)] border-2 border-[#0F172A] bg-blue-500 text-white"
      >
        <Briefcase size={18} />
      </motion.div>

      {/* 内容卡片 */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="w-full md:w-[calc(50%-3rem)] pl-[80px] md:pl-0"
      >
        <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700 hover:border-blue-500 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.25)] transition-all duration-300 overflow-hidden">
          
          <div className="p-5 md:p-6">
            
            {/* 头部：标题 & 日期 */}
            <div className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-3 mb-3">
              <div>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {milestone.title}
                </h3>
                <h4 className="text-sm font-medium text-blue-400 mt-1">
                  {milestone.company}
                </h4>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-semibold whitespace-nowrap border border-blue-500/20 w-fit">
                <Calendar size={14} />
                {milestone.date}
              </div>
            </div>
            
            {/* 职位 Role & Location */}
            <div className="flex flex-wrap items-center gap-4 text-[13px] md:text-sm font-medium text-slate-400 mb-4">
               <div className="flex items-center gap-1.5">
                 <Briefcase size={14} className="text-slate-500" />
                 <span>{milestone.role}</span>
               </div>
               <div className="flex items-center gap-1.5">
                 <MapPin size={14} className="text-slate-500" />
                 <span>{milestone.location}</span>
               </div>
            </div>

            {/* 简短/详细描述内容 */}
            <div className="relative mb-5">
              <div className="text-slate-300 text-[13px] md:text-[14px] leading-relaxed transition-all duration-300">
                {isExpanded ? (
                  <div className="space-y-2 whitespace-pre-wrap">
                    {milestone.detailedDesc}
                  </div>
                ) : (
                  <p>{milestone.shortDesc}</p>
                )}
              </div>
              
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 mt-2 text-blue-400 hover:text-blue-300 text-[13px] font-semibold transition-colors outline-none"
              >
                {isExpanded ? 'Show Less' : 'Read More'}
                {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
            </div>

            {/* 分割线 */}
            <div className="w-full h-px bg-slate-700/50 mb-4"></div>

            {/* Tech Stack 技能栈 */}
            <div>
              <div className="flex items-center gap-1.5 mb-3 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                <Code2 size={14} />
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {milestone.techStack.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-2.5 py-1 text-[12px] font-medium rounded-md bg-slate-900/50 text-slate-300 border border-slate-700 hover:border-blue-500 hover:text-blue-400 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Timeline;