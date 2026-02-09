import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CusModal: React.FC<Props> = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>CusModal</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
     },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color:"pink"
}});

export default CusModal;