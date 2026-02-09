import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import MovieCard from '../../components/movies/movieCard';
import { CATEGORIES, Width } from '../../utils/constant';
import CategoryCard from '../../components/movies/categoryCard';
import Header from '../../components/ui/header';
import { SCREENS } from '../../utils/router';

const MovieList: React.FC = ({}) => {
  const { nowPlayingMovies, upComingMovies, topRatedMovies, populerMovies, categories, selectedCategory } = useSelector(
    (state: RootState) => state.movies,
  );
  const categoryData = () => {
    switch (selectedCategory?.category) {
      case CATEGORIES.NOWPLAYING:
        return nowPlayingMovies;
      case CATEGORIES.POPULER:
        return populerMovies;
      case CATEGORIES.TOPRATED:
        return topRatedMovies;
      case CATEGORIES.UPCOMING:
        return upComingMovies;
    }
  };
  const filteredData = useMemo(() => categoryData(), [selectedCategory]);
  return (
    <View style={defaultScreenStyle.container}>
   
      <FlatList
        horizontal
        data={categories}
        renderItem={({ item }) => <CategoryCard category={item} />}
        contentContainerStyle={{
          justifyContent: 'space-between',
          flex: 1,
        }}
      />

      <FlatList
        data={filteredData}
        numColumns={2}
        keyExtractor={item => item.id.toString()}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          gap: 15,
          marginBottom: 20,
        }}
        renderItem={({ item }) => <MovieCard movie={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
});

export default MovieList;
