import React, { memo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import SectionTitle from './sectionTitle';
import { Colors } from '../../theme/Colors';
import { SectionProps } from '../../models/ui/sectionProps';
import MovieCard from '../movies/movieCard';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { setCategory } from '../../store/slices/movieSlice';

const Section: React.FC<SectionProps> = ({ data, title, category }) => {
 
  const navigation = useNavigation();
  const dispatch: AppDispatch = useDispatch();
  const handleNavigation = useCallback(() => {
    dispatch(setCategory(category));
    navigation.navigate(SCREENS.MOVIELIST);
  }, []);

  return (
    <View style={styles.container}>
      <SectionTitle title={title} onPress={handleNavigation} />

      <FlatList
        contentContainerStyle={{ gap: 20 }}
        showsHorizontalScrollIndicator={false}
        horizontal
        data={data}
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
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
});

export default memo(Section);
