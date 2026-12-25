export interface ProfileLink {
  label: string;
  href: string;
}

export interface WorkExperience {
  company: string;
  role: string;
  startDate: string;
  startLabel?: string;
  endDate?: string;
  endLabel?: string;
  city: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  name: string;
  whatItDoes: string;
  whatIBuilt: string;
  techUsed: string[];
  result: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Education {
  university: string;
  degree: string;
}

export interface Profile {
  firstName: string;
  surname: string;
  roles: string[];
  intro: string;
  links: ProfileLink[];
  experience: WorkExperience[];
  projects: Project[];
  education: Education[];
}

export const profile: Profile = {
  firstName: 'Divyansh',
  surname: '',
  roles: ['Full Stack Developer', 'AI/ML Developer'],
  intro: '',
  links: [],
  experience: [],
  projects: [],
  education: [],
};

export function getFullName(p: Profile): string {
  return [p.firstName, p.surname].filter(Boolean).join(' ');
}

export function getSortedExperience(items: WorkExperience[]): WorkExperience[] {
  return [...items].sort((a, b) => {
    const aOngoing = !a.endDate;
    const bOngoing = !b.endDate;
    if (aOngoing !== bOngoing) {
      return aOngoing ? -1 : 1;
    }
    if (a.endDate && b.endDate && a.endDate !== b.endDate) {
      return b.endDate.localeCompare(a.endDate);
    }
    return b.startDate.localeCompare(a.startDate);
  });
}

export function getKnowsAbout(projects: Project[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const project of projects) {
    for (const tech of project.techUsed) {
      const normalized = tech.trim();
      const key = normalized.toLowerCase();
      if (normalized && !seen.has(key)) {
        seen.add(key);
        result.push(normalized);
      }
    }
  }
  return result;
}
