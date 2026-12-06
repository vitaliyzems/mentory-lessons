import type { CourseEdit, ICourse } from '../types';

export function applyEdit(course: ICourse, edit: CourseEdit): ICourse {
  return {
    ...course,
    ...edit,
  };
}
