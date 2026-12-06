import type { ICourse } from './types';
import courseDataJson from './data/courses.json';
import { Table } from './components/Table';
import type { Column } from './components/Table/types';
import './App.css';

const courseData = courseDataJson satisfies ICourse[];
const reorderedCourse = [...courseData].reverse();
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
        rows={reorderedCourse}
        getRowKey={({ id }) => id}
        columns={courseColumns}
      />
      <Table
        rows={requests}
        getRowKey={({ id }) => id}
        columns={requestsColumns}
      />
      <Table<ICourse>
        rows={[]}
        getRowKey={({ id }) => id}
        columns={courseColumns}
      />
    </>
  );
}

export default App;
