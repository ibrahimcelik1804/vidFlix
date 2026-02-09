import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '../../theme/Colors';
import { NotificationProps } from '../../models/ui/notificationProps';
import { Clock, Notification } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../../utils/router';
import moment from 'moment';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { readNotification } from '../../store/slices/notificationSlice';
import { updateNotification } from '../../store/actions/notificationActions';

const NottificationCard: React.FC<NotificationProps> = ({ notification }) => {
  const navigation = useNavigation();
  const dispatch: AppDispatch = useDispatch();
  return (
    <Pressable
      onPress={() => {
        dispatch(readNotification(notification.id));
        dispatch(updateNotification(notification.notificationId));
        navigation.navigate(SCREENS.MOVIEDETAIL, { movieId: notification.value });
      }}
      style={styles.container}
    >
      <View style={{ marginRight: 30 }}>
        <Notification color={Colors.WHITE} size={60} />
        {notification.show === false && <View style={styles.dot}></View>}
      </View>
      <View style={{ flex: 1, marginVertical: 5 }}>
        <Text style={styles.label}>{notification.title}</Text>
        <Text style={styles.description}>{notification.description}</Text>
      </View>
      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <Clock size="35" color={Colors.WHITE} />
        <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 5 }}>
          <Text style={{ fontSize: 16, color: Colors.WHITE, fontWeight: '700' }}>
            {moment(notification?.sentTime).format('HH:mm')}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginBottom: 15,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.WHITE1,
  },
  description: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.GRAY3,
  },
  dot: {
    width: 15,
    height: 15,
    backgroundColor: Colors.RED4,
    borderRadius: 10,
    position: 'absolute',
    right: 10,
    top: 10,
  },
});

export default NottificationCard;
