import type { CourseCategory, ICourse, ValidationResult } from '../types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCourseCategory(value: unknown): value is CourseCategory {
  return value === 'frontend' || value === 'fullstack' || value === 'quality';
}

export function validateCourses(data: unknown): ValidationResult {
  if (!Array.isArray(data)) {
    return {
      success: false,
      error: {
        path: 'data',
        message: 'Data это не массив',
      },
    };
  }

  const validatedCourses: ICourse[] = [];

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    if (!isRecord(item)) {
      return {
        success: false,
        error: {
          path: `data[${i}]`,
          message: 'Элемент массива не является объектом',
        },
      };
    }

    const { id, title, category, seats, version } = item;

    if (typeof id !== 'string' || id.trim() === '') {
      return {
        success: false,
        error: {
          path: `data[${i}].id`,
          message: 'Неверный или отсутствующий идентификатор',
        },
      };
    }
    if (typeof title !== 'string' || title.trim() === '') {
      return {
        success: false,
        error: {
          path: `data[${i}].title`,
          message: 'Неверный или отсутствующий заголовок',
        },
      };
    }
    if (!isCourseCategory(category)) {
      return {
        success: false,
        error: {
          path: `data[${i}].category`,
          message: 'Неверная или отсутствующая категория',
        },
      };
    }
    if (
      typeof seats !== 'number' ||
      Number.isInteger(seats) === false ||
      seats < 0
    ) {
      return {
        success: false,
        error: {
          path: `data[${i}].seats`,
          message: 'Неверное или отсутствующее количество мест',
        },
      };
    }
    if (
      typeof version !== 'number' ||
      Number.isInteger(version) === false ||
      version < 1
    ) {
      return {
        success: false,
        error: {
          path: `data[${i}].version`,
          message: 'Неверная или отсутствующая версия',
        },
      };
    }

    validatedCourses.push({ id, title, category, seats, version });
  }

  return { success: true, data: validatedCourses };
}
