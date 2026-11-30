import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { ICourse } from '../../types';
import { useSelection } from '../../hooks/useSelection';
import { validateTitle } from '../../utils/validateTitle';
import { validateSeats } from '../../utils/validateSeats';
import { CourseCard } from '../CourseCard';

export function CourseGrid({ courseData }: { courseData: ICourse[] }) {
  const [courses, setCourses] = useState<ICourse[]>(courseData);
  const [title, setTitle] = useState<string>('');
  const [seats, setSeats] = useState<string>('');
  const [error, setError] = useState<string>('');
  const { selectedId, select, reset } = useSelection();

  const onSelect = (course: ICourse) => {
    setError('');

    if (selectedId === course.id) {
      setTitle('');
      setSeats('');
      reset();
      return;
    }

    select(course.id);
    setTitle(course.title);
    setSeats(String(course.seats));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateTitle(title)) {
      setError('Название не может быть пустым');
      return;
    }

    if (!validateSeats(seats)) {
      setError('Введите корректное число');
      return;
    }

    setError('');

    const newCourses = courses.map((course) => {
      if (course.id === selectedId) {
        return { ...course, title, seats: Number(seats) };
      }
      return course;
    });

    setCourses(newCourses);
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSeatsChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSeats(e.target.value);
  };

  return (
    <>
      <h2>Course Grid</h2>
      <div>
        {selectedId !== null && (
          <form onSubmit={handleSubmit}>
            <div>
              <label>
                Название курса
                <input type="text" value={title} onChange={handleTitleChange} />
              </label>
            </div>
            <div>
              <label>
                Количество мест
                <input
                  type="number"
                  value={seats}
                  onChange={handleSeatsChange}
                />
              </label>
            </div>
            <div>
              <button type="submit">Изменить</button>
              <div style={{ color: 'red' }}>{error}</div>
            </div>
          </form>
        )}
      </div>
      <div
        style={{
          padding: '16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
        }}
      >
        {courses.map((course) => (
          <CourseCard
            course={course}
            selectedId={selectedId}
            onSelect={onSelect}
            key={course.id}
          />
        ))}
      </div>
    </>
  );
}
