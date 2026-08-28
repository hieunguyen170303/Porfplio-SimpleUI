export interface Project {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  thumbnail_url: string | null;
  tech_stack: string[];
  role: string | null;
  github_url: string | null;
  demo_url: string | null;
  featured: boolean;
  display_order: number;
  created_at: string;
}
