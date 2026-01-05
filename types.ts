import React from 'react';

export interface Project {
  id: number;
  title: string;
  image: string;
  techStack: string[];
  description: string;
}

export interface Milestone {
  id: number;
  date: string;
  title: string;
  role?: string;
  description: string;
  techStack: string[];
}

export interface Skill {
  name: string;
  percentage: number;
  category: 'Frontend' | 'Backend' | 'Language' | 'Database' | 'Styling';
}

export interface ContactInfo {
  type: string;
  value: string;
  link?: string;
  icon: React.ReactNode;
  color?: string;
}

export interface Hobby {
  name: string;
  icon: React.ReactNode;
  color: string;
}

export interface SoftSkill {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface Language {
  name: string;
  level: string;
  percentage: number;
  icon: React.ReactNode;
}