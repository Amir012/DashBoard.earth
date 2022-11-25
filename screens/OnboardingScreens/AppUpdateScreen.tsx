import React from 'react';
import { ScrollView, View, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from 'components/Header';
import TitleText from 'components/TitleText';
import Button from 'components/Button';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';
import { styles } from './styles';
import Colors from 'constants/Colors';
import { LanguageData } from 'services/state';
import { useRecoilValue } from 'recoil';
import { LanguageTranslation } from 'utils/LanguageData';

interface Props {
  route: any;
  navigation: any;
}
const AppUpdateScreen: React.FC<Props> = () => {
  const language = useRecoilValue(LanguageData);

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
          {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language) ?
            <TitleText style={styles.updateOnboardingText}>
              {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language)}
            </TitleText>
            :
            <TitleText style={styles.updateOnboardingText}>
              Please update the app{'\n'} to continue using {'\n'}Dashboard. earth
            </TitleText>
          }
          <View style={styles.updateBottomContent}>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              type="primary"
              label={LanguageTranslation("APPBUILD_UPDATE_BUTTON", language) || "Update"}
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
