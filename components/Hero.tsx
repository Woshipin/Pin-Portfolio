import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useAnimationFrame, PanInfo } from 'framer-motion';
import { Download, ArrowRight, Code2, Database, Cpu, Terminal, Palette, Cloud } from 'lucide-react';

// 1. 定义动画 CSS
const cssAnimations = `
  @keyframes animate1 {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  @keyframes animate2 {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100%); }
  }
  @keyframes animate3 {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }
  @keyframes animate4 {
    0% { transform: translateY(100%); }
    100% { transform: translateY(-100%); }
  }
`;

const Hero: React.FC = () => {
  return (
    // 修改点 1: 将 pt-20 改为 py-24 (上下都有较大的内边距)，解决移动端底部贴边问题
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden lg:pt-20 bg-slate-50 dark:bg-[#0b0f1a]">
      {/* 注入 Style */}
      <style>{cssAnimations}</style>

      {/* 背景光效 */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/20 blur-[100px] rounded-full"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-500/20 blur-[100px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          // 修改点 2: 确保在移动端 Text 是 Order-2 (在下方)，但在大屏是 Order-1 (在左侧)
          // 同时添加 pb-4 作为一个额外的安全间距
          className="z-10 order-2 lg:order-1 pb-4"
        >
          <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-gray-200/20 shadow-lg mb-6">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">👋 Welcome to my portfolio</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight text-gray-900 dark:text-white">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#04befe] to-[#6253e1] animate-pulse">
              Alex Johnson
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-600 dark:text-gray-300">
            Software Engineer
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
            Crafting modern web experiences using React, Next.js, and Laravel. 
            Solving real problems with end-to-end solutions.
          </p>
          
          {/* 
             ============================================
             BUTTONS with SNAKE BORDER ANIMATION
             ============================================
          */}
          {/* 修改点 3: 添加 mb-8 或 mb-12，强制在按钮下方留出空白，防止贴底 */}
          <div className="flex flex-row gap-4 w-full sm:w-auto mt-4 mb-8 lg:mb-0">
            
            {/* 1. View Projects */}
            <a 
              href="#projects" 
              className="relative overflow-hidden group flex-1 sm:flex-none justify-center px-4 md:px-8 py-3 text-sm md:text-base text-white rounded-xl font-medium shadow-lg transition-all flex items-center gap-2 hover:opacity-90 hover:-translate-y-0.5 whitespace-nowrap"
              style={{ background: 'linear-gradient(135deg, #6253e1, #04befe)' }}
            >
              <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent to-white animate-[animate1_2s_linear_infinite]" />
              <span className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent to-white animate-[animate2_2s_linear_infinite_1s]" />
              <span className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-transparent to-white animate-[animate3_2s_linear_infinite]" />
              <span className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-t from-transparent to-white animate-[animate4_2s_linear_infinite_1s]" />

              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* 2. Download CV */}
            <button className="relative overflow-hidden group flex-1 sm:flex-none justify-center px-4 md:px-8 py-3 text-sm md:text-base bg-white dark:bg-slate-800 text-gray-800 dark:text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 whitespace-nowrap">
               
              <span className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent to-[#6253e1] animate-[animate1_2s_linear_infinite]" />
              <span className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent to-[#6253e1] animate-[animate2_2s_linear_infinite_1s]" />
              <span className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-transparent to-[#6253e1] animate-[animate3_2s_linear_infinite]" />
              <span className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-t from-transparent to-[#6253e1] animate-[animate4_2s_linear_infinite_1s]" />

              Download CV
              <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            
          </div>
        </motion.div>

        {/* Right Side: Interactive 3D Cube */}
        <div className="relative h-[400px] md:h-[600px] flex items-center justify-center z-20 perspective-[1200px] order-1 lg:order-2 cursor-grab active:cursor-grabbing">
           <Cube3D />
           <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400 text-xs animate-pulse pointer-events-none select-none">
              Drag to rotate 360°
           </div>
        </div>
      </div>
    </section>
  );
};

// ==========================================
//  Cube Component (Unchanged)
// ==========================================

const Cube3D: React.FC = () => {
  const rotateX = useMotionValue(-15);
  const rotateY = useMotionValue(-15);
  const [isDragging, setIsDragging] = useState(false);
  
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  useAnimationFrame((time, delta) => {
    if (!isDragging) {
      rotateY.set(rotateY.get() + delta * 0.01);
      rotateX.set(rotateX.get() + delta * 0.005);
    }
  });

  const handlePan = (event: any, info: PanInfo) => {
    rotateY.set(rotateY.get() + info.delta.x * 0.3);
    rotateX.set(rotateX.get() - info.delta.y * 0.3);
  };

  return (
    <motion.div
      className="w-48 h-48 md:w-64 md:h-64 relative preserve-3d"
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transformStyle: "preserve-3d",
      }}
      onPan={handlePan}
      onPanStart={() => setIsDragging(true)}
      onPanEnd={() => setIsDragging(false)}
    >
      <CubeFace 
        translateZ={128} 
        color="border-[#04befe]/50 shadow-[#04befe]/20"
        bg="bg-[#04befe]/10"
        icon={<Code2 className="w-20 h-20 text-[#04befe] drop-shadow-[0_0_10px_rgba(4,190,254,0.8)]" />}
        label="Frontend"
      />
      <CubeFace 
        rotateY={180} 
        translateZ={128} 
        color="border-[#6253e1]/50 shadow-[#6253e1]/20"
        bg="bg-[#6253e1]/10"
        icon={<Database className="w-20 h-20 text-[#6253e1] drop-shadow-[0_0_10px_rgba(98,83,225,0.8)]" />}
        label="Backend"
      />
      <CubeFace 
        rotateY={90} 
        translateZ={128} 
        color="border-emerald-500/50 shadow-emerald-500/20"
        bg="bg-emerald-500/10"
        icon={<Terminal className="w-20 h-20 text-emerald-400 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]" />}
        label="Tools"
      />
      <CubeFace 
        rotateY={-90} 
        translateZ={128} 
        color="border-fuchsia-500/50 shadow-fuchsia-500/20"
        bg="bg-fuchsia-500/10"
        icon={<Palette className="w-20 h-20 text-fuchsia-400 drop-shadow-[0_0_10px_rgba(232,121,249,0.8)]" />}
        label="Design"
      />
      <CubeFace 
        rotateX={90} 
        translateZ={128} 
        color="border-blue-400/50 shadow-blue-400/20"
        bg="bg-blue-400/10"
        icon={<Cloud className="w-20 h-20 text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]" />}
        label="Cloud"
      />
      <CubeFace 
        rotateX={-90} 
        translateZ={128} 
        color="border-orange-500/50 shadow-orange-500/20"
        bg="bg-orange-500/10"
        icon={<Cpu className="w-20 h-20 text-orange-400 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" />}
        label="Code"
      />
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ transform: "translateZ(0)" }}>
        <div className="absolute w-40 h-40 bg-[#6253e1]/30 blur-[60px] rounded-full mix-blend-screen animate-pulse"></div>
        <motion.div 
           animate={{ rotateX: 360, rotateY: 180, rotateZ: 45 }}
           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
           className="absolute w-32 h-32 rounded-full border border-[#04befe]/30 border-dashed"
        ></motion.div>
         <motion.div 
           animate={{ rotateX: -360, rotateY: -90, rotateZ: -45 }}
           transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
           className="absolute w-28 h-28 rounded-full border border-[#6253e1]/30"
        ></motion.div>
        <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-white/20 to-transparent backdrop-blur-md shadow-inner border border-white/20 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#04befe] to-[#6253e1] blur-sm"></div>
            <div className="absolute w-full h-full rounded-full border-2 border-t-white/40 border-b-white/10 animate-spin-slow"></div>
        </div>
      </div>
    </motion.div>
  );
};

interface CubeFaceProps {
  rotateX?: number;
  rotateY?: number;
  translateZ: number;
  color: string;
  bg: string;
  icon: React.ReactNode;
  label?: string;
}

const CubeFace: React.FC<CubeFaceProps> = ({ rotateX = 0, rotateY = 0, translateZ, color, bg, icon, label }) => {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 backdrop-blur-md transition-all duration-300 ${color} ${bg} shadow-[0_0_30px_rgba(0,0,0,0.1)]`}
      style={{
        transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
        backfaceVisibility: 'visible',
      }}
    >
      <div className="transform translate-z-10 transition-transform duration-500 hover:scale-110">
        {icon}
      </div>
      {label && (
        <span className="mt-4 text-sm font-bold uppercase tracking-widest text-white/80 drop-shadow-md">
          {label}
        </span>
      )}
    </div>
  );
};

export default Hero;