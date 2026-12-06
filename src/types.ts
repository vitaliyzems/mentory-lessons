export interface ICourse {
  id: string;
  title: string;
  category: string;
  seats: number;
  version: number;
}

export type CoursePreview = Pick<ICourse, 'id' | 'title'>;

export type CourseEdit = Partial<Pick<ICourse, 'title' | 'seats'>> & {
  id?: never;
  category?: never;
  version?: never;
};

export interface CourseCardProps {
  course: ICourse;
  selectedId: string | null;
  onSelect: (course: ICourse) => void;
}

export interface IUseSelection {
  selectedId: string | null;
  select: (id: string) => void;
  reset: () => void;
}
