import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  ImageBackground,
  FlatList,
  Linking,
  Alert,
  Pressable,
} from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import {
  addDownloandList,
  getCreditsMovie,
  getDetailMovie,
  videoMovie,
} from '../../store/actions/movieActions';
import { IMAGE_BASE_URL } from '../../service/url';
import { Height, Width } from '../../utils/constant';
import DetailInfo from '../../components/detail/detailInfo';
import CompaniesDetail from '../../components/detail/companiesDetail';
import Button from '../../components/ui/button';
import ActorCard from '../../components/detail/actorCard';
import Header from '../../components/ui/header';
import { SCREENS } from '../../utils/router';

const MovieDetail: React.FC = ({ route, navigation }: props) => {
  const [expanded, setExpanded] = useState(false);

  const { movieId } = route.params;
  const { detailMovie, detailPending, actorPending, actors } = useSelector(
    (state: RootState) => state.movies,
  );

  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getDetailMovie(movieId));
    dispatch(getCreditsMovie(movieId));
  }, []);
  const overviewLength = detailMovie?.overview?.length ?? 0;

  const { trailerVideo } = useSelector((state: RootState) => state.movies);

  useEffect(() => {
    if (movieId) {
      dispatch(videoMovie(movieId));
    }
  }, [dispatch, movieId]);

  const trailer = trailerVideo?.results?.find(
    v => v.site === 'YouTube' && v.type === 'Trailer',
  );

  const videoKey = trailer?.key;

  const openYoutube = async (videoKey: string) => {
    const appUrl = `youtube://watch?v=${videoKey}`;
    const webUrl = `https://www.youtube.com/watch?v=${videoKey}`;

    try {
      const supported = await Linking.canOpenURL(appUrl);

      if (supported) {
        await Linking.openURL(appUrl);
      } else {
        await Linking.openURL(webUrl);
      }
    } catch (error) {
      Alert.alert('Hata', 'Video açılamadı');
    }
  };

  //
  //  const hanleAddList = () => {
  //     const payload = {
  //       userId: token,
  //       ...movie,
  //     };
  //     dispatch(addMyList(payload));
  //     navigation.navigate(SCREENS.MYLIST);
  //   };

  const { downloandList, downloandPending } = useSelector(
    (state: RootState) => state.movies,
  );

  const { token } = useSelector((state: RootState) => state.notification);
  const handleDowloanList = () => {
    const alreadyDownloaded = downloandList.some(m => m.id === detailMovie.id);

    if (alreadyDownloaded) {
      Alert.alert('This movie has already been downloaded.');
      return;
    }
    const payload = {
      ...detailMovie,
      userId: token,
      docId: '',
      downstatus: 'completed',
      progress: 100,
      size: '1.4 GB',
    };
    dispatch(addDownloandList(payload));
    navigation.navigate(SCREENS.DOWNLOADS, {
      movieId: movieId,
    });
  };

  return (
    <>
      <View style={defaultScreenStyle.container}>
        {detailPending ? (
          <View style={styles.container}>
            <ActivityIndicator size={'large'} color={Colors.RED3} />
          </View>
        ) : (
          <ScrollView>
            <View>
              <View
                style={{
                  width: Width - 16,
                  height: Width * (9 / 16),
                }}
              >
                <ImageBackground
                  imageStyle={{ borderRadius: 10 }}
                  style={{ width: '100%', height: '100%' }}
                  source={{
                    uri: `${IMAGE_BASE_URL}${detailMovie?.backdrop_path}`,
                  }}
                >
                  <DetailInfo movie={detailMovie} />
                </ImageBackground>
              </View>
              <View style={{ marginTop: Width * 0.15 }}>
                <View style={{ alignItems: 'center' }}>
                  {videoKey ? (
                    <Pressable
                      onPress={() => openYoutube(videoKey)}
                      style={{ alignItems: 'center' }}
                    >
                      <Text style={styles.play}>
                        🎬 Fragmanı YouTube’ta İzle
                      </Text>
                    </Pressable>
                  ) : (
                    <Text
                      style={{
                        color: Colors.RED3,
                        marginTop: 45,
                        fontSize: 16,
                      }}
                    >
                      🎬 Üzgünüz Fragmanı YouTube’ta Bulunamadı
                    </Text>
                  )}
                </View>

                <CompaniesDetail movie={detailMovie} />
              </View>
              <View>
                <Button
                  title="Play"
                  onPress={() => console.log('play çalıştı')}
                  color={Colors.WHITE1}
                  titleColor={Colors.BLACK1}
                />
                <Button
                  title="Downloadns"
                  onPress={() => handleDowloanList()}
                  color={Colors.GRAY3}
                  titleColor={Colors.WHITE1}
                />
              </View>
              <View>
                {overviewLength > 120 && (
                  <>
                    <Text
                      style={styles.title}
                      numberOfLines={expanded ? undefined : 4}
                    >
                      {detailMovie?.overview}
                    </Text>

                    <Text
                      style={styles.readMore}
                      onPress={() => setExpanded(!expanded)}
                    >
                      {expanded ? 'Daha az göster' : 'Devamını oku'}
                    </Text>
                  </>
                )}
              </View>
              <View>
                <Text style={[styles.actor, { marginBottom: 10 }]}>Actors</Text>
                <FlatList
                  keyExtractor={item => item.id.toString()}
                  ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                  horizontal
                  data={actors?.slice(0, 5)}
                  renderItem={({ item }) => <ActorCard actor={item} />}
                />
              </View>
            </View>
          </ScrollView>
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: Colors.GRAY4,
    textAlign: 'justify',
    marginTop: 10,
  },
  actor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.WHITE1,
    textAlign: 'justify',
    marginTop: 10,
  },
  readMore: {
    marginTop: 6,
    color: Colors.ORANGE5,
    fontWeight: '600',
  },
  play: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.WHITE1,
    textAlign: 'center',
    marginTop: 40,
  },
});

export default MovieDetail;
