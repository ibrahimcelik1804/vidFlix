import firestore from '@react-native-firebase/firestore';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verb';
import {
  MOVIE_CREDITS_URL,
  MOVIE_DETAIL_URL,
  MOVIE_SEARCH_URL,
  NOW_PLAYING_URL,
  POPULER_URL,
  TOP_RATED_URL,
  UPCOMING_URL,
} from '../../service/url';
import { Collections } from '../../utils/collection';
import { Alert } from 'react-native';
import { DownloadMovie } from '../../models/data/moviesState';

export const getPopulerMovies = createAsyncThunk(
  'movies/getPopulerMovies',
  async () => {
    try {
      const response = await getRequest(POPULER_URL, {});

      return response.data.results;
    } catch (error) {
      console.log('% error', error);
    }
  },
);
export const getNowPlayingMovies = createAsyncThunk(
  'movies/getNowPlayingMovies',
  async () => {
    try {
      const response = await getRequest(NOW_PLAYING_URL, {});

      return response.data.results;
    } catch (error) {
      console.log('% error', error);
    }
  },
);
export const getTopRatedMovies = createAsyncThunk(
  'movies/getTopRatedMovies',
  async () => {
    try {
      const response = await getRequest(TOP_RATED_URL, {});

      return response.data.results;
    } catch (error) {
      console.log('% error', error);
    }
  },
);
export const getUpComingMovies = createAsyncThunk(
  'movies/getUpComingMovies',
  async () => {
    try {
      const response = await getRequest(UPCOMING_URL, {});

      return response.data.results;
    } catch (error) {
      console.log('% error', error);
    }
  },
);
export const getDetailMovie = createAsyncThunk(
  'movies/getDetailMovie',
  async movieId => {
    try {
      const url = `${MOVIE_DETAIL_URL} ${movieId}`;
      const response = await getRequest(url, {});

      return response.data;
    } catch (error) {
      console.log('% error', error);
    }
  },
);
export const getCreditsMovie = createAsyncThunk(
  'movies/getCreditsMovie',
  async movieId => {
    try {
      const url = `${MOVIE_CREDITS_URL} ${movieId}/credits`;
      const response = await getRequest(url, {});

      return response.data.cast;
    } catch (error) {
      console.log(error);
    }
  },
);
export const getSearchMovie = createAsyncThunk(
  'movies/getSearchMovie',
  async (params: Object) => {
    try {
      const response = await getRequest(MOVIE_SEARCH_URL, params);

      return response.data.results;
    } catch (error) {
      console.log('error', error);
    }
  },
);
export const videoMovie = createAsyncThunk(
  'movies/videoMovie',
  async movieId => {
    try {
      const url = `${MOVIE_DETAIL_URL}${movieId}/videos`;
      const response = await getRequest(url, {});
      //console.log('nnn', response.data);
      return response.data;
    } catch (error) {
      console.log('error', error);
    }
  },
);
export const addMyList = createAsyncThunk(
  'movies/addMyList',
  async (values: object, { rejectWithValue }) => {
    try {
      const data = await firestore()
        .collection(Collections.MYLISTMOVIE)
        .add(values);
      Alert.alert(
        'Movie Added',
        'The movie has been successfully added to your movie list.',
        [{ text: 'OK', onPress: () => console.log('OK Pressed') }],
      );
    } catch (error) {
      return rejectWithValue('Firestore notification add failed');
    }
  },
);
export const getMyList = createAsyncThunk(
  'movies/getMyList',
  async (userId: string, { rejectWithValue }) => {
    // console.log(userId);
    try {
      const data = await firestore()
        .collection(Collections.MYLISTMOVIE)
        .where('userId', '==', userId)
        .get();
      const movieList = data.docs.map(movie => ({
        docId: movie.id,
        ...movie.data(),
      }));
      console.log('movieList', movieList);
      return movieList;
    } catch (error) {
      return rejectWithValue('Firestore notification add failed');
    }
  },
);
export const addDownloandList = createAsyncThunk(
  'movies/addDownloandList',
  async (values: DownloadMovie, { rejectWithValue }) => {
    try {
      const docRef = await firestore()
        .collection(Collections.DOWNLOANLISTMOVIE)
        .add(values);

      const newDownload: DownloadMovie = {
        ...values,
        docId: docRef.id,
      };

      Alert.alert(
        'Movie Download Added',
        'The movie has been added to downloads.',
        [{ text: 'OK' }],
      );

      return newDownload; 
    } catch (error) {
      return rejectWithValue('Firestore download add failed');
    }
  },
);

export const getDownloandList = createAsyncThunk(
  'movies/getDownloandList',
  async (userId: string, { rejectWithValue }) => {
    console.log(userId);
    try {
      const data = await firestore()
        .collection(Collections.DOWNLOANLISTMOVIE)
        .where('userId', '==', userId)
        .get();
      const movieList = data.docs.map(movie => ({
        docId: movie.id,
        ...movie.data(),
      }));
      console.log('veri', movieList);
      return movieList;
    } catch (error) {
      return rejectWithValue('Firestore notification add failed');
    }
  },
);
