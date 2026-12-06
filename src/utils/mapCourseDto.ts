import type { CourseDTO, CourseModel } from '../types';

export function mapCourseDtoToModel(dto: CourseDTO): CourseModel {
  return {
    id: dto.course_id,
    title: dto.course_title,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
  };
}
