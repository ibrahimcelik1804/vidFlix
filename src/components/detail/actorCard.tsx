import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { ActorProps } from '../../models/ui/actorProp';
import { IMAGE_BASE_URL } from '../../service/url';
import { Width } from '../../utils/constant';
import { Colors } from '../../theme/Colors';

const ActorCard: React.FC<ActorProps> = ({ actor }) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.imageWrapper,
          {
            borderColor:
              actor.gender === 0
                ? Colors.PURPLE2
                : actor.gender === 1
                ? Colors.RED4
                : actor.gender === 2
                ? Colors.BLUE3
                : 'white',
          },
        ]}
      >
        <Image
          style={styles.image}
          source={{ uri: `${IMAGE_BASE_URL}${actor?.profile_path}` }}
        />
      </View>

      <Text numberOfLines={2} style={styles.label}>
        {actor?.name?.replace(' ', '\n')}
      </Text>
    </View>
  );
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
    color: Colors.WHITE1,
    textAlign: 'center',
    marginVertical: 8,
  },
  image: {
    width: Width / 3 - 24,
    height: Width / 3 - 24,
    borderRadius: 10000,
  },
  imageWrapper: {
    borderWidth: 6,
    borderRadius: 999, 
    padding: 2, 
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ActorCard;
