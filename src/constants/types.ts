import { ReactNode } from "react";

export interface ProjectItemProps {
  id:string;
  type: "work" | "personal";
  timeline: string;
  image: string;
  name: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
}
export interface ProjectData {
  id:string;
  type: "work" | "personal";
  timeline: string;
  image: string;
  extraImage?: string[];
  name: string;
  description: string;
  article:string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  mobileApp?: boolean;
}

export type SkillTuple = [string, number, ReactNode];

export type SkillArray = Record<string, SkillTuple[]>;

export interface StatProps {
  title: string;
  value: string;
}

export interface SocialLinkProps {
  icon: React.ReactNode;
  label: string;
  url: string;
  username: string;
}