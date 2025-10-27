export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
};

export type WorkExperienceItem = {
  id: string;
  company: string;
  title: string;
  start: string;
  end: string;
  description: string;
};

export type SkillItem = {
  id: string;
  name: string;
};

export type ResumeData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  summary: string;
  education: EducationItem[];
  experience: WorkExperienceItem[];
  skills: SkillItem[];
};
