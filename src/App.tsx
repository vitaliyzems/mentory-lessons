import coursesJson from './data/courses.json';
import { CourseEditForm } from './components/CourseEditForm/CourseEditForm';
import { validateCourses } from './utils/validateCourses';
import { useState } from 'react';
import { CourseGrid } from './components/CourseGrid';
import { useSelection } from './hooks/useSelection';
import './App.css';
import type { ICourse } from './types';

const coursesData = validateCourses(coursesJson);

function App() {
  const [courses, setCourses] = useState(
    coursesData.success ? coursesData.data : [],
  );
  const { selectedId, select, reset } = useSelection();

  const selectedCourse = courses.find((course) => course.id === selectedId);

  const handleSubmit = (updatedCourse: ICourse) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === updatedCourse.id ? updatedCourse : course,
      ),
    );

    reset();
  };

  return (
    <>
      <CourseGrid courses={courses} selectedId={selectedId} onSelect={select} />
      {selectedCourse && (
        <CourseEditForm
          key={selectedCourse.id}
          course={selectedCourse}
          onSubmit={handleSubmit}
          onCancel={reset}
        />
      )}
    </>
  );
}

export default App;
