export interface ProblemItem {
  title: string;
  question: string;
  description: string;
}

export interface DayStep {
  time: string;
  description: string;
}

export interface PortalItem {
  id: string;
  audience: string;
  title: string;
  tagline: string;
  features: string[];
  image: { src: string; alt: string };
}
