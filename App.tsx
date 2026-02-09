import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import RootNavigator from './src/router/rootNavigator';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { StatusBar } from 'react-native';
import { Colors } from './src/theme/Colors';
import { linking } from './src/utils/constant';

const App: React.FC = () => {
  // "vidFlix://movie/617126/"
  return (
    <Provider store={store}>
      <StatusBar backgroundColor={Colors.BLACK} />
      <NavigationContainer linking={linking}>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
