import { useQuery } from '@tanstack/react-query'
import api from '../lib/api'

export interface Project {
  id: number
  title: string
  description: string
  thumbnail: string | null
  techStack: string[]
  githubUrl: string | null
  liveUrl: string | null
  featured: boolean
  sortOrder: number
  createdAt: string
}

export function useProjects() {
  return useQuery<{ data: Project[]; total: number }>({
    queryKey: ['projects'],
    queryFn: () => api.get('/projects').then((r) => r.data),
  })
}

// ──────────────────────────────────────────────────────────────────

export interface Skill {
  id: number
  name: string
  category: string
  proficiency: number
  iconUrl: string | null
  sortOrder: number
}

export function useSkills() {
  return useQuery<{ data: Record<string, Skill[]>; total: number }>({
    queryKey: ['skills'],
    queryFn: () => api.get('/skills').then((r) => r.data),
  })
}

// ──────────────────────────────────────────────────────────────────

export interface Experience {
  id: number
  company: string
  role: string
  startDate: string
  endDate: string | null
  description: string[]
  companyUrl: string | null
  sortOrder: number
}

export function useExperience() {
  return useQuery<{ data: Experience[]; total: number }>({
    queryKey: ['experience'],
    queryFn: () => api.get('/experience').then((r) => r.data),
  })
}
