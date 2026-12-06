import validData from './data/fixtures/courses-valid.json';
import invalidData from './data/fixtures/courses-invalid.json';
import emptyData from './data/fixtures/courses-empty.json';
import './App.css';
import { useState } from 'react';
import type { FixtureName, ICourse } from './types';
import { validateCourses } from './utils/validateCourses';
import { isFixtureName } from './utils/isFixtureName';
import { Table } from './components/Table';
import type { Column } from './components/Table/types';
import { CourseEditForm } from './components/CourseEditForm/CourseEditForm';

const fixtures: Record<string, unknown> = {
  valid: validData,
  invalid: invalidData,
  empty: emptyData,
};

function App() {
  const [fixtureName, setFixtureName] = useState<FixtureName>('valid');
  const [courses, setCourses] = useState<ICourse[]>(() => {
    const result = validateCourses(fixtures.valid);
    return result.success ? result.data : [];
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState(() =>
    validateCourses(fixtures.valid),
  );

  function handleFixtureChange(name: FixtureName) {
    setFixtureName(name);

    const result = validateCourses(fixtures[name]);

    setValidationResult(result);

    if (result.success) {
      setCourses(result.data);
    } else {
      setCourses([]);
    }

    setSelectedId(null);
  }

  const selectedCourse = courses.find((course) => course.id === selectedId);

  function handleCourseSubmit(updatedCourse: ICourse) {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === updatedCourse.id ? updatedCourse : course,
      ),
    );
    setSelectedId(null);
  }

  function handleCancelEdit() {
    setSelectedId(null);
  }

  const courseColumns: Column<ICourse>[] = [
    {
      id: 'title',
      title: 'Название',
      render: (course) => course.title,
    },
    {
      id: 'category',
      title: 'Категория',
      render: (course) => course.category,
    },
    {
      id: 'seats',
      title: 'Количество мест',
      render: (course) => course.seats,
    },
    {
      id: 'version',
      title: 'Версия',
      render: (course) => course.version,
    },
    {
      id: 'actions',
      title: 'Действия',
      render: (course) => (
        <button onClick={() => setSelectedId(course.id)}>Редактировать</button>
      ),
    },
  ];

  return (
    <div className="App">
      <h1>Управление курсами</h1>
      <div>
        <label htmlFor="fixture-select">Select Fixture:</label>
        <select
          id="fixture-select"
          value={fixtureName}
          onChange={(e) => {
            if (isFixtureName(e.target.value)) {
              handleFixtureChange(e.target.value);
            }
          }}
        >
          <option value="valid">Valid Data</option>
          <option value="invalid">Invalid Data</option>
          <option value="empty">Empty Data</option>
        </select>
      </div>
      <div>
        {!validationResult.success ? (
          <p>
            Не удалось загрузить данные! Ошибка валидации:{' '}
            {validationResult.error.path}: {validationResult.error.message}
          </p>
        ) : validationResult.data.length === 0 ? (
          <p>Курсы не найдены. Пожалуйста, добавьте новые курсы.</p>
        ) : (
          <>
            <Table
              rows={courses}
              getRowKey={({ id }) => id}
              columns={courseColumns}
            />
            {selectedCourse && (
              <CourseEditForm
                key={selectedCourse.id}
                course={selectedCourse}
                onSubmit={handleCourseSubmit}
                onCancel={handleCancelEdit}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
