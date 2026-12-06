import type { ICourse } from './types';
import courseDataJson from './data/courses.json';
import { groupBy } from './utils/groupBy';
import './App.css';

const courseData = courseDataJson satisfies ICourse[];
const requests = [
  { id: '1', status: 'pending' },
  { id: '2', status: 'approved' },
  { id: '3', status: 'pending' },
];
const specialKeys = [
  { id: '1', key: 'constructor' },
  { id: '2', key: '__proto__' },
  { id: '3', key: 'constructor' },
];

const groupedCoursesByCategory = groupBy(
  courseData,
  (course) => course.category,
);
const groupedRequestsByStatus = groupBy(requests, (request) => request.status);
const emptyResult = groupBy([], () => 'empty');
const groupedSpecialKeys = groupBy(specialKeys, (item) => item.key);

console.log(groupedCoursesByCategory);
console.log(groupedRequestsByStatus);
console.log(emptyResult);
console.log(groupedSpecialKeys);

function App() {
  return <></>;
}

export default App;
