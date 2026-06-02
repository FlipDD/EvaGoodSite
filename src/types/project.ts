export interface Project {
  id: number;
  slug: string;
  title: string;
  /** Shown on the design grid hover card (e.g. "WEBSITE") */
  type: string;
  category: string;
  year: string;
  /** Grid thumbnail — path under /public */
  image: string;
  description?: string;
  previewImages?: string[];
}

export interface ProjectsData {
  projects: Project[];
}
