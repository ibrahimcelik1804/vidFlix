interface Movie {
  adult?: boolean;
  backdrop_path?: string;
  genre_ids?: number[];
  id?: number;
  original_language?: string;
  original_title?: string;
  overviewst?: string;
  popularity?: number;
  poster_path?: string;
  release_date?: string;
  title?: string;
  video?: false;
  vote_average?: number;
  vote_count?: number;
  belongs_to_collection?: null | {
    id: number;
    name: string;
    poster_path?: string | null;
    backdrop_path?: string | null;
  };
  budget?: number;
  genres?: {
    id: number;
    name: string;
  }[];
  homepage?: string;
  imdb_id?: string | null;
  origin_country?: string[];
  overview?: string;
  production_companies?: {
    id: number;
    logo_path?: string | null;
    name: string;
    origin_country?: string;
  }[];
  production_countries?: {
    iso_3166_1: string;
    name: string;
  }[];
  revenue?: number;
  runtime?: number;
  spoken_languages?: {
    english_name: string;
    iso_639_1: string;
    name: string;
  }[];
  status?: string;
  tagline?: string;
}
export interface DownloadMovie extends Movie {
  docId: string;
  userId: string;
  downstatus: 'queued' | 'downloading' | 'completed';
  progress: number;
  size: string;
}

interface Category {
  id?: number;
  category?: string;
}
interface Actor {
  cast_id: number;
  character: string;
  id: number;
  name: string;
  original_name: string;
  profile_path: string;
  gender: number;
}
interface VideoResult {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  official: boolean;
  published_at: string; // ISO tarih
  site: 'YouTube' | string;
  size: number;
  type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette' | string;
}

interface VideosResponse {
  id: number;
  results: VideoResult[];
}

interface MoviesState {
  populerMovies: Movie[];
  myList: Movie[];
  downloandList: DownloadMovie[]; // 🔥 BURASI DÜZELTİLDİ
  myListPending: boolean;
  searchList: Movie[];
  nowPlayingMovies: Movie[];
  topRatedMovies: Movie[];
  upComingMovies: Movie[];
  loading: boolean;
  error: {};
  categories: Category[];
  selectedCategory: Category | undefined;
  detailMovie: Movie;
  detailPending: boolean;
  actors: Actor[];
  actorPending: boolean;
  searchPending: boolean;
  trailerVideo: VideosResponse | null;
  videoPending: boolean;
  downloandPending: boolean;
}

export type {
  MoviesState,
  Movie,
  Category,
  Actor,
  VideosResponse,
  VideoResult,
};
