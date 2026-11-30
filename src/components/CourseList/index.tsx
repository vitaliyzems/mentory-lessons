import { useSelection } from '../../hooks/useSelection';
import type { ICourse } from '../../types';

export function CourseList({ courseData }: { courseData: ICourse[] }) {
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
