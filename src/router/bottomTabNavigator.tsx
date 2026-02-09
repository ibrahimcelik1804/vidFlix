import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { SCREENS } from '../utils/router';
import Home from '../screens/home';
import Search from '../screens/search';
import Downloads from '../screens/downloads';
import BottomTabIcons from '../components/router/bottomTabIcons';
import { Colors } from '../theme/Colors';
import MyList from '../screens/myList';
import { NotificationBing } from 'iconsax-react-nativejs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const Tab = createBottomTabNavigator();

const BottomTabNavigator: React.FC = ({ route }: any) => {
  const navigation = useNavigation();
  const { notifications } = useSelector((state: RootState) => state.notification);
  const countNotification = notifications.filter(n => n.show === false).length;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ size, color, focused }) => (
          <BottomTabIcons name={route.name} color={color} size={size} focused={focused} />
        ),
        tabBarStyle: {
          backgroundColor: Colors.BLACK,
          height: 70,
        },
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: Colors.BLACK },
        headerTintColor: Colors.WHITE,
        headerTitleStyle: { fontSize: 22, fontWeight: 'bold' },
        tabBarLabelStyle: { color: Colors.WHITE, fontSize: 16 },
      })}
    >
      <Tab.Screen
        options={{
          headerRight: () => (
            <Pressable
              style={{ marginRight: 12 }}
              onPress={() => navigation.navigate(SCREENS.NOTTIFICATIONS)}
            >
              <NotificationBing color={Colors.WHITE1} size={37} />
              {countNotification != 0 && (
                <View style={styles.box}>
                  <Text style={styles.label}>{countNotification}</Text>
                </View>
              )}
            </Pressable>
          ),
        }}
        name={SCREENS.HOME}
        component={Home}
      />
      <Tab.Screen name={SCREENS.MYLIST} component={MyList} />
      <Tab.Screen name={SCREENS.SEARCH} component={Search} />
      <Tab.Screen name={SCREENS.DOWNLOADS} component={Downloads} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    backgroundColor: Colors.RED4,
    width: 21,
    height: 21,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',

    right: -6,
    top: 1,
  },
  label: {
    color: Colors.WHITE,
    fontSize: 17,
    fontWeight: 600,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 2,
    lineHeight: 10,
  },
});
