import { SearchNormal } from 'iconsax-react-nativejs';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../../theme/Colors';
import { SearchHeaderProps } from '../../models/ui/SearchHeaderProps';

const SearchHeader: React.FC<SearchHeaderProps> = ({
  searchText,
  setSearchText,
  handleSubmit,
}) => {
  return (
    <View style={{}}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <TextInput
          value={searchText}
          onChangeText={text => {
            setSearchText(text);
            console.log('there', text);
          }}
          style={styles.input}
          placeholder="Search"
          placeholderTextColor={Colors.GRAY6}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity onPress={handleSubmit} style={styles.search}>
          <SearchNormal size={30} color={Colors.WHITE} />
        </TouchableOpacity>
      </View>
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
  },
  input: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.WHITE1,
    backgroundColor: Colors.GRAY3,
    flex: 1,
    paddingLeft: 10,
    borderRadius: 8,
    paddingVertical: 15,
  },
  search: {
    backgroundColor: 'red',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderRadius: 8,
  },
});

export default SearchHeader;
