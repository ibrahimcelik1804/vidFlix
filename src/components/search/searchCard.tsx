import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../../theme/Colors';
import { SearchCardProps } from '../../models/ui/searchCardProps';
import { Width } from '../../utils/constant';
import { IMAGE_BASE_URL } from '../../service/url';
import { PlayCircle } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';

const SearchCard: React.FC<SearchCardProps> = ({ movie }) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate(SCREENS.MOVIEDETAIL, { movieId: movie.id })
      }
      style={styles.container}
    >
      <View style={styles.imageView}>
        <Image
          style={styles.image}
          source={{ uri: `${IMAGE_BASE_URL}${movie.poster_path}` }}
        />
      </View>
      <View style={{ flex: 1, marginLeft: 20 }}>
        <Text style={styles.label}>{movie.title}</Text>
      </View>
      <View>
        <PlayCircle size={36} color={Colors.WHITE} variant="Bold" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',

    marginTop: 25,
    alignItems: 'center',
  },
  label: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
  imageView: {
    width: Width * 0.3,
    height: Width * 0.2,
    overflow: 'hidden',
    borderRadius: 5,
  },
  image: { width: '100%', height: '100%' },
});

export default SearchCard;
