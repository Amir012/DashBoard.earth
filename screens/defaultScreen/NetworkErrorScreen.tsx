import React, { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import Button from 'components/Button';
import Screen from 'components/Screen';
import Colors from 'constants/Colors';
import Typography from 'constants/Typography';
import NetInfo from '@react-native-community/netinfo';
import LoadingButton from 'components/LoadinButton';

const NetworkErrorScreen: React.FC<Props> = ({ navigation }) => {
  const [loading, setLoading] = useState(false);

  const HandlePress = () => {
    setLoading(true);
    NetInfo.fetch().then((state) => {
      if (state.isConnected) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'GetStarted' }],
        });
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
const styles = StyleSheet.create({
  title: {
    ...Typography.HeadingMedium,
    marginHorizontal: 26,
    color: Colors.primaryGround900,
  },
  btn: {
    marginTop: 100,
    backgroundColor: Colors.lightGreen,
    marginHorizontal: 26,
  },
});
export default NetworkErrorScreen;
