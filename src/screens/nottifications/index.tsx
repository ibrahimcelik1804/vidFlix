import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Text, ActivityIndicator } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import NottificationCard from '../../components/nottification/nottificationCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { SCREENS } from '../../utils/router';
import Header from '../../components/ui/header';
import { getNotificationList } from '../../store/actions/notificationActions';
import { Colors } from '../../theme/Colors';

const Nottifications: React.FC = () => {
  const { notifications, token, pending } = useSelector((state: RootState) => state.notification);
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getNotificationList(token));
  }, []);
  console.log(notifications);
  return (
    <View style={defaultScreenStyle.container}>
      {pending === true ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <ActivityIndicator size={'large'} color={Colors.WHITE} />
        </View>
      ) : (
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          ListEmptyComponent={<Text style={styles.title}>Notification Not Found</Text>}
          data={notifications}
          renderItem={({ item }) => <NottificationCard notification={item} />}
        />
      )}
    </View>
  );
};
 

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    flex: 1,
  },
  title: {
    fontSize: 25,
    fontWeight: '500',
    color: 'white',
    textAlign: 'center',
  },
});

export default Nottifications;
