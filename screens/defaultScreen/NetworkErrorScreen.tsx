import React, { useState } from 'react';
import { Text } from 'react-native';
import Button from 'components/Button';
import Screen from 'components/Screen';
import Colors from 'constants/Colors';
import NetInfo from '@react-native-community/netinfo';
import { reloadAsync } from 'expo-updates';
import LoadingButton from 'components/LoadinButton';
import { styles } from './styles';

interface Props {
  navigation: any
}

const NetworkErrorScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);

  NetInfo.addEventListener(state => {
    if (state.isConnected) {
      reloadAsync();
    }
  });

  const HandlePress = () => {
    setLoading(true);
    NetInfo.fetch().then((state) => {
      if (state.isConnected) {
        reloadAsync();
        setLoading(false);
      } else {
        setLoading(false);
      }
    });
  };
  return (
    <Screen style={{ flex: 1, backgroundColor: Colors.waterGreen, justifyContent: 'center' }}>
      <Text style={styles.title}>
        Oops! Something went wrong. Please check your internet connection and try again.
      </Text>
      {loading ? (
        <LoadingButton containerStyle={styles.btn} />
      ) : (
        <Button style={styles.btn} onPress={HandlePress} label="Try Again" />
      )}
    </Screen>
  );
};
export default NetworkErrorScreen;
