import React from 'react';
import { Project, Milestone, Skill, ContactInfo, Hobby, SoftSkill, Language } from './types';
import { Mail, Linkedin, MapPin, Phone, Github, Code, Music, Camera, Dribbble, Terminal, Users, Target, MessageCircle, Code2 } from 'lucide-react';

export const SKILLS: Skill[] = [
  { name: 'React', percentage: 70, category: 'Frontend' },
  { name: 'Next.js', percentage: 70, category: 'Frontend' },
  { name: 'Tailwind CSS', percentage: 70, category: 'Styling' },
  { name: 'TypeScript', percentage: 60, category: 'Language' },
  { name: 'Laravel', percentage: 85, category: 'Backend' },
  { name: 'PHP', percentage: 80, category: 'Language' },
  { name: 'MySQL / PostgreSQL', percentage: 70, category: 'Database' },
  { name: 'Java', percentage: 50, category: 'Language' },
  { name: 'Python', percentage: 50, category: 'Language' },
  { name: 'Dart', percentage: 70, category: 'Language' },
  { name: 'HTML', percentage: 80, category: 'Language' },
  { name: 'CSS', percentage: 80, category: 'Language' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Smart Online Recommendation Reservation System",
    image: "https://picsum.photos/800/600?random=1",
    techStack: ["Laravel", "HTML", "CSS", "Bootstrap", "jQuery", "PHP", "Gemini API", "MySQL", "PayPal", "Email"],
    description: "An intelligent reservation platform leveraging AI for personalized recommendations."
  },
  {
    id: 2,
    title: "Food Ordering System",
    image: "https://picsum.photos/800/600?random=2",
    techStack: ["Laravel", "Next.js", "PostgreSQL", "Gemini API", "Tailwind CSS", "Stripe", "PHP"],
    description: "A seamless food delivery application with real-time tracking and secure payments."
  },
  {
    id: 3,
    title: "Prawn Fishing Ordering System",
    image: "https://picsum.photos/800/600?random=3",
    techStack: ["Laravel", "React", "MySQL", "PHP"],
    description: "A specialized ordering system designed for recreational prawn fishing venues."
  },
  {
    id: 4,
    title: "CRM System",
    image: "https://picsum.photos/800/600?random=4",
    techStack: ["Laravel", "MySQL", "PHP", "Flutter", "WhatsApp API", "WhatsApp Webhook", "Email"],
    description: "Comprehensive customer relationship management with multi-channel integration."
  }
];

export const MILESTONES: Milestone[] = [
  {
    id: 1,
    date: "Oct 2022 - Jan 2023",
    title: "Diploma Internship",
    role: "IT Support & Developer",
    description: "Handled IT support and developed desktop applications.",
    techStack: ["Electron", "HTML", "CSS", "jQuery", "JavaScript", "MSSQL"]
  },
  {
    id: 2,
    date: "Mar 2025 - May 2025",
    title: "Degree Internship",
    role: "Full Stack Developer Intern",
    description: "Contributed to UI/Frontend/Backend development, debugging, and testing.",
    techStack: ["Laravel", "Next.js", "React", "MySQL", "PHP"]
  },
  {
    id: 3,
    date: "Oct 2025 - Dec 2025",
    title: "Freelance Project",
    role: "CRM System Developer",
    description: "Built a Dashboard System with WhatsApp integration for automated messaging.",
    techStack: ["Laravel", "Flutter", "MySQL", "WhatsApp API", "WhatsApp Webhook", "Email"]
  }
];

export const CONTACT_DETAILS: ContactInfo[] = [
  {
    type: "Email",
    value: "lohjinpin@gmail.com", 
    link: "ahpin7762@gmail.com",
    icon: <Mail className="w-6 h-6" />,
    color: "bg-gradient-to-br from-sky-400 to-blue-600"
  },
  {
    type: "LinkedIn",
    value: "Loh Jin Pin",
    link: "https://linkedin.com/in/lohjinpin", 
    icon: <Linkedin className="w-6 h-6" />,
    color: "bg-gradient-to-br from-blue-500 to-indigo-600"
  },
  {
    type: "WhatsApp (MY)",
    value: "+60 10-767 7090", 
    link: "https://wa.me/60107677090",
    icon: <Phone className="w-6 h-6" />,
    color: "bg-gradient-to-br from-green-400 to-emerald-600"
  },
  {
    type: "WhatsApp (SG)",
    value: "+65 8849 9530", 
    link: "https://wa.me/6588499530",
    icon: <Phone className="w-6 h-6" />,
    color: "bg-gradient-to-br from-emerald-400 to-teal-600"
  },
  {
    type: "GitHub",
    value: "github.com/LohJinPin",
    link: "https://github.com/dashboard",
    icon: <Github className="w-6 h-6" />,
    color: "bg-gradient-to-br from-slate-600 to-slate-800"
  },
  {
    type: "Location",
    value: "Malaysia",
    link: "#",
    icon: <MapPin className="w-6 h-6" />,
    color: "bg-gradient-to-br from-pink-500 to-rose-600"
  }
];

export const HOBBIES: Hobby[] = [
  { name: 'Coding Side Projects', icon: <Code2 size={24} />, color: 'bg-gradient-to-br from-blue-500 to-cyan-500' },
  { name: 'Music & Concerts', icon: <Music size={24} />, color: 'bg-gradient-to-br from-fuchsia-500 to-purple-600' },
  { name: 'Play Basketball', icon: <Dribbble size={24} />, color: 'bg-gradient-to-br from-red-500 to-orange-600' },
  { name: 'Photography', icon: <Camera size={24} />, color: 'bg-gradient-to-br from-orange-400 to-amber-500' },
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    title: 'Problem Solving',
    description: 'Debug & optimize complex issues',
    icon: <Code size={24} />,
    color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
  },
  {
    title: 'Team Collaboration',
    description: 'Work effectively in agile teams',
    icon: <Users size={24} />,
    color: 'bg-gradient-to-br from-fuchsia-500 to-pink-500'
  },
  {
    title: 'Attention to Detail',
    description: 'Deliver polished, bug-free code',
    icon: <Target size={24} />,
    color: 'bg-gradient-to-br from-emerald-400 to-teal-500'
  },
];

export const LANGUAGES: Language[] = [
  { name: 'Chinese', level: 'Native', percentage: 100, icon: <MessageCircle className="w-6 h-6" /> },
  { name: 'English', level: 'Professional', percentage: 90, icon: <MessageCircle className="w-6 h-6" /> },
  { name: 'Malay', level: 'Conversational', percentage: 70, icon: <MessageCircle className="w-6 h-6" /> },
];