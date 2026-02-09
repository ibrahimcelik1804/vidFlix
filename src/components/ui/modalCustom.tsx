import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  Linking,
  Alert,
} from 'react-native';
import { toggleModal } from '../../store/slices/movieSlice';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { Height, Width } from '../../utils/constant';
import { Colors } from '../../theme/Colors';
import { videoMovie } from '../../store/actions/movieActions';

const ModalCustom: React.FC<Props> = ({ visible, movieId }) => {
  const dispatch: AppDispatch = useDispatch();
  const { trailerVideo } = useSelector((state: RootState) => state.movies);

  useEffect(() => {
    if (movieId && visible) {
      dispatch(videoMovie(movieId));
    }
  }, [dispatch, movieId, visible]);

  const trailer = trailerVideo?.find(
    v => v.site === 'YouTube' && v.type === 'Trailer',
  );

  const videoKey = trailer?.key;

  const openYoutube = async (videoKey: string) => {
    const appUrl = `youtube://watch?v=${videoKey}`;
    const webUrl = `https://www.youtube.com/watch?v=${videoKey}`;

    try {
      const supported = await Linking.canOpenURL(appUrl);

      if (supported) {
        await Linking.openURL(appUrl); // 📱 YouTube App
      } else {
        await Linking.openURL(webUrl); // 🌐 Browser
      }
    } catch (error) {
      Alert.alert('Hata', 'Video açılamadı');
    }
  };


  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      presentationStyle="overFullScreen"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {videoKey ? (
            <Pressable onPress={() => openYoutube(videoKey)}>
              <Text style={styles.play}>🎬 Fragmanı YouTube’ta İzle</Text>
            </Pressable>
          ) : (
            <Text>Video yükleniyor...</Text>
          )}

          <Pressable onPress={() => dispatch(toggleModal())}>
            <Text style={styles.close}>Kapat</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: Width * 0.9,
    height: Height * 0.5,
    backgroundColor: Colors.WHITE1,
    padding: 24,
    borderRadius: 12,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
  close: {
    marginTop: 20,
    color: 'blue',
    fontWeight: 'bold',
  },
  play: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default ModalCustom;
