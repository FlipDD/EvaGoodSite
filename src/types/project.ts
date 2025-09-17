export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  featured: boolean;
  previewImages: string[];
}

export interface ProjectsData {
  projects: Project[];
}
