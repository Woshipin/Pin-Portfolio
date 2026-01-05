
import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT_DETAILS } from '../constants';
import { Send, MessageCircle, Linkedin, Download, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-glow-flow mb-6">
            Get In Touch
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            I am currently available for immediate Full-Time Web Developer/Software Engineer positions. 
            Send me an email and I look forward to discussing your team's needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Contact Information Card */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-900 dark:text-white">
              <span className="text-3xl">📬</span> Contact Information
            </h3>
            
            <div className="space-y-4">
              {CONTACT_DETAILS.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.link}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    flex items-center p-4 bg-white dark:bg-[#0f1623] rounded-2xl border border-gray-100 dark:border-slate-800 
                    hover:border-violet-500/50 transition-all duration-500 ease-out group cursor-pointer shadow-sm hover:shadow-2xl
                    hover:-translate-y-2 hover:scale-[1.02]
                    ${index % 2 === 0 ? 'hover:rotate-1 hover:translate-x-1' : 'hover:-rotate-1 hover:-translate-x-1'}
                  `}
                >
                  {/* Icon Box */}
                  <div className={`
                    w-12 h-12 flex items-center justify-center rounded-xl text-white shadow-lg 
                    ${contact.color || 'bg-violet-500'} 
                    transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]
                  `}>
                    {contact.icon}
                  </div>
                  
                  {/* Text */}
                  <div className="ml-5 overflow-hidden">
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-0.5">{contact.type}</div>
                    <div className="font-bold text-gray-900 dark:text-gray-100 truncate pr-4 text-base md:text-lg">
                      {contact.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Action Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-2xl flex flex-col items-center text-center relative overflow-hidden"
          >
            {/* Glowing Icon Top */}
            <div className="relative mb-8 group">
              <div className="absolute inset-0 bg-violet-500/30 blur-xl rounded-full animate-pulse"></div>
              <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl relative z-10 group-hover:rotate-12 transition-transform duration-500 border border-white/10">
                <Send className="w-9 h-9 text-white transform -rotate-12 group-hover:rotate-0 transition-transform" />
              </div>
            </div>
            
            <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Let's Work Together</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-md leading-relaxed">
              I'm actively seeking web development opportunities in Singapore. Whether it's an internship, freelance project, or full-time role, I'd love to hear from you!
            </p>

            <div className="w-full space-y-4">
              {/* Email Button */}
              <a 
                href="mailto:lohjinpin@gmail.com" 
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-violet-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Mail className="w-5 h-5" />
                Send me an email
              </a>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/60123456789" 
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 bg-[#00b140] hover:bg-[#00a039] text-white rounded-xl font-bold shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>

              {/* LinkedIn Button */}
              <a 
                href="https://linkedin.com/in/lohjinpin" 
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 bg-transparent dark:bg-slate-900/50 border border-gray-300 dark:border-slate-700 text-gray-800 dark:text-white rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3"
              >
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </a>

               {/* Download CV Button */}
               <button className="w-full py-4 bg-transparent dark:bg-slate-900/50 border border-gray-300 dark:border-slate-700 text-gray-800 dark:text-white rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                <Download className="w-5 h-5" />
                Download CV
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
