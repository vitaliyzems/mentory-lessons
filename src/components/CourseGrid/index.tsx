import type { ICourse } from '../../types';
import { CourseCard } from '../CourseCard';

export function CourseGrid({
  courses,
  selectedId,
  onSelect,
}: {
  courses: ICourse[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      <h2>Course Grid</h2>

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
