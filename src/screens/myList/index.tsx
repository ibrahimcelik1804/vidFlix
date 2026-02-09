import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { getMyList } from '../../store/actions/movieActions';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import MovieCard from '../../components/movies/movieCard';

const MyList: React.FC = () => {
  const dispatch: AppDispatch = useDispatch();
  const { token } = useSelector((state: RootState) => state.notification);
  const { myList, myListPending } = useSelector((state: RootState) => state.movies);

  useEffect(() => {
    dispatch(getMyList(token));
  }, []);

  return (
    <View style={defaultScreenStyle.container}>
      {myListPending ? (
        <View>
          <ActivityIndicator size={'large'} color={Colors.RED3} />
        </View>
      ) : (
        <FlatList
          ListEmptyComponent={
            <View>
              <Text style={styles.title}>There are no movies in your movie list.</Text>
            </View>
          }
          data={myList}
          numColumns={2}
          keyExtractor={item => item.id.toString()}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            gap: 15,
            marginBottom: 20,
          }}
          renderItem={({ item }) => <MovieCard movie={item} />}
        />
      )}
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
    fontSize: 22,
    fontWeight: '700',
    color: Colors.RED3,
  },
});
export default MyList;
