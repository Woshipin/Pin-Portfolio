import React from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, Linkedin, Download, Mail, Github } from 'lucide-react';

// 配置专属品牌颜色
const CONTACT_INFO = [
  { 
    type: 'Email', 
    value: 'ahpin7762@gmail.com', 
    icon: <Mail size={18} />, 
    link: 'mailto:ahpin7762@gmail.com',
    color: 'bg-gradient-to-br from-blue-500 to-violet-500 shadow-blue-500/30'
  },
  { 
    type: 'WhatsApp (Malaysia)', 
    value: '+60 10-7677090', 
    icon: <MessageCircle size={18} />, 
    link: 'https://wa.me/60107677090',
    color: 'bg-[#25D366] shadow-[#25D366]/30'
  },
  { 
    type: 'WhatsApp (Singapore)', 
    value: '+65 88499530', 
    icon: <MessageCircle size={18} />, 
    link: 'https://wa.me/6588499530',
    color: 'bg-[#25D366] shadow-[#25D366]/30'
  },
  { 
    type: 'LinkedIn', 
    value: 'loh-jin-pin-a882a...', 
    icon: <Linkedin size={18} />, 
    link: 'https://www.linkedin.com/in/loh-jin-pin-a882a1360',
    color: 'bg-[#0077B5] shadow-[#0077B5]/30'
  },
  { 
    type: 'GitHub', 
    value: 'Woshipin', 
    icon: <Github size={18} />, 
    link: 'https://github.com/Woshipin',
    color: 'bg-slate-700 shadow-slate-700/30'
  }
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-12 md:py-16 min-h-screen flex items-center justify-center relative bg-[#0F172A]">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-wide">
            Get In Touch
          </h2>
          <p className="text-slate-400 text-sm md:text-[15px] max-w-2xl mx-auto leading-relaxed">
            I am currently available for immediate Full-Time Web Developer / Software Engineer positions. 
            Feel free to reach out via email or WhatsApp to discuss your team's needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          
          {/* 左侧：多色 Icon 联系方式卡片 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/80 backdrop-blur-sm p-5 md:p-6 rounded-2xl border border-slate-700 shadow-lg"
          >
            <h3 className="text-lg md:text-xl font-bold mb-5 flex items-center gap-2 text-white">
              <span className="text-2xl">📬</span> Contact Information
            </h3>
            
            <div className="space-y-3">
              {CONTACT_INFO.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.link}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  // 保留了原版卡片的 hover 轻微上浮动画 (hover:-translate-y-1 hover:scale-[1.01])
                  className="flex items-center p-3 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-slate-500 hover:bg-slate-800 transition-all duration-300 ease-out group cursor-pointer hover:-translate-y-1 hover:scale-[1.01] shadow-sm hover:shadow-lg"
                >
                  {/* 【核心修复】：恢复了你原版的 360度旋转动画 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg] */}
                  <div className={`w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-xl text-white shadow-md ${contact.color} transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]`}>
                    {contact.icon}
                  </div>
                  
                  <div className="ml-4 overflow-hidden">
                    <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider mb-0.5">{contact.type}</div>
                    <div className="font-semibold text-slate-200 text-sm truncate">
                      {contact.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* 右侧：操作卡片 */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/80 backdrop-blur-sm p-5 md:p-6 rounded-2xl border border-slate-700 shadow-lg flex flex-col items-center text-center relative overflow-hidden"
          >
            {/* 顶部发光 Icon */}
            <div className="relative mb-5 group mt-2">
              <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full animate-pulse"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)] relative z-10 transform group-hover:rotate-12 transition-transform duration-300">
                <Send className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <h3 className="text-xl md:text-2xl font-bold mb-3 text-white">Let's Work Together</h3>
            <p className="text-slate-400 text-[13px] md:text-sm mb-6 max-w-[90%] leading-relaxed">
              I'm actively seeking web development opportunities in Malaysia and Singapore. Whether it's a full-time role or freelance project, I'd love to hear from you!
            </p>

            <div className="w-full space-y-3.5">
              
              {/* 1. Email Button */}
              <a 
                href="mailto:ahpin7762@gmail.com" 
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-400 hover:to-violet-400 text-white rounded-xl font-semibold shadow-md transition-all duration-300 flex items-center justify-center gap-2 text-sm hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
                Send me an email
              </a>

              {/* 2. WhatsApp Button */}
              <a 
                href="https://wa.me/60107677090" 
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-semibold shadow-md transition-all duration-300 flex items-center justify-center gap-2 text-sm hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              {/* 3. LinkedIn Button (Hero Section 动画) */}
              <a 
                href="https://www.linkedin.com/in/loh-jin-pin-a882a1360" 
                target="_blank"
                rel="noreferrer"
                className="relative inline-flex overflow-hidden group w-full rounded-xl p-[1px] transition-transform hover:-translate-y-0.5"
              >
                <span 
                  className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] opacity-100" 
                  style={{ backgroundImage: 'conic-gradient(from 0deg, transparent 0% 35%, #0077B5 50%, transparent 50% 85%, #60a5fa 100%)' }}
                />
                <div className="relative inline-flex h-full w-full items-center justify-center rounded-[11px] bg-slate-900 hover:bg-slate-800 py-3 text-sm font-semibold text-white gap-2 transition-colors">
                  <Linkedin className="w-4 h-4 text-[#0077B5]" />
                  Connect on LinkedIn
                </div>
              </a>

              {/* 4. Download CV Button (Hero Section 动画) */}
              <a 
                href="/Loh-Jin-Pin_Resume.pdf" 
                download="Loh_Jin_Pin_Resume.pdf"
                className="relative inline-flex overflow-hidden group w-full rounded-xl p-[1px] transition-transform hover:-translate-y-0.5"
              >
                <span 
                  className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] opacity-100" 
                  style={{ backgroundImage: 'conic-gradient(from 0deg, transparent 0% 35%, #3b82f6 50%, transparent 50% 85%, #8b5cf6 100%)' }}
                />
                <div className="relative inline-flex h-full w-full items-center justify-center rounded-[11px] bg-slate-900 hover:bg-slate-800 py-3 text-sm font-semibold text-white gap-2 transition-colors">
                  <Download className="w-4 h-4 text-violet-400 group-hover:translate-y-1 transition-transform duration-300" />
                  Download CV
                </div>
              </a>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;