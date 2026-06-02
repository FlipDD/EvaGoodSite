import projectsData from '@/data/projects.json';
import type { Project } from '@/types/project';

export const projects: Project[] = projectsData.projects;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
