
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ExternalLink, Code2, Github } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 min-h-screen overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-24 text-glow-flow"
        >
          Featured Projects
        </motion.h2>

        <div className="space-y-32">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard: React.FC<{ project: typeof PROJECTS[0], index: number }> = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, type: "spring" }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}
    >
      {/* 3D Tilted Card - The Visual Focus */}
      <div className="w-full lg:w-1/2 perspective-1000 group z-10">
        <motion.div
          whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
          style={{ 
            transformStyle: "preserve-3d",
            transform: isEven 
              ? "perspective(1000px) rotateY(15deg) rotateZ(2deg)" 
              : "perspective(1000px) rotateY(-15deg) rotateZ(-2deg)"
          }}
          className="relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 ease-out border-4 border-white dark:border-slate-700 bg-slate-900 hover-shine"
        >
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-[300px] md:h-[400px] object-cover"
          />
          <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs text-white">
            Project 0{project.id}
          </div>
        </motion.div>
      </div>

      {/* Content Side - Wrapped in Card */}
      <div className="w-full lg:w-1/2">
        <div className={`
          bg-white/80 dark:bg-slate-800/80 backdrop-blur-md 
          p-6 md:p-8 rounded-3xl shadow-xl 
          border border-gray-200 dark:border-slate-700 
          hover-shine
          hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300
        `}>
          <div className="space-y-6">
            <div className="flex items-center gap-4 justify-start">
              <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 text-white shadow-lg shrink-0">
                <Code2 size={24} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                {project.title}
              </h3>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed text-left">
              {project.description}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 justify-start">
              {project.techStack.map((tech, i) => (
                <span 
                  key={i}
                  className="px-3 py-1 text-sm font-medium rounded-full bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:border-violet-200 dark:hover:border-violet-700 transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 flex justify-start">
               <a 
                 href="https://github.com/dashboard" 
                 className="inline-flex items-center gap-3 px-6 py-3 bg-[#0d1117] text-white rounded-2xl border border-[#30363d] shadow-md group transition-all duration-300 
                 hover:border-transparent hover:bg-gradient-to-r hover:from-violet-600 hover:via-cyan-500 hover:to-violet-600 hover:bg-[length:200%_100%] hover:animate-gradient"
               >
                 <Github size={24} className="group-hover:scale-110 transition-transform" />
                 <span className="font-bold text-lg">GitHub</span>
               </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
