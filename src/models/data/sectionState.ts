import { Movie } from './moviesState';

interface SectionState {
  id: number;
  sectionTitle: string;
  data: Movie[];
  category: string;
}
export type { SectionState };
