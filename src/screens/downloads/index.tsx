import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { defaultScreenStyle } from '../../styles/defoultScreenStyle';
import { Colors } from '../../theme/Colors';
import Header from '../../components/ui/header';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { getDownloandList } from '../../store/actions/movieActions';
import { DocumentDownload } from 'iconsax-react-nativejs';
import DownloadCard from '../../components/downloads/downloandCard';

const Downloads: React.FC = ({ route, navigation }) => {
  const { token } = useSelector((state: RootState) => state.notification);

  const { downloandList, downloandPending } = useSelector(
    (state: RootState) => state.movies,
  );
  const dispatch: AppDispatch = useDispatch();
  useEffect(() => {
    dispatch(getDownloandList(token));
  }, []);

  return (
    <View style={defaultScreenStyle.container}>
      {downloandPending ? (
        <View>
          <ActivityIndicator color={'red'} size={'large'} />
        </View>
      ) : (
        <FlatList
          keyExtractor={item => item.docId}
          ListEmptyComponent={
            <View>
              <DocumentDownload color={Colors.RED3} size={50} />
            </View>
          }
          data={downloandList}
          renderItem={({ item }) => <DownloadCard movie={item} />}
        />
      )}
    </View>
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
    color: Colors.RED3,
  },
});

export default Downloads;
