import { create } from 'zustand';
import { persist } from 'zustand/middleware';
// Adjust the import path if your types folder is located elsewhere
import { ResumeStore, ResumeData } from '../types/resume';

// Define the initial empty state outside the store for cleaner code
const initialResumeData: ResumeData = {
  templateId: '',
  personalInfo: {
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    mobile: '',
    linkedin: '',
    profilePicUrl: '',
  },
  summary: '',
  experience: [],
  experienceLevel: '',
  education: [],
  skills: [],
  languages: ['English'], // Sensible default — most users can build from here
  tools: [],
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resumeData: initialResumeData,

      // --- Template Actions ---
      setTemplateId: (id) =>
        set((state) => ({
          resumeData: { ...state.resumeData, templateId: id },
        })),

      // --- Personal Info Actions ---
      updatePersonalInfo: (data) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...data },
          },
        })),

      updateSummary: (summary) =>
        set((state) => ({
          resumeData: { ...state.resumeData, summary },
        })),

      // --- Experience Array Actions ---
      addExperience: (experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: [...state.resumeData.experience, experience],
          },
        })),

      updateExperience: (id, updatedExp) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.map((exp) =>
              exp.id === id ? { ...exp, ...updatedExp } : exp
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            experience: state.resumeData.experience.filter((exp) => exp.id !== id),
          },
        })),

      updateExperienceLevel: (level) =>
        set((state) => ({
          resumeData: { ...state.resumeData, experienceLevel: level },
        })),

      // --- Education Array Actions ---
      addEducation: (education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [...state.resumeData.education, education],
          },
        })),

      updateEducation: (id, updatedEdu) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((edu) =>
              edu.id === id ? { ...edu, ...updatedEdu } : edu
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((edu) => edu.id !== id),
          },
        })),

      // --- Simple Array Actions ---
      updateSkills: (skills) =>
        set((state) => ({
          resumeData: { ...state.resumeData, skills },
        })),

      updateLanguages: (languages) =>
        set((state) => ({
          resumeData: { ...state.resumeData, languages },
        })),

      updateTools: (tools) =>
        set((state) => ({
          resumeData: { ...state.resumeData, tools },
        })),
    }),
    {
      name: 'resume-builder-storage', // This is the key used in localStorage

      // Bump this whenever ResumeData's shape changes in a way that old
      // localStorage saves can't safely fill gaps for on their own.
      version: 1,

      // Zustand's default merge only shallow-merges top-level store keys —
      // since `resumeData` is itself one key, an older save missing a
      // field (e.g. `education`, added after some users already had data
      // persisted) would replace the whole object and leave that field
      // undefined instead of falling back to initialResumeData. This
      // merge backfills anything missing at both the resumeData level and
      // the personalInfo level, so new fields always have a safe default.
      merge: (persistedState, currentState) => {
        const persisted = (persistedState as Partial<ResumeStore> | null) ?? {};
        const persistedResumeData = persisted.resumeData ?? ({} as Partial<ResumeData>);

        return {
          ...currentState,
          ...persisted,
          resumeData: {
            ...currentState.resumeData,
            ...persistedResumeData,
            personalInfo: {
              ...currentState.resumeData.personalInfo,
              ...(persistedResumeData.personalInfo ?? {}),
            },
          },
        };
      },
    }
  )
);