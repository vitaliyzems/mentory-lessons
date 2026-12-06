export type FixtureName = 'valid' | 'invalid' | 'empty';

export type CourseCategory = 'frontend' | 'fullstack' | 'quality';

export interface ValidationError {
  path: string;
  message: string;
}

export type ValidationResult =
  | { success: true; data: ICourse[] }
  | { success: false; error: ValidationError };

export interface CourseDTO {
  course_id: string;
  course_title: string;
  seats_available: number;
}

export interface CourseModel {
  id: string;
  title: string;
  seats: number;
  available: boolean;
}

export interface ICourse {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

export type CoursePreview = Pick<ICourse, 'id' | 'title'>;

export type CourseEdit = Partial<Pick<ICourse, 'title' | 'seats'>> & {
  id?: never;
  category?: never;
  version?: never;
};

export interface CourseCardProps {
  course: ICourse;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export interface IUseSelection {
  selectedId: string | null;
  select: (id: string) => void;
  reset: () => void;
}
