import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useAnimationFrame, PanInfo, Variants } from 'framer-motion';
import { Download, ArrowRight, Code2, Database, Layers, Bot, Cloud, TerminalSquare } from 'lucide-react';

const Hero: React.FC = () => {
  const name = "Loh Jin Pin";

  // --- 控制名字动画循环的 State ---
  const [nameKey, setNameKey] = useState(0);

  useEffect(() => {
    // 每 6.5 秒重置一次动画 (打字动画大约需 1.5 秒 + 等待 5 秒)
    const interval = setInterval(() => {
      setNameKey(prev => prev + 1);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", damping: 12, stiffness: 200 }
    },
  };

  return (
    // 移除 min-h-screen，大幅度缩小上下 padding (pt-24 pb-12)，让版面更紧凑
    <section id="home" className="flex items-center justify-center relative overflow-hidden pt-24 pb-12 lg:pt-28 lg:pb-20 bg-slate-50 dark:bg-[#0b0f1a] transition-colors duration-500 font-sans">
      
      {/* 背景动态光效 */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#04befe]/15 blur-[120px] rounded-full"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#6253e1]/15 blur-[120px] rounded-full"></div>
      </div>

      {/* 缩小 Grid gap (gap-12 -> gap-8) 拉近左右距离 */}
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        
        {/* 左侧文字内容区 */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 order-2 lg:order-1 flex flex-col items-start"
        >
          {/* Welcome Badge (减小 mb-8 为 mb-4) */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm mb-4 transition-colors">
            <span className="text-sm font-bold tracking-wide text-slate-700 dark:text-gray-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#04befe] animate-ping"></span>
              Welcome to my portfolio
            </span>
          </div>
          
          {/* 名字：绑定 nameKey 实现循环，改为单一颜色 #04befe，减小 mb */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-2 leading-tight text-slate-900 dark:text-white tracking-tight">
            Hi, I'm <br />
            <motion.span 
              key={nameKey} // Key 变化时会自动重新播放动画
              className="inline-block text-[#04befe] pb-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {name.split("").map((char, index) => (
                <motion.span key={`${char}-${index}`} variants={letterVariants} className="inline-block">
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>
          
          {/* 减小 mb */}
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-700 dark:text-slate-300">
            Software Engineer
          </h2>
          
          {/* 减小 mb */}
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-6 max-w-lg leading-relaxed font-medium">
            Crafting modern web experiences using React, Next.js, and Laravel. 
            Solving real problems with end-to-end solutions.
          </p>
          
          {/* 按钮组 */}
          <div className="flex flex-row gap-5 w-full sm:w-auto mt-2">
            
            {/* 按钮 1 */}
            <a href="#projects" className="relative inline-flex overflow-hidden group flex-1 sm:flex-none rounded-xl p-[2px] shadow-lg transition-transform hover:-translate-y-1">
              <span 
                className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] opacity-70" 
                style={{ backgroundImage: 'conic-gradient(from 0deg, transparent 0% 35%, white 50%, transparent 50% 85%, white 100%)' }}
              />
              <div 
                className="relative inline-flex h-full w-full items-center justify-center rounded-[10px] px-7 py-3.5 text-base font-bold text-white whitespace-nowrap gap-2" 
                style={{ background: 'linear-gradient(135deg, #6253e1, #04befe)' }}
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            {/* 按钮 2 */}
            <a href="/Loh-Jin-Pin_Resume.pdf" download="Loh_Jin_Pin_Resume.pdf" className="relative inline-flex overflow-hidden group flex-1 sm:flex-none rounded-xl p-[2px] shadow-md transition-transform hover:-translate-y-1">
              <span 
                className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] opacity-100" 
                style={{ backgroundImage: 'conic-gradient(from 0deg, transparent 0% 35%, #6253e1 50%, transparent 50% 85%, #04befe 100%)' }}
              />
              <div className="relative inline-flex h-full w-full items-center justify-center rounded-[10px] bg-white dark:bg-slate-900 px-7 py-3.5 text-base font-bold text-slate-800 dark:text-white whitespace-nowrap gap-2 transition-colors">
                Download CV
                <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform text-[#6253e1] dark:text-[#04befe]" />
              </div>
            </a>

          </div>
        </motion.div>

        {/* 右侧：交互 3D 魔方 (高度压缩一点，避免占用太多上下空间) */}
        <div className="relative h-[350px] md:h-[500px] flex items-center justify-center z-20 perspective-[1200px] order-1 lg:order-2 cursor-grab active:cursor-grabbing">
           <Cube3D />
           {/* 强制文字居中：加入 w-max 保证不换行折叠 */}
           {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-max text-slate-400 dark:text-slate-500 text-xs md:text-sm font-bold animate-bounce pointer-events-none select-none flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#04befe]"></span>
              Drag to rotate 360°
           </div> */}
        </div>
      </div>
    </section>
  );
};

// --- 3D 魔方组件 (无需修改，保持上一步修复好移动端的版本) ---
const Cube3D: React.FC = () => {
  const rotateX = useMotionValue(-15);
  const rotateY = useMotionValue(20);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false); 
  
  const springConfig = { damping: 25, stiffness: 100, mass: 1 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  useAnimationFrame((time, delta) => {
    if (!isDragging && !isHovered) {
      rotateY.set(rotateY.get() + delta * 0.012);
      rotateX.set(rotateX.get() + delta * 0.006);
    }
  });

  const handlePan = (event: any, info: PanInfo) => {
    rotateY.set(rotateY.get() + info.delta.x * 0.4);
    rotateX.set(rotateX.get() - info.delta.y * 0.4);
  };

  return (
    <motion.div
      className="w-64 h-64 relative preserve-3d scale-75 md:scale-100"
      style={{ rotateX: rotateXSpring, rotateY: rotateYSpring, transformStyle: "preserve-3d" }}
      onPan={handlePan}
      onPanStart={() => setIsDragging(true)}
      onPanEnd={() => setIsDragging(false)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CubeFace translateZ={128} color="border-[#04befe]/60 shadow-[#04befe]/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<Code2 className="w-20 h-20 text-[#04befe]" />} label="Frontend" subLabel="React & Next.js" />
      <CubeFace rotateY={180} translateZ={128} color="border-[#6253e1]/60 shadow-[#6253e1]/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<TerminalSquare className="w-20 h-20 text-[#6253e1]" />} label="Backend" subLabel="Laravel (PHP)" />
      <CubeFace rotateY={90} translateZ={128} color="border-emerald-500/60 shadow-emerald-500/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<Database className="w-20 h-20 text-emerald-500" />} label="Database" subLabel="MySQL & SQL" />
      <CubeFace rotateY={-90} translateZ={128} color="border-indigo-500/60 shadow-indigo-500/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<Layers className="w-20 h-20 text-indigo-500" />} label="Full Stack" subLabel="Clean Code" />
      <CubeFace rotateX={90} translateZ={128} color="border-cyan-500/60 shadow-cyan-500/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<Cloud className="w-20 h-20 text-cyan-500" />} label="Cloud" subLabel="Deployment" />
      <CubeFace rotateX={-90} translateZ={128} color="border-fuchsia-500/60 shadow-fuchsia-500/20" bg="bg-white/95 dark:bg-[#0f172a]/95" icon={<Bot className="w-20 h-20 text-fuchsia-500" />} label="AI Agent" subLabel="Claude & Trae" />
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ transform: "translateZ(0)" }}>
        <div className="absolute w-32 h-32 bg-[#6253e1]/30 blur-[60px] rounded-full mix-blend-screen animate-pulse"></div>
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#04befe] to-[#6253e1] shadow-[0_0_30px_rgba(4,190,254,0.6)] border border-white/30 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 animate-spin-slow"></div>
        </div>
      </div>
    </motion.div>
  );
};

interface CubeFaceProps {
  rotateX?: number; rotateY?: number; translateZ: number; color: string; bg: string; icon: React.ReactNode; label?: string; subLabel?: string;
}

const CubeFace: React.FC<CubeFaceProps> = ({ rotateX = 0, rotateY = 0, translateZ, color, bg, icon, label, subLabel }) => {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-2 backdrop-blur-md transition-all duration-500 ${color} ${bg} shadow-2xl group`}
      style={{ transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)` }}
    >
      <div className="transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2">
        {icon}
      </div>
      {label && <span className="mt-4 text-xl font-black tracking-tight text-slate-800 dark:text-white">{label}</span>}
      {subLabel && <span className="mt-2 text-xs font-bold text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">{subLabel}</span>}
    </div>
  );
};

export default Hero;