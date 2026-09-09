import { TemplateConfig } from '../types/resume';

export const resumeTemplates: TemplateConfig[] = [
  {
    id: 'template-1',
    name: 'Modern Professional',
    description: 'A sleek, single-column design suited for software engineers and tech professionals.',
    badge: 'Popular',
    requiresProfilePic: false,
    maxSkills: 10,
    maxTools: 10,
    maxExperienceEntries: 4,
    maxEducationEntries: 4, // e.g. high school, college, graduation, masters
    summaryWordLimit: 45,
    // ~180 characters is roughly one to two lines at this template's font
    // size and column width — enough for a real achievement statement,
    // not enough for a wall of text.
    experienceDescriptionCharLimit: 180,
    experienceDescriptionMaxLines: 3,
    // Single-column layout flows onto a second page cleanly — no sidebar
    // to break or leave half-empty.
    supportsMultiPage: true,
    multiPageMaxExperienceEntries: 8,
    multiPageMaxEducationEntries: 6,
  },
  {
    id: 'template-2',
    name: 'Clean Minimalist',
    description: 'A elegant, bold header style designed for managers, marketers, and lead roles.',
    badge: 'New',
    requiresProfilePic: true,
    maxSkills: 10,
    // NOTE: Template2.tsx has no Tools section in its JSX yet, so this cap
    // has no visual effect until that section is added — flagged for
    // Claude/you to revisit rather than silently capping unused data.
    maxTools: 6,
    maxExperienceEntries: 3,
    maxEducationEntries: 3, // tighter than template-1: shares the same main
    // column with Experience, no dedicated sidebar space for it.
    summaryWordLimit: 40,
    experienceDescriptionCharLimit: 150,
    experienceDescriptionMaxLines: 2,
    // Sidebar layout doesn't split across pages cleanly — stays single-page.
    supportsMultiPage: false,
  },
];

// Helper function to easily grab a template's rules by its ID
export const getTemplateConfig = (id: string): TemplateConfig | undefined => {
  return resumeTemplates.find(template => template.id === id);
};