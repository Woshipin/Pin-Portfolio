import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, HOBBIES, SOFT_SKILLS, LANGUAGES, CONTACT_DETAILS } from '../constants';
import { Globe, Lightbulb, Code2, Target, MapPin, Download } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 min-h-screen relative">
      {/* 
        Injecting custom CSS for the Premium Shine Effect 
        这部分CSS负责那个“高级亮光”扫过的动画
      */}
      <style>{`
        .btn-premium {
          position: relative;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        /* The Shine Element */
        .btn-premium::after {
          content: '';
          position: absolute;
          top: 0;
          left: -150%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to right, 
            transparent 0%, 
            rgba(255, 255, 255, 0.4) 50%, 
            transparent 100%
          );
          transform: skewX(-25deg);
          pointer-events: none;
          transition: none;
        }

        /* Trigger Shine on Hover */
        .btn-premium:hover::after {
          animation: shine-slide 0.7s ease-in-out;
        }

        @keyframes shine-slide {
          0% { left: -150%; }
          100% { left: 150%; }
        }
      `}</style>

      <div className="container mx-auto px-6">
        
        {/* Header */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 text-glow-flow"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Profile Card (Takes 4/12 columns) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 h-full"
          >
             <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl hover-shine flex flex-col h-full">
                 
                 {/* Top Section: Identity */}
                 <div className="flex flex-col items-center">
                     {/* Profile Image */}
                     <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden mb-6 shadow-2xl bg-gray-200 dark:bg-slate-700 relative group flex-shrink-0 border-4 border-white dark:border-slate-600">
                        <img 
                         src="https://picsum.photos/600/800" 
                         alt="Alex Johnson" 
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                     </div>
                     
                     {/* Name */}
                     <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center">Alex Johnson</h3>
                     
                     {/* Roles Badges */}
                     <div className="flex flex-wrap justify-center gap-3 w-full">
                        <span className="px-4 py-2 rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm font-bold border border-violet-200 dark:border-violet-700/50 shadow-sm">
                          Full Stack Developer
                        </span>
                        <span className="px-4 py-2 rounded-xl bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-sm font-bold border border-cyan-200 dark:border-cyan-700/50 shadow-sm">
                          Software Engineering
                        </span>
                     </div>
                 </div>

                 {/* Middle Section: Actions & Contact (Flex Grow to fill space) */}
                 <div className="flex-grow flex flex-col justify-center items-center w-full py-8 space-y-6">
                    {/* Location */}
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium bg-gray-100 dark:bg-slate-700/50 px-4 py-1.5 rounded-full border border-gray-200 dark:border-slate-600">
                        <MapPin size={14} className="text-red-500" />
                        <span>Malaysia</span>
                    </div>

                    {/* 
                        Social Icons Row - PREMIUM BUTTONS
                        完全还原提供的图片设计：圆角矩形 + 纯色深背景 + 亮光效果
                    */}
                    <div className="flex gap-5">
                        {CONTACT_DETAILS.filter(c => ['LinkedIn', 'GitHub', 'Email'].includes(c.type)).map((contact, i) => {
                            
                            // Define Premium Styles
                            const getPremiumStyle = (type: string) => {
                                switch(type) {
                                    case 'LinkedIn': 
                                        // LinkedIn Brand Blue, Solid
                                        return "bg-[#0077b5] shadow-lg shadow-blue-500/30 border border-white/10";
                                    case 'GitHub': 
                                        // DARK MODE STYLE (Matching the user's image)
                                        // Dark background, White outline look
                                        return "bg-[#181717] dark:bg-[#0d1117] shadow-lg shadow-gray-900/40 border border-white/10";
                                    case 'Email': 
                                        // Gmail Red, Solid
                                        return "bg-[#EA4335] shadow-lg shadow-red-500/30 border border-white/10";
                                    default:
                                        return "bg-slate-700";
                                }
                            };

                            return (
                                <a 
                                    key={i} 
                                    href={contact.link} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    // btn-premium class triggers the CSS animation defined above
                                    className={`w-16 h-16 flex items-center justify-center rounded-2xl text-white hover:scale-105 btn-premium ${getPremiumStyle(contact.type)}`}
                                    title={contact.type}
                                >
                                    {React.cloneElement(contact.icon as React.ReactElement<any>, { 
                                      className: "w-8 h-8", // Larger icon to match the image style
                                      strokeWidth: 2 
                                    })}
                                </a>
                            );
                        })}
                    </div>

                    {/* CV Button */}
                    <button className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 hover:scale-105 transition-all text-sm w-full max-w-[85%] justify-center">
                        <Download size={18} />
                        Download CV
                    </button>
                 </div>

                 {/* Bottom Section: Stats & Status */}
                 <div className="w-full space-y-4 mt-auto">
                    
                    {/* Availability Status - Fills the gap */}
                    <div className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center justify-center gap-3 animate-fade-in">
                         <div className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                         </div>
                         <span className="text-emerald-700 dark:text-emerald-300 font-semibold text-sm">Available for Work</span>
                    </div>

                    {/* Projects Stat */}
                    <div className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:border-blue-500 transition-colors group/stat cursor-default">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl text-white shadow-md group-hover/stat:scale-110 transition-transform duration-300">
                             <Code2 size={24} />
                          </div>
                          <span className="font-medium text-gray-600 dark:text-gray-300">Projects</span>
                       </div>
                       <span className="text-xl font-bold text-gray-900 dark:text-white">5+</span>
                    </div>

                    {/* Experience Stat */}
                    <div className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:border-fuchsia-500 transition-colors group/stat cursor-default">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-gradient-to-br from-fuchsia-500 to-pink-500 rounded-xl text-white shadow-md group-hover/stat:scale-110 transition-transform duration-300">
                             <Target size={24} />
                          </div>
                          <span className="font-medium text-gray-600 dark:text-gray-300">Experience</span>
                       </div>
                       <span className="text-xl font-bold text-gray-900 dark:text-white">1 Year</span>
                    </div>
                 </div>
             </div>
          </motion.div>

          {/* Right Column: Journey & Tech Skills (Takes 8/12 columns) */}
          <div className="lg:col-span-8 space-y-6 flex flex-col h-full">
            
            {/* My Journey */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl hover-shine"
            >
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-3xl">💼</span> <span className="text-glow-flow">My Journey</span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                I'm a Software Engineering graduate with practical experience in building modern web applications using 
                <span className="font-semibold text-violet-500"> React</span>, 
                <span className="font-semibold text-violet-500"> Next.js</span>, and 
                <span className="font-semibold text-violet-500"> Laravel</span>.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Passionate about creating beautiful, functional web experiences. I love tackling complex problems and 
                transforming requirements into robust, scalable software solutions.
              </p>
            </motion.div>

            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl hover-shine flex-grow"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">🚀</span> Technical Skills
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {SKILLS.map((skill, index) => (
                  <div key={index} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold dark:text-gray-200">{skill.name}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">{skill.category}</span>
                    </div>
                    <div className="h-3 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
                        className="h-full rounded-full relative bg-gradient-to-r from-violet-500 via-cyan-400 to-violet-500 bg-[length:200%_100%] animate-gradient"
                      >
                         <div className="absolute top-0 left-0 bottom-0 right-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-full -translate-x-full animate-shimmer"></div>
                      </motion.div>
                    </div>
                    <div className="text-right mt-1 text-xs text-gray-500 dark:text-gray-400 font-medium">{skill.percentage}%</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Row Items - Hobbies, Soft Skills, Languages */}
          
          {/* Hobbies */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="lg:col-span-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl flex flex-col h-full"
          >
             <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">🎯</span> Hobbies & Interests
             </h3>
             <div className="grid grid-cols-2 gap-4 flex-grow">
               {HOBBIES.map((hobby, index) => (
                 <motion.div 
                   key={index} 
                   whileHover={{ scale: 1.05 }}
                   className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm text-center aspect-square hover-shine"
                 >
                   <div className={`p-4 ${hobby.color} rounded-2xl text-white mb-3 shadow-lg`}>
                     {hobby.icon}
                   </div>
                   <span className="font-medium text-sm text-gray-800 dark:text-gray-200">{hobby.name}</span>
                 </motion.div>
               ))}
             </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3 }}
             className="lg:col-span-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl h-full"
          >
             <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Lightbulb className="w-8 h-8 text-yellow-500" /> Soft Skills
             </h3>
             <div className="space-y-4">
               {SOFT_SKILLS.map((skill, index) => (
                 <div key={index} className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm hover:border-violet-500/50 transition-colors hover-shine">
                    <div className={`p-3 ${skill.color} rounded-xl text-white shadow-md flex-shrink-0`}>
                      {skill.icon}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-800 dark:text-white">{skill.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{skill.description}</p>
                    </div>
                 </div>
               ))}
             </div>
          </motion.div>

          {/* Languages */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
             className="lg:col-span-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-xl hover-shine h-full"
          >
             <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Globe className="w-8 h-8 text-cyan-500" /> Languages
             </h3>
             <div className="space-y-6">
               {LANGUAGES.map((lang, index) => (
                 <div key={index} className="space-y-2 bg-white dark:bg-slate-900 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="p-2 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-lg text-white shadow-sm">
                           {lang.icon}
                         </div>
                         <span className="font-bold dark:text-gray-200">{lang.name}</span>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 font-medium">
                        {lang.level}
                      </span>
                   </div>
                   <div className="h-2 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden mt-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.2 + index * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      />
                   </div>
                 </div>
               ))}
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;