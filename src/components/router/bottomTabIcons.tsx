import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BottomTabIconProps } from '../../models/ui/bottomTabIconProps';
import {
  ArrowCircleDown2,
  Discover,
  HomeHashtag,
  SearchNormal,
} from 'iconsax-react-nativejs';
import { SCREENS } from '../../utils/router';
import { Colors } from '../../theme/Colors';

const BottomTabIcons: React.FC<BottomTabIconProps> = ({
  name,
  size,
  focused,
  color,
}) => {
  switch (name) {
    case SCREENS.HOME:
      return (
        <HomeHashtag
          size="28"
          color={Colors.WHITE}
          variant={focused ? 'Bold' : 'Linear'}
        />
      );
    case SCREENS.MYLIST:
      return (
        <Discover
          size="28"
            color={Colors.WHITE}
          variant={focused ? 'Bold' : 'Linear'}
        />
      );
    case SCREENS.SEARCH:
      return (
        <SearchNormal
          size="28"
            color={Colors.WHITE}
          variant={focused ? 'Bold' : 'Linear'}
        />
      );
    case SCREENS.DOWNLOADS:
      return (
        <ArrowCircleDown2
          size="28"
           color={Colors.WHITE}
          variant={focused ? 'Bold' : 'Linear'}
        />
      );
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
   
  },
});

export default BottomTabIcons;
