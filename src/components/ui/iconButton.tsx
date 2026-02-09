import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { IconButtonProps } from '../../models/ui/iconButtonProps';
import { Colors } from '../../theme/Colors';

const IconButton: React.FC<IconButtonProps> = ({ title, icon, onPress }) => {
  return (
    <TouchableOpacity onPress={() => onPress()} style={styles.container}>
      {icon}
      <Text style={styles.label}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.WHITE1,
  },
});

export default IconButton;
