import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../theme/Colors';
import { SectionTitleProps } from '../../models/ui/sectionTitleProps';

const SectionTitle: React.FC<SectionTitleProps> = ({ title, onPress }) => {

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.seeall}>See All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
    flexDirection: 'row',

    width: '100%',
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.WHITE,
  },
  seeall: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GREEN6,
  },
});

export default memo(SectionTitle);
