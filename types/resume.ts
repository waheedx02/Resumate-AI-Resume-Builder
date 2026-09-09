// 1. Template Configuration
export interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  badge?: string;

  // ---- Capability contract -------------------------------------------
  // Anything a builder step or a template needs to know about the chosen
  // template goes here, not hardcoded into a component. Steps read these
  // to decide what to show/require; templates can read them too if they
  // ever need to defensively enforce a limit themselves.
  requiresProfilePic: boolean;
  maxSkills: number;
  maxTools: number;
  maxExperienceEntries: number; // the "comfortable, stays on one page" count
  maxEducationEntries: number; // same idea, for education entries
  summaryWordLimit: number;
  // Character limit (not word count) for an experience bullet's text,
  // plus a separate cap on how many newline-separated bullet lines a
  // description can have. Word count alone doesn't stop someone from
  // entering many short garbage lines — line count is what actually
  // drives rendered height.
  experienceDescriptionCharLimit: number;
  experienceDescriptionMaxLines: number;

  // Whether this layout degrades gracefully onto a second A4 page (e.g. a
  // single-column layout) vs. one that would look broken multi-page (e.g.
  // a sidebar layout that can't split cleanly). Gates whether exceeding
  // maxExperienceEntries/maxEducationEntries just warns the user or
  // hard-blocks them.
  supportsMultiPage: boolean;
  // Absolute ceilings once in multi-page mode. Only meaningful when
  // supportsMultiPage is true — omit for single-page-only templates.
  multiPageMaxExperienceEntries?: number;
  multiPageMaxEducationEntries?: number;
}

// 2. Personal Information
export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string; // e.g. "Product Designer" — headline shown under the name
  email: string;
  mobile: string;
  linkedin: string; // We'll handle the empty string check in the UI
  profilePicUrl?: string; // Optional because not all templates need it
}

// 3. Work Experience
export interface Experience {
  id: string; // Crucial for React keys when rendering lists
  role: string; // Job title for this position, e.g. "Senior Product Designer"
  company: string; // Renamed from companyName to match usage across the app
  startDate: string;
  endDate: string;
  description: string; // This is where we'll enforce the char/line limits in the UI
}

// 4. Education
export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
}

// 5. The Core Resume Data Object
export interface ResumeData {
  templateId: string;
  personalInfo: PersonalInfo;
  summary: string; // AI generated — renamed from professionalSummary
  experience: Experience[];
  // Total experience level, e.g. "Fresher" or "3-5 years" — feeds the AI
  // summary prompt so it reflects actual seniority. Separate from
  // per-entry Experience dates since a fresher may still have internships.
  experienceLevel: string;
  education: Education[];
  skills: string[];
  languages: string[];
  tools: string[];
}

// 6. Zustand Store Definition (State + Actions)
export interface ResumeStore {
  resumeData: ResumeData;

  // Actions
  setTemplateId: (id: string) => void;
  updatePersonalInfo: (data: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;

  // Experience Array Actions
  addExperience: (experience: Experience) => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  updateExperienceLevel: (level: string) => void;

  // Education Array Actions
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  // Array Actions for Skills, Languages, Tools
  updateSkills: (skills: string[]) => void;
  updateLanguages: (languages: string[]) => void;
  updateTools: (tools: string[]) => void;
}