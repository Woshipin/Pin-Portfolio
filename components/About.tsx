import React from 'react';
import { motion } from 'framer-motion';
// 确保你的常量文件引入正确
import { SKILLS, HOBBIES, SOFT_SKILLS } from '../constants'; 
import { Globe, Lightbulb, Code2, Target, MapPin, Download, Github, Linkedin, Mail, GraduationCap, MessageCircle, Bot, Cpu } from 'lucide-react';

// 定制你的真实语言数据与熟练度
const MY_LANGUAGES = [
  { name: 'Chinese', level: 'Native', percentage: 95, icon: <MessageCircle size={16} /> },
  { name: 'English', level: 'Professional', percentage: 80, icon: <MessageCircle size={16} /> },
  { name: 'Malay', level: 'Conversational', percentage: 60, icon: <MessageCircle size={16} /> },
];

// 新增的 AI 数据
const AI_TOOLS = ['Claude Code', 'Gemini', 'ChatGPT', 'DeepSeek', 'Qwen', 'Mistral'];
const AI_AGENTS = ['Trae', 'Google Antigravity', 'Cursor', 'Roo Code', 'Copilot'];

const About: React.FC = () => {
  return (
    <section id="about" className="pt-10 pb-10 min-h-screen relative font-sans">
      {/* 注入所有的自定义动画 (按钮反光 + 进度条流光) */}
      <style>{`
        .btn-premium {
          position: relative;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .btn-premium::after {
          content: '';
          position: absolute;
          top: 0; left: -150%;
          width: 100%; height: 100%;
          background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%);
          transform: skewX(-25deg);
          pointer-events: none;
        }
        .btn-premium:hover::after {
          animation: shine-slide 0.7s ease-in-out;
        }
        @keyframes shine-slide {
          0% { left: -150%; }
          100% { left: 150%; }
        }

        /* 进度条流动光效 */
        @keyframes shimmer-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer-slide 2s linear infinite;
        }
        
        /* 进度条背景渐变呼吸 */
        @keyframes bg-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-bg-shift {
          background-size: 200% auto;
          animation: bg-shift 3s ease infinite;
        }
      `}</style>

      <div className="container mx-auto px-4 md:px-6">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-6 text-slate-800 dark:text-white"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* 左侧：个人资料卡片 + AI Tools (上下排列) */}
          <div className="lg:col-span-4 flex flex-col gap-4 h-full">
            
            {/* 1. 个人资料卡片 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-shadow flex flex-col"
            >
                 <div className="flex flex-col items-center">
                     <div className="w-32 h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden mb-4 shadow-xl bg-gray-200 dark:bg-slate-700 relative group flex-shrink-0 border-[3px] border-white dark:border-slate-600">
                        <img 
                         src="https://avatars.githubusercontent.com/Woshipin" 
                         alt="Loh Jin Pin" 
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                     </div>
                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Loh Jin Pin</h3>
                     <div className="flex flex-wrap justify-center gap-2 w-full mb-4">
                        <span className="px-3 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-700/50">Full Stack Developer</span>
                        <span className="px-3 py-1 rounded-lg bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300 text-xs font-bold border border-cyan-200 dark:border-cyan-700/50">Software Engineering</span>
                     </div>
                 </div>

                 <div className="flex flex-col items-center w-full space-y-4 mb-4">
                    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-xs font-bold bg-gray-100 dark:bg-slate-700/50 px-3 py-1 rounded-full border border-gray-200 dark:border-slate-600">
                        <MapPin size={12} className="text-red-500" />
                        <span>Malaysia</span>
                    </div>

                    <div className="flex gap-4">
                        <a href="mailto:ahpin7762@gmail.com" target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl text-white bg-[#EA4335] shadow-lg shadow-red-500/20 border border-white/10 btn-premium hover:scale-105" title="Email">
                            <Mail size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/loh-jin-pin-a882a1360" target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl text-white bg-[#0077b5] shadow-lg shadow-blue-500/20 border border-white/10 btn-premium hover:scale-105" title="LinkedIn">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://github.com/Woshipin" target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl text-white bg-[#181717] dark:bg-[#0d1117] shadow-lg shadow-gray-900/30 border border-white/10 btn-premium hover:scale-105" title="GitHub">
                            <Github size={20} />
                        </a>
                    </div>

                    <a href="/Loh-Jin-Pin_Resume.pdf" download="Loh_Jin_Pin_Resume.pdf" className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#04befe] to-[#6253e1] text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all text-sm w-full max-w-[85%]">
                        <Download size={16} />
                        Download CV
                    </a>
                 </div>

                 <div className="w-full space-y-3 mt-auto">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5 flex items-center justify-center gap-2">
                         <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                         </span>
                         <span className="text-emerald-700 dark:text-emerald-400 font-bold text-xs tracking-wide">Available for Work</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col items-center p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                         <Code2 size={18} className="text-[#04befe] mb-1" />
                         <span className="text-sm font-black text-gray-900 dark:text-white">5+</span>
                         <span className="text-[10px] font-bold text-gray-500 uppercase">Projects</span>
                      </div>
                      <div className="flex flex-col items-center p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                         <Target size={18} className="text-[#6253e1] mb-1" />
                         <span className="text-sm font-black text-gray-900 dark:text-white">1 Year</span>
                         <span className="text-[10px] font-bold text-gray-500 uppercase">Experience</span>
                      </div>
                    </div>
                 </div>
            </motion.div>

            {/* 2. 新增的 AI Tools & Agents 卡片 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg flex-grow flex flex-col justify-center"
            >
              <h3 className="text-lg md:text-xl font-extrabold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
                <Bot className="w-6 h-6 text-fuchsia-500" /> AI Arsenal
              </h3>

              <div className="space-y-4">
                {/* AI Tools */}
                <div>
                  <h4 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                    <Cpu size={14} className="text-[#04befe]" /> AI Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {AI_TOOLS.map(tool => (
                      <span key={tool} className="px-2.5 py-1 text-xs font-bold rounded-lg bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-700/50 hover:bg-cyan-100 dark:hover:bg-cyan-900/50 transition-colors cursor-default">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Agents */}
                <div>
                  <h4 className="text-[11px] font-bold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                    <Target size={14} className="text-[#6253e1]" /> AI Agents
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {AI_AGENTS.map(agent => (
                      <span key={agent} className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors cursor-default">
                        {agent}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* 右侧：学历与技术栈 */}
          <div className="lg:col-span-8 flex flex-col gap-4 h-full">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 md:p-6 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg"
            >
              <h3 className="text-xl md:text-2xl font-extrabold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
                <GraduationCap className="w-6 h-6 text-[#6253e1]" /> Education Background
              </h3>
              
              <div className="border-l-2 border-[#6253e1]/30 pl-4 relative">
                <div className="absolute w-3 h-3 bg-[#6253e1] rounded-full -left-[7px] top-1.5 shadow-[0_0_10px_rgba(98,83,225,0.6)]"></div>
                
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-1">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Bachelor of Software Engineering</h4>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/40 px-2.5 py-1 rounded-md mt-1 md:mt-0">
                    06/03/2023 – 25/05/2025
                  </span>
                </div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Southern University College</div>
                
                <div className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/30 px-3 py-1 rounded-md border border-emerald-200 dark:border-emerald-800/50 mb-3">
                  🔥 GPA: 3.86 &nbsp;|&nbsp; CGPA: 3.50 <span className="font-medium opacity-80">(Last Semester 2024)</span>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                  Full-time Bachelor of Software Engineering. Courses include web-based development, software engineering, 
                  database systems, mobile application development, graduation project, software design, software quality, 
                  software testing, software process, software maintenance and evolution, software development, 
                  object-oriented programming, data structure and algorithm, and getting data to generate visual diagrams using Python.
                </p>
              </div>
            </motion.div>

            {/* 技术栈 Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 md:p-6 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg flex-grow"
            >
              <h3 className="text-xl md:text-2xl font-extrabold mb-5 flex items-center gap-2 text-slate-800 dark:text-white">
                <span className="text-2xl">🚀</span> Technical Skills
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                {SKILLS.map((skill, index) => (
                  <div key={index} className="bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                    <div className="flex justify-between mb-1.5 items-center">
                      <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{skill.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">{skill.category}</span>
                    </div>
                    <div className="h-2.5 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.05 }}
                        className="h-full rounded-full relative bg-gradient-to-r from-[#04befe] via-[#6253e1] to-[#04befe] animate-bg-shift overflow-hidden"
                      >
                         <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 下方三栏: Hobbies, Soft Skills, Languages */}
          
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
             className="lg:col-span-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg flex flex-col h-full"
          >
             <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">🎯 Hobbies</h3>
             <div className="grid grid-cols-2 gap-3 flex-grow">
               {HOBBIES.map((hobby, index) => (
                 <div key={index} className="flex flex-col items-center justify-center p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm text-center">
                   <div className={`p-2.5 ${hobby.color} rounded-xl text-white mb-2`}>{hobby.icon}</div>
                   <span className="font-bold text-xs text-gray-800 dark:text-gray-200">{hobby.name}</span>
                 </div>
               ))}
             </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
             className="lg:col-span-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg h-full"
          >
             <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
                <Lightbulb className="w-5 h-5 text-yellow-500" /> Soft Skills
             </h3>
             <div className="space-y-3">
               {SOFT_SKILLS.map((skill, index) => (
                 <div key={index} className="flex items-center p-3 bg-white/50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                    <div className={`p-2.5 ${skill.color} rounded-lg text-white shadow-sm flex-shrink-0`}>{skill.icon}</div>
                    <div className="ml-3">
                      <h4 className="font-bold text-sm text-gray-800 dark:text-white leading-tight">{skill.title}</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">{skill.description}</p>
                    </div>
                 </div>
               ))}
             </div>
          </motion.div>

          {/* LANGUAGES */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
             className="lg:col-span-4 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md p-5 rounded-3xl border border-gray-200 dark:border-slate-700 shadow-lg h-full"
          >
             <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800 dark:text-white">
                <Globe className="w-5 h-5 text-emerald-500" /> Languages
             </h3>
             <div className="space-y-4">
               {MY_LANGUAGES.map((lang, index) => (
                 <div key={index} className="bg-white/50 dark:bg-slate-900/50 p-3.5 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                   <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                         <div className="p-1.5 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-lg text-white">
                           {lang.icon}
                         </div>
                         <span className="font-bold text-sm dark:text-gray-200">{lang.name}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-bold">
                        {lang.level}
                      </span>
                   </div>
                   
                   <div className="h-1.5 w-full bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden relative">
                      <motion.div 
                        initial={{ width: 0 }} 
                        whileInView={{ width: `${lang.percentage}%` }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 1.2, delay: index * 0.1 }}
                        className="h-full rounded-full relative bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-400 animate-bg-shift overflow-hidden"
                      >
                         <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
                      </motion.div>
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