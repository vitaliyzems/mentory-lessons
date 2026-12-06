import coursesJson from './data/courses.json';
import invalidCoursesJson from './data/invalid-courses.json';
import { validateCourses } from './utils/validateCourses';
import './App.css';

const coursesValidationResult = validateCourses(coursesJson);
const invalidCoursesValidationResult = validateCourses(invalidCoursesJson);

const courses = coursesValidationResult.success
  ? coursesValidationResult.data
  : [];

const invalidCourses = invalidCoursesValidationResult.success
  ? invalidCoursesValidationResult.data
  : [];

if (!coursesValidationResult.success) {
  console.error(
    coursesValidationResult.error.path,
    coursesValidationResult.error.message,
  );
}

if (!invalidCoursesValidationResult.success) {
  console.error(
    invalidCoursesValidationResult.error.path,
    invalidCoursesValidationResult.error.message,
  );
}

console.log('courses', courses);
console.log('invalid courses', invalidCourses);

function App() {
  return <></>;
}

export default App;
