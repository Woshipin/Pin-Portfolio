import React from 'react';
import { motion } from 'framer-motion';
import { MILESTONES } from '../constants';
import { Calendar, Briefcase, Code2 } from 'lucide-react';

const Timeline: React.FC = () => {
  return (
    <section id="milestone" className="py-20 min-h-screen bg-slate-50/50 dark:bg-slate-900/50 relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-20 text-glow-flow"
        >
          My Journey
        </motion.h2>

        <div className="relative">
          {/* Center Line with Dynamic Flow */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-violet-500 via-cyan-500 to-violet-500 bg-[length:100%_200%] animate-gradient-y rounded-full opacity-40"></div>

          <div className="space-y-12 md:space-y-24">
            {MILESTONES.map((milestone, index) => (
              <TimelineItem key={milestone.id} milestone={milestone} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TimelineItem: React.FC<{ milestone: typeof MILESTONES[0], index: number }> = ({ milestone, index }) => {
  const isLeft = index % 2 === 0;

  // Icons based on milestone type/index for variety
  const getIcon = () => {
    if (index === 0) return <Briefcase size={20} className="text-white" />;
    if (index === 1) return <Calendar size={20} className="text-white" />;
    return <Code2 size={20} className="text-white" />;
  };

  const getColor = () => {
     if (index === 0) return "bg-blue-500 shadow-blue-500/50";
     if (index === 1) return "bg-fuchsia-500 shadow-fuchsia-500/50";
     return "bg-emerald-500 shadow-emerald-500/50";
  };

  return (
    <div className={`relative flex flex-col md:flex-row items-center justify-between ${isLeft ? 'md:flex-row-reverse' : ''}`}>
      
      {/* Empty space for alignment on desktop */}
      <div className="hidden md:block w-5/12"></div>

      {/* Center Node with Beautiful Icon */}
      <div className={`absolute left-4 md:left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full z-10 flex items-center justify-center shadow-lg border-4 border-slate-50 dark:border-slate-900 ${getColor()}`}>
        {getIcon()}
      </div>

      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-5/12 ml-16 md:ml-0"
      >
        <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 group hover-shine overflow-hidden border-b-4 border-b-transparent hover:border-b-cyan-400 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.2)] transition-all duration-300">
          
          {/* Card Body */}
          <div className="p-6 md:p-8">
            {/* Header: Date Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-300 text-xs font-bold mb-4 border border-violet-100 dark:border-violet-700/50">
               <Calendar size={12} />
               {milestone.date}
            </div>

            <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-500 group-hover:to-cyan-500 transition-all">
              {milestone.title}
            </h3>
            
            {milestone.role && (
               <div className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
                 <Briefcase size={16} className="text-cyan-500" />
                 {milestone.role}
               </div>
            )}

            <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm leading-relaxed">
              {milestone.description}
            </p>

            {/* Separator */}
            <div className="w-full h-px bg-gray-100 dark:bg-slate-700 mb-4"></div>

            {/* Tech Stack Section */}
            <div>
              <div className="flex items-center gap-2 mb-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <Code2 size={14} />
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {milestone.techStack.map((tech, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 text-xs font-medium rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:border-violet-400 dark:hover:border-violet-500 transition-colors cursor-default"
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