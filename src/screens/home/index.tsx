import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert, Linking } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import {
  getNowPlayingMovies,
  getPopulerMovies,
  getTopRatedMovies,
  getUpComingMovies,
} from '../../store/actions/movieActions';
import Section from '../../components/home/section';
import { SectionState } from '../../models/data/sectionState';
import { CATEGORIES } from '../../utils/constant';
import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  addNewNotification,
  setToken,
} from '../../store/slices/notificationSlice';
import { addNotificationDatabase } from '../../store/actions/notificationActions';
import '@react-native-firebase/app';

import { API_KEY } from '@env';

const Home: React.FC = () => {

  const {
    populerMovies,
    loading,
    error,
    upComingMovies,
    topRatedMovies,
    nowPlayingMovies,
  } = useSelector((state: RootState) => state.movies);

  const { token } = useSelector((state: RootState) => state.notification);
  const dispatch: AppDispatch = useDispatch();

  const requestUserPermission = async () => {
    if (Platform.OS == 'android')
      PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
    const authStatus = await messaging().requestPermission();
    const token = await messaging().getToken();
    dispatch(setToken(token));
    console.log('anahrtarr', token);
  };

  useEffect(() => {
    requestUserPermission();
    dispatch(getPopulerMovies({ page: 1 }));
    dispatch(getTopRatedMovies({ page: 2 }));
    dispatch(getNowPlayingMovies({ page: 3 }));
    dispatch(getUpComingMovies({ page: 4 }));
  }, []);

  useEffect(() => {
    // uygulma açıkken
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      if (token) {
        dispatch(
          addNewNotification({
            id: remoteMessage.messageId,
            title: remoteMessage.notification?.title,
            description: remoteMessage.notification?.body,
            show: false,
            value: remoteMessage?.data?.movieId,
            sentTime: remoteMessage.sentTime,
          }),
        );
        dispatch(
          addNotificationDatabase({
            id: remoteMessage.messageId,
            userId: token,
            title: remoteMessage.notification?.title,
            description: remoteMessage.notification?.body,
            show: false,
            value: remoteMessage.data?.movieId,
            sentTime: remoteMessage.sentTime,
          }),
        );
      }
    });
    // uygulama kapalıyken
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        const link = remoteMessage?.data?.link;

        if (link && typeof link === 'string') {
          Linking.openURL(link);
        } else {
          console.log('Link yok veya geçersiz', remoteMessage);
        }
      });

    // uygulama arka plandayken
    messaging().onNotificationOpenedApp(remoteMessage => {
      const link = remoteMessage?.data?.link;

      if (link && typeof link === 'string') {
        Linking.openURL(link);
      } else {
        console.log('Link yok veya geçersiz', remoteMessage);
      }
    });
    return unsubscribe;
  }, [token]);

  const section: SectionState[] = [
    {
      id: 1,
      sectionTitle: 'Populer',
      data: populerMovies,
      category: CATEGORIES.POPULER,
    },
    {
      id: 2,
      sectionTitle: 'Now Playing',
      data: nowPlayingMovies,
      category: CATEGORIES.NOWPLAYING,
    },
    {
      id: 3,
      sectionTitle: 'Top Rated',
      data: topRatedMovies,
      category: CATEGORIES.TOPRATED,
    },
    {
      id: 4,
      sectionTitle: 'Upcoming',
      data: upComingMovies,
      category: CATEGORIES.UPCOMING,
    },
  ];

  return (
    <View style={defaultScreenStyle.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={section}
        renderItem={({ item }) => (
          <Section
            data={item.data}
            title={item.sectionTitle}
            category={item.category}
          />
        )}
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
    fontSize: 30,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
});

export default Home;
