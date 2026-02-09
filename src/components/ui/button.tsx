import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ButtonProps } from '../../models/ui/buttonProps';

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  color,
  titleColor,
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress()}
      style={[styles.container, { backgroundColor: color }]}
    >
      <Text style={[styles.label, { color: titleColor }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Button;
