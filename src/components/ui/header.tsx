import { ArrowCircleLeft, ArrowCircleLeft2 } from 'iconsax-react-nativejs';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../theme/Colors';
import { Height } from '../../utils/constant';
import { useNavigation } from '@react-navigation/native';

interface Title {
  title: string;
}
const Header: React.FC<Title> = ({ title }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <ArrowCircleLeft color={Colors.WHITE} size={35} />
      </TouchableOpacity>

      <Text style={styles.label}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Height * 0.05,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 5,
    marginTop:Height * 0.05,
  },
  label: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },

  back: { position: 'absolute', left: 0 },
});

export default Header;
