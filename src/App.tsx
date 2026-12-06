import type { CourseDTO } from './types';
import './App.css';
import { mapCourseDtoToModel } from './utils/mapCourseDto';

const dtoZero: CourseDTO = {
  course_id: '1',
  course_title: 'JavaScript',
  seats_available: 0,
};

const dtoEight: CourseDTO = {
  course_id: '2',
  course_title: 'React',
  seats_available: 8,
};

const modelZero = mapCourseDtoToModel(dtoZero);
const modelEight = mapCourseDtoToModel(dtoEight);

console.log(modelZero);
console.log(modelEight);

const first = mapCourseDtoToModel(dtoEight);
const second = mapCourseDtoToModel(dtoEight);

console.log(
  'Эквивалентные модели:',
  JSON.stringify(first) === JSON.stringify(second),
);
console.log('DTO не изменился:', dtoEight.seats_available === 8);

function App() {
  return <></>;
}

export default App;
