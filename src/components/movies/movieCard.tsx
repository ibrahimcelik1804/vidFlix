import React, { memo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { MovieCardProps } from '../../models/ui/movieCardProps';
import { Colors } from '../../theme/Colors';
import { IMAGE_BASE_URL } from '../../service/url';
import { getFormattedVote, getVoteColor, Width } from '../../utils/constant';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {

  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate(SCREENS.MOVIEDETAIL, { movieId: movie.id })
      }
      style={styles.container}
    >
      <View
        style={[
          styles.vote,
          { backgroundColor: getVoteColor(movie.vote_average) },
        ]}
      >
        <Text style={styles.label}>{getFormattedVote(movie.vote_average)}</Text>
      </View>
      <View style={styles.imageView}>
        <Image
          style={styles.image}
          source={{ uri: `${IMAGE_BASE_URL}${movie.poster_path}` }}
        />
      </View>

      <View style={styles.name}>
        <Text numberOfLines={1} style={styles.label}>
          {movie.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
  vote: {
    backgroundColor: Colors.ORANGE3,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 5,
    position: 'absolute',
    top: -10,
    zIndex: 10,
  },
  name: {
    maxWidth: 220,
    backgroundColor: Colors.ORANGE1,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 5,
    position: 'absolute',
    bottom: -10,
    zIndex: 10,
  },
  imageView: {
    width: Width * 0.5,
    height: Width * 0.75,
    overflow: 'hidden',
    borderRadius: 12,
  },
  image: { width: '100%', height: '100%', resizeMode: 'contain' },
});

export default memo(MovieCard);
