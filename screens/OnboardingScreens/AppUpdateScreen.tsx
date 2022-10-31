import React from 'react';
import { ScrollView, View, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from 'components/Header';
import TitleText from 'components/TitleText';
import Button from 'components/Button';
import { images } from 'assets/images';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';
import { styles } from './styles';

interface Props {
  route: any;
  navigation: any;
}
const AppUpdateScreen: React.FC<Props> = () => {
  const updateHandler = () => {
    if (Platform.OS === 'ios') {
      const APPLE_PACKAGE_NAME = '1444355623'; //APPLE ID HERE
      Linking.openURL(`https://apps.apple.com/us/app/apple-store/id${APPLE_PACKAGE_NAME}`);
    } else {
      const GOOGLE_PACKAGE_NAME = Constants?.manifest2?.extra?.expoClient?.android?.package;
      Linking.openURL(`market://details?id=${GOOGLE_PACKAGE_NAME}`);
    }
  };

  return (
    <SafeAreaView style={styles.updateContainer}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.updateHeader}
          titleStyle={styles.updateHeaderTitle}
        />
        <View style={styles.updateContent}>
          <Image source={images.onboarding1} />
          <TitleText style={styles.updateOnboardingText}>
            Please update{'\n'} the app to {'\n'}continue using {'\n'}Dashboard Earth
          </TitleText>
          <View style={styles.updateBottomContent}>
            <Button
              type="primary"
              label="update"
              onPress={() => {
                updateHandler();
              }}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default AppUpdateScreen;
