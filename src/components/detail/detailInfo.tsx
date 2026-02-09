import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { DetailMovie } from '../../models/ui/detailMovie';
import { IMAGE_BASE_URL } from '../../service/url';
import { getFormattedVote, Width } from '../../utils/constant';
import { Colors } from '../../theme/Colors';
import IconButton from '../ui/iconButton';
import { Add, ExportCurve, Like1 } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { addMyList } from '../../store/actions/movieActions';

const DetailInfo: React.FC<DetailMovie> = ({ movie }) => {
  const navigation = useNavigation();
  const { token } = useSelector((state: RootState) => state.notification);
  const dispatch: AppDispatch = useDispatch();
  const hanleAddList = () => {
    const payload = {
      userId: token,
      ...movie,
    };
    dispatch(addMyList(payload));
    navigation.navigate(SCREENS.MYLIST);
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          width: Width * 0.3,
          height: Width * 0.45,
        }}
      >
        <Image
          style={{
            width: '100%',
            height: '100%',
            resizeMode: 'contain',
            borderRadius: 10,
          }}
          source={{ uri: `${IMAGE_BASE_URL}${movie?.poster_path}` }}
        />
      </View>
      <View style={{ flex: 1, height: Width * 0.45 }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.3)',
          }}
        >
          <Text style={styles.label}>
            <Text style={styles.rapo}>Popularity : </Text>
            {movie?.popularity}
          </Text>
          <Text style={styles.label}>
            <Text style={styles.rapo}>Rate : </Text>
            {getFormattedVote(movie?.vote_average)}
          </Text>
        </View>
        <View
          style={{
            flex: 1,
            height: Width * 0.45,
            flexDirection: 'row',
          }}
        >
          <IconButton
            onPress={() => hanleAddList()}
            title="My List"
            icon={<Add color="white" size={25} variant="Linear" />}
          />
          <IconButton
            onPress={() => navigation.navigate(SCREENS.ACCOUNTS)}
            title="Rate"
            icon={<Like1 color="white" size={25} variant="Linear" />}
          />
          <IconButton
            onPress={() => {
              console.log('share');
            }}
            title="Share"
            icon={<ExportCurve color="white" size={25} variant="Linear" />}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    flexDirection: 'row',
    top: Width * (9 / 16) - Width * 0.225,
    width: Width - 16,
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    paddingVertical: 2,
  },
  rapo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.ORANGE5,
    paddingVertical: 2,
  },
});

export default DetailInfo;
