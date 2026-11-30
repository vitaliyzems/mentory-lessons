import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { ICourse } from './types';
import courseDataJson from './data/courses.json';
import { CourseCard } from './components/CourseCard';
import './App.css';
import { useSelection } from './hooks/useSelection';
import { groupBy } from './utils/groupBy';

const courseData = courseDataJson satisfies ICourse[];
const requests = [
  { id: '1', status: 'pending' },
  { id: '2', status: 'approved' },
  { id: '3', status: 'pending' },
];

const groupedCoursesByCategory = groupBy(
  courseData,
  (course) => course.category,
);
const groupedRequestsByStatus = groupBy(requests, (request) => request.status);
const emptyResult = groupBy([], () => 'empty');

console.log(groupedCoursesByCategory);
console.log(groupedRequestsByStatus);
console.log(emptyResult);

const validateSeats = (seats: string) => {
  if (!seats.trim() || Number(seats) < 0 || !Number.isInteger(Number(seats))) {
    return false;
  }
  return true;
};

const validateTitle = (title: string) => {
  return Boolean(title.trim());
};

function App() {
  return (
    <>
      <CourseGrid />
      <CourseList />
    </>
  );
}

export default App;

function CourseGrid() {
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

function CourseList() {
  const { selectedId, select, reset } = useSelection();

  const selectedCourse =
    courseData.find((course) => course.id === selectedId) ?? null;

  const onSelect = (course: ICourse) => {
    if (!selectedCourse || selectedCourse.id !== course.id) {
      select(course.id);
    } else {
      reset();
    }
  };

  return (
    <>
      <h2>Course List</h2>

      {selectedCourse && (
        <div>
          <h3>Выбранный курс:</h3>
          <div>Название: {selectedCourse.title}</div>
          <div>Категория: {selectedCourse.category}</div>
          <div>Мест: {selectedCourse.seats}</div>
          <div>Версия: {selectedCourse.version}</div>
        </div>
      )}

      <ul
        style={{
          padding: '16px',
        }}
      >
        {courseData.map((course) => (
          <li
            key={course.id}
            style={{ display: 'flex', gap: '50px', padding: '8px' }}
          >
            <div>Название: {course.title}</div>
            <div>Категория: {course.category}</div>
            <div>Мест: {course.seats}</div>
            <div>Версия: {course.version}</div>
            <button
              style={
                selectedId === course.id ? { backgroundColor: 'green' } : {}
              }
              onClick={() => onSelect(course)}
            >
              Выбрать
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
