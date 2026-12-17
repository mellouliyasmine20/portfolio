import type { LucideIcon } from 'lucide-react'

export type ProjectCategory = 'Artificial Intelligence' | 'Machine Learning' | 'Deep Learning' | 'Data Science' | 'Computer Vision'
export interface Project {
  id: string; title: string; summary: string; categories: ProjectCategory[]; tech: string[]
  github: string; demo?: string; status?: string; icon: LucideIcon; gradient: string
  problem?: string; objectives?: string[]; methodology?: string[]; implementation?: string[]; results?: string[]
}
export type CertCategory = 'AI' | 'Machine Learning' | 'Data Science' | 'Computer Vision'
export interface Certificate {
  id: string; title: string; issuer: string; date?: string; image: string; category: CertCategory
  skills: string[]; verifyUrl?: string; credentialId?: string
}
export interface SkillGroup { title: string; icon: LucideIcon; skills: string[] }
export interface TimelineItem {
  id: string; kind: 'education' | 'training' | 'experience' | 'activity'
  period?: string; title: string; org: string; description?: string; journey?: boolean
}
