import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { SCREENS } from '../utils/router';
import BottomTabNavigator from './bottomTabNavigator';
import MovieList from '../screens/movies';
import { Colors } from '../theme/Colors';
import MovieDetail from '../screens/movies/movieDetail';
import Nottifications from '../screens/nottifications';
import Accounts from '../screens/account';
import Downloads from '../screens/downloads';

const Stack = createNativeStackNavigator();
const RootNavigator: React.FC = () => {
  return (
    <>
      <Stack.Navigator
        screenOptions={{
          headerBackTitle: 'Back',
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: Colors.BLACK },
          headerTintColor: Colors.WHITE,
          presentation: 'card',
          headerShown: true,
        }}
      >
        <Stack.Screen
          options={{ headerShown: false }}
          name={SCREENS.TAB}
          component={BottomTabNavigator}
        />

        <Stack.Screen name={SCREENS.MOVIELIST} component={MovieList} />
        <Stack.Screen
          options={{}}
          name={SCREENS.MOVIEDETAIL}
          component={MovieDetail}
        />
        <Stack.Screen
          name={SCREENS.NOTTIFICATIONS}
          component={Nottifications}
        />
        <Stack.Screen name={SCREENS.DOWNLOADS} component={Downloads} />
        <Stack.Screen name={SCREENS.ACCOUNTS} component={Accounts} />
      </Stack.Navigator>
    </>
  );
};

export default RootNavigator;
