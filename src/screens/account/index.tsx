import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';

const Accounts: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Acoount</Text>
      <Text style={styles.title}>Acoount</Text>
      <Text style={styles.title}>Acoount</Text>
    </SafeAreaView>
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
    flex: 1,
    textAlign: 'center',
   
  },
});

export default Accounts;
