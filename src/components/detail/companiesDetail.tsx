import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { DetailMovie } from '../../models/ui/detailMovie';
import { Colors } from '../../theme/Colors';
import { IMAGE_BASE_URL } from '../../service/url';
import { Width } from '../../utils/constant';

const CompaniesDetail: React.FC<DetailMovie> = ({ movie }) => {
  return (
    <View>
      <View style={{ flexDirection: 'row', marginVertical: 5 }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{movie?.title}</Text>
          <Text style={styles.label}>{movie?.id}</Text>
    
          <Text style={styles.date}>{movie?.release_date}</Text>
        </View>
      </View>
      <ScrollView horizontal style={{ flexDirection: 'row', gap: 20 }}>
        {movie?.production_companies?.map(c => (
          <View style={styles.container} key={c.id}>
            <Image
              style={{
                width: Width * 0.12,
                height: Width * 0.12,
                backgroundColor: Colors.WHITE1,
                padding: 5,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 5,
              }}
              source={{ uri: `${IMAGE_BASE_URL}${c?.logo_path}` }}
            />
            <Text numberOfLines={1} style={styles.logoname}>
              {c?.name}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    flex: 1,
    alignItems: 'center',
    margin: 5,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.WHITE1,
    textAlign: 'left',
  },
  date: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GRAY3,
    textAlign: 'left',
    flex: 1,
    marginVertical: 8,
  },
  logoname: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.WHITE1,
    textAlign: 'left',
    flex: 1,
    marginVertical: 8,
  },
});

export default CompaniesDetail;
