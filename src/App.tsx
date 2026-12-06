import type { CourseEdit, ICourse } from './types';
import courseDataJson from './data/courses.json';
import { applyEdit } from './utils/applyEdit';
import './App.css';

const courseData = courseDataJson satisfies ICourse[];

const edit1: CourseEdit = { title: 'React' };
const edit2: CourseEdit = { seats: 10 };
const edit3: CourseEdit = {};
// @ts-expect-error — id нельзя редактировать
const edit4: CourseEdit = { id: '123' };

console.log('edit 1', edit1);
console.log('edit 2', edit2);
console.log('edit 3', edit3);
console.log('edit 4', edit4);

const course = courseData[0];

// Разрешённые изменения
applyEdit(course, { title: 'React' });
applyEdit(course, { seats: 15 });
applyEdit(course, { title: 'React', seats: 15 });

// Запрещённые изменения
// @ts-expect-error - id нельзя менять
applyEdit(course, { id: '2' });

// @ts-expect-error - version нельзя менять
applyEdit(course, { version: 2 });

// @ts-expect-error - category нельзя менять
applyEdit(course, { category: 'Backend' });

const updatedCourse = applyEdit(course, {
  title: 'React',
  seats: 15,
});

console.log('Исходный курс:', course);
console.log('Обновлённый курс:', updatedCourse);

console.log('Это разные объекты:', course !== updatedCourse);

const invalidEdit = {
  id: '2',
  title: 'React',
};

// @ts-expect-error - id нельзя передавать через edit
applyEdit(course, invalidEdit);

function App() {
  return <></>;
}

export default App;
