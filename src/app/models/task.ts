export interface Task {
  id?: number;
  title: string;
  description?: string | null;
  completed: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Paginated<T> {
  data: T[];
  current_page: number;
  per_page: number;
  last_page: number;
  total: number;
}
