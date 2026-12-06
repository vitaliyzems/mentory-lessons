import type { ICourse } from '../../types';

export interface CourseFormDraft {
  title: string;
  seats: string;
}

export interface CourseFormErrors {
  title?: string;
  seats?: string;
}

export interface CourseEditFormProps {
  course: ICourse;
  onSubmit: (updatedCourse: ICourse) => void;
  onCancel: () => void;
}
