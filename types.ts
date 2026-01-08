
export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Remote' | 'Part-time';
  salary: string;
  category: string;
  description: string;
  postedAt: string;
  tags: string[];
}

export interface FilterState {
  search: string;
  location: string;
  type: string[];
  salaryRange: [number, number];
}

export enum AppView {
  Home = 'home',
  Jobs = 'jobs',
  Saved = 'saved'
}
