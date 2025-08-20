export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: number;
  progress?: number;
  href: string;
}

export interface CourseSection {
  id: string;
  title: string;
  description: string;
  status: 'available' | 'coming-soon';
  href?: string;
}

export interface CourseContent {
  id: string;
  title: string;
  description: string;
  prerequisites: string[];
  learningApproach: string[];
  sections: CourseSection[];
}