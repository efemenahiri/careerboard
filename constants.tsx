
import React from 'react';
import { Job } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: 'Linear',
    logo: 'https://picsum.photos/seed/linear/100/100',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$140k - $180k',
    category: 'Design',
    description: 'We are looking for a Senior Product Designer to help us build the future of software development tracking.',
    postedAt: '2h ago',
    tags: ['Product', 'UI/UX', 'SaaS']
  },
  {
    id: '2',
    title: 'Frontend Engineer (React)',
    company: 'Vercel',
    logo: 'https://picsum.photos/seed/vercel/100/100',
    location: 'New York, NY',
    type: 'Remote',
    salary: '$150k - $210k',
    category: 'Engineering',
    description: 'Join the team building the frontend cloud. Experience with Next.js and Tailwind is a must.',
    postedAt: '5h ago',
    tags: ['React', 'TypeScript', 'Next.js']
  },
  {
    id: '3',
    title: 'Marketing Manager',
    company: 'Stripe',
    logo: 'https://picsum.photos/seed/stripe/100/100',
    location: 'Dublin, IE',
    type: 'Full-time',
    salary: '$120k - $160k',
    category: 'Marketing',
    description: 'Help us tell the story of the internet economy to businesses around the world.',
    postedAt: '1d ago',
    tags: ['Growth', 'Brand', 'Fintech']
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'Anthropic',
    logo: 'https://picsum.photos/seed/anthropic/100/100',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$180k - $250k',
    category: 'AI/Data',
    description: 'Work on cutting-edge AI safety and alignment research. High impact role.',
    postedAt: '3d ago',
    tags: ['ML', 'Python', 'AI']
  },
  {
    id: '5',
    title: 'Customer Success Lead',
    company: 'Notion',
    logo: 'https://picsum.photos/seed/notion/100/100',
    location: 'London, UK',
    type: 'Remote',
    salary: '$90k - $130k',
    category: 'Support',
    description: 'Enable our largest enterprise customers to get the most out of Notion.',
    postedAt: '4d ago',
    tags: ['CS', 'Enterprise', 'Operations']
  },
  {
    id: '6',
    title: 'Backend Developer (Go)',
    company: 'Cloudflare',
    logo: 'https://picsum.photos/seed/cloudflare/100/100',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$160k - $200k',
    category: 'Engineering',
    description: 'Build high-performance distributed systems that power 20% of the internet.',
    postedAt: '1w ago',
    tags: ['Go', 'Distributed Systems', 'Rust']
  }
];

export const CATEGORIES = [
  'Design', 'Engineering', 'Marketing', 'AI/Data', 'Support', 'Product', 'Sales', 'Finance'
];

export const JOB_TYPES = ['Full-time', 'Contract', 'Remote', 'Part-time'];

export const Icons = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Location: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  Dollar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  Bookmark: ({ active }: { active?: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
  ),
  Filter: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
  ),
  Briefcase: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  )
};
