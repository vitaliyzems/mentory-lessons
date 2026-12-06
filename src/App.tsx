import type { ICourse } from './types';
import courseDataJson from './data/courses.json';
import { Table } from './components/Table';
import type { Column } from './components/Table/types';
import './App.css';

const courseData = courseDataJson satisfies ICourse[];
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
];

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

const validateSeats = (seats: string) => {
  if (!seats.trim() || Number(seats) < 0 || !Number.isInteger(Number(seats))) {
    return false;
  }
  return true;
};

const validateTitle = (title: string) => {
  return Boolean(title.trim());
};
const requestsColumns: Column<{ id: string; status: string }>[] = [
  {
    id: 'id',
    title: 'id',
    render: (request) => request.id,
  },
  {
    id: 'status',
    title: 'Статус',
    render: (request) => request.status,
  },
];

function App() {
  return (
    <>
      <Table
        rows={courseData}
        getRowKey={({ id }) => id}
        columns={courseColumns}
      />
      <Table
        rows={requests}
        getRowKey={({ id }) => id}
        columns={requestsColumns}
      />
    </>
  );
}

export default App;
