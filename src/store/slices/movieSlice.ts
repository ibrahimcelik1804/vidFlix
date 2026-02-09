import { VideosResponse } from './../../models/data/moviesState';
import { createSlice } from '@reduxjs/toolkit';
import { MoviesState } from '../../models/data/moviesState';
import {
  addDownloandList,
  getCreditsMovie,
  getDetailMovie,
  getDownloandList,
  getMyList,
  getNowPlayingMovies,
  getPopulerMovies,
  getSearchMovie,
  getTopRatedMovies,
  getUpComingMovies,
  videoMovie,
} from '../actions/movieActions';
import { CATEGORIES } from '../../utils/constant';
const initialState: MoviesState = {
  populerMovies: [],
  myList: [],
  myListPending: false,
  nowPlayingMovies: [],
  topRatedMovies: [],
  upComingMovies: [],
  loading: false,
  error: {},
  selectedCategory: {},
  categories: [
    {
      id: 1,
      category: CATEGORIES.NOWPLAYING,
    },
    {
      id: 2,
      category: CATEGORIES.POPULER,
    },
    {
      id: 3,
      category: CATEGORIES.TOPRATED,
    },
    {
      id: 4,
      category: CATEGORIES.UPCOMING,
    },
  ],
  detailMovie: {},
  detailPending: false,
  actors: [],
  actorPending: false,
  searchList: [],
  searchPending: false,

  trailerVideo: null,
  videoPending: false,
  downloandList: [],
  downloandPending: false,
};

export const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = state.categories.find(
        c => c.category == action.payload,
      );
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getPopulerMovies.pending, state => {
        state.loading = true;
      })
      .addCase(getPopulerMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.populerMovies = action.payload;
      })
      .addCase(getPopulerMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      //1 populer
      .addCase(getNowPlayingMovies.pending, state => {
        state.loading = true;
      })
      .addCase(getNowPlayingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.nowPlayingMovies = action.payload;
      })
      .addCase(getNowPlayingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      //2 now playing
      .addCase(getTopRatedMovies.pending, state => {
        state.loading = true;
      })
      .addCase(getTopRatedMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.topRatedMovies = action.payload;
      })
      .addCase(getTopRatedMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      //3 top rated
      .addCase(getUpComingMovies.pending, state => {
        state.loading = true;
      })
      .addCase(getUpComingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.upComingMovies = action.payload;
      })
      .addCase(getUpComingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      //4 up coming
      .addCase(getDetailMovie.pending, state => {
        state.detailPending = true;
      })
      .addCase(getDetailMovie.fulfilled, (state, action) => {
        state.detailPending = false;
        state.detailMovie = action.payload;
      })
      .addCase(getDetailMovie.rejected, (state, action) => {
        state.detailPending = false;
        state.error = action.error;
      })
      //4 movieDetail
      .addCase(getCreditsMovie.pending, state => {
        state.actorPending = true;
      })
      .addCase(getCreditsMovie.fulfilled, (state, action) => {
        state.actorPending = false;
        state.actors = action.payload;
      })
      .addCase(getCreditsMovie.rejected, (state, action) => {
        state.actorPending = false;
        state.error = action.error;
      })
      // actor
      .addCase(getSearchMovie.pending, state => {
        state.searchPending = true;
      })
      .addCase(getSearchMovie.fulfilled, (state, action) => {
        state.searchPending = false;
        state.searchList = action.payload;
      })
      .addCase(getSearchMovie.rejected, (state, action) => {
        state.searchPending = false;
        state.error = action.error;
      })
      //serach list
      .addCase(videoMovie.pending, state => {
        state.videoPending = true;
      })
      .addCase(videoMovie.fulfilled, (state, action) => {
        state.videoPending = false;
        state.trailerVideo = action.payload;
      })
      .addCase(videoMovie.rejected, (state, action) => {
        state.videoPending = false;
        state.error = action.error;
      })
      //video key
      .addCase(getMyList.pending, state => {
        state.myListPending = true;
      })
      .addCase(getMyList.fulfilled, (state, action) => {
        state.myListPending = false;
        state.myList = action.payload;
      })
      .addCase(getMyList.rejected, (state, action) => {
        state.myListPending = false;
        state.error = action.error;
      })
 // ADD DOWNLOAD
  .addCase(addDownloandList.pending, state => {
    state.downloandPending = true;
  })
  .addCase(addDownloandList.fulfilled, (state, action) => {
    state.downloandPending = false;
    state.downloandList.unshift(action.payload); // 🔥 listeye eklenir
  })
  .addCase(addDownloandList.rejected, state => {
    state.downloandPending = false;
  })

  // GET DOWNLOAD LIST
  .addCase(getDownloandList.pending, state => {
    state.downloandPending = true;
  })
  .addCase(getDownloandList.fulfilled, (state, action) => {
    state.downloandPending = false;
    state.downloandList = action.payload;
  })
  .addCase(getDownloandList.rejected, state => {
    state.downloandPending = false;
  });
  },
});

export const { setCategory } = movieSlice.actions;
export default movieSlice.reducer;
