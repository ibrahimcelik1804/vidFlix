import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../../theme/Colors';
import { SearchCardProps } from '../../models/ui/searchCardProps';
import { Width } from '../../utils/constant';
import { IMAGE_BASE_URL } from '../../service/url';
import { More2, PlayCircle } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';

const DownloadCard: React.FC<SearchCardProps> = ({ movie }) => {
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
          source={{ uri: `${IMAGE_BASE_URL}${movie?.poster_path}` }}
        />
      </View>
      <View style={{ flex: 1, marginLeft: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text style={styles.label}>{movie?.title}</Text>
            <Text style={styles.des}>{movie.original_title}</Text>
          </View>
          <View>
            <More2 size={36} color={Colors.WHITE} variant="Bold" />
          </View>
        </View>
        <View></View>
        <View
          style={{
            flex: 1,
            marginTop: 20,
            borderTopWidth: 5,
            borderColor: Colors.GRAY6,
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: 5,
          }}
        >
          <Text style={styles.label}>{movie?.downstatus} ✅</Text>
          <Text style={styles.label}>{movie?.progress}%</Text>
        </View>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.WHITE,
    textTransform: 'capitalize',
    marginTop: 5,
  },
  des: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.GRAY4,
  },
  imageView: {
    width: Width * 0.2,
    height: Width * 0.3,
    overflow: 'hidden',
    borderRadius: 5,
  },
  image: { width: '100%', height: '100%' },
});

export default DownloadCard;
