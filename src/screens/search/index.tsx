import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { getSearchMovie } from '../../store/actions/movieActions';
import SearchCard from '../../components/search/searchCard';
import SearchHeader from '../../components/search/searchHeader';

const Search: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const dispatch: AppDispatch = useDispatch();
  const { searchList, searchPending } = useSelector((state: RootState) => state.movies);

  const handleSubmit = () => {
    dispatch(getSearchMovie({ query: searchText, include_adult: false }));
  };

  const renderEmpty = () => {
    if (searchPending) {
      return <ActivityIndicator size="large" color="red" style={{ marginTop: 50 }} />;
    }

    return (
      <View style={styles.titlecontainer}>
        <Text style={styles.title}>{searchText.length > 0 ? 'No results found.' : 'Please enter the movie you wish to search for.'}</Text>
      </View>
    );
  };

  return (
    <View style={defaultScreenStyle.container}>
      <FlatList
        ListHeaderComponent={<SearchHeader setSearchText={setSearchText} searchText={searchText} handleSubmit={handleSubmit} />}
        ListEmptyComponent={renderEmpty}
        data={searchList}
        renderItem={({ item }) => <SearchCard movie={item} />}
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
    fontSize: 22,
    fontWeight: '700',
    color: Colors.WHITE,
    textTransform: 'capitalize',
  },

  titlecontainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginTop: 10,
  },
});

export default Search;
