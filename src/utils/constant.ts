import { Dimensions } from 'react-native';
import { Colors } from '../theme/Colors';
import { SCREENS } from './router';
import { API_KEY } from '@env';

export const Api_Key = API_KEY;

export enum CATEGORIES {
  POPULER = 'Populer',
  TOPRATED = 'Top Rated',
  UPCOMING = 'Up Coming',
  NOWPLAYING = ' Now Playing',
}

const { width, height } = Dimensions.get('window');

export const Width = width;
export const Height = height;

export const token = '4d7ebfb0aa306fd2d6d0dfc074f54d7c';

export const getFormattedVote = (voteAverage?: number): string => {
  const safeVote = voteAverage ?? 0;
  return (Math.round(safeVote * 10) / 10).toFixed(1);
};

export const getVoteColor = (voteAverage?: number) => {
  const safeVote = voteAverage ?? 0;

  if (safeVote < 6) {
    return Colors.GRAY3;
  } else if (safeVote < 7.5) {
    return Colors.ORANGE2;
  } else {
    return Colors.RED4;
  }
};

export const linking = {
  prefixes: ['vidflix://', 'https://vidflix.com'],
  config: {
    initialRouteName: SCREENS.TAB,
    screens: {
      [SCREENS.MOVIEDETAIL]: { path: 'movie/:movieId' },
    },
  },
};
