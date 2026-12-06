import { useState } from 'react';
import type {
  CourseEditFormProps,
  CourseFormDraft,
  CourseFormErrors,
} from './types';
import type { ICourse } from '../../types';

export function CourseEditForm({
  course,
  onSubmit,
  onCancel,
}: CourseEditFormProps) {
  const [draft, setDraft] = useState<CourseFormDraft>({
    title: course.title,
    seats: String(course.seats),
  });
  const [errors, setErrors] = useState<CourseFormErrors>({});

  const handleChange = (field: keyof CourseFormDraft, value: string) => {
    setDraft((prevDraft) => ({
      ...prevDraft,
      [field]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: undefined,
    }));
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: CourseFormErrors = {};

    const title = draft.title.trim();

    if (!title) {
      newErrors.title = 'Заголовок не может быть пустым';
    } else if (title.length > 80) {
      newErrors.title = 'Заголовок не может быть длиннее 80 символов';
    }

    if (!draft.seats.trim()) {
      newErrors.seats = 'Количество мест не может быть пустым';
    } else {
      const seatsNumber = Number(draft.seats);

      if (
        !Number.isFinite(seatsNumber) ||
        seatsNumber < 0 ||
        !Number.isInteger(seatsNumber)
      ) {
        newErrors.seats =
          'Количество мест должно быть неотрицательным целым числом';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const updatedCourse: ICourse = {
      ...course,
      title,
      seats: Number(draft.seats),
    };

    onSubmit(updatedCourse);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          value={draft.title}
          onChange={(e) => handleChange('title', e.target.value)}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>
      <div>
        <label htmlFor="seats">Seats:</label>
        <input
          type="number"
          id="seats"
          value={draft.seats}
          onChange={(e) => handleChange('seats', e.target.value)}
        />
        {errors.seats && <span className="error">{errors.seats}</span>}
      </div>
      <button type="submit">Сохранить</button>
      <button type="button" onClick={onCancel}>
        Отменить
      </button>
    </form>
  );
}
