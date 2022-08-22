import React from 'react';
import { ScrollView, View, Image, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import TitleText from '../../components/TitleText';
import Button from '../../components/Button';
import Colors from '../../constants/Colors';
import { RouteProp } from '@react-navigation/native';
import { images } from '../../assets/images';
import { ParamList } from '../../navigation/tabs/types';
import { StackNavigationProp } from '@react-navigation/stack';
import * as Linking from 'expo-linking';
import Constants from 'expo-constants';

interface Props {
  route: RouteProp<ParamList, 'AppUpdateScreen'>;
  navigation: StackNavigationProp<ParamList, 'AppUpdateScreen'>;
}

const AppUpdateScreen: React.FC<Props> = ({ navigation }) => {
  const updateHandler = () => {
    if (Platform.OS === 'ios') {
      const APPLE_PACKAGE_NAME = '1444355623'; //APPLE ID HERE
      Linking.openURL(`https://apps.apple.com/us/app/apple-store/id${APPLE_PACKAGE_NAME}`);
    } else {
      const GOOGLE_PACKAGE_NAME = Constants?.manifest?.android?.package;
      Linking.openURL(`market://details?id=${GOOGLE_PACKAGE_NAME}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.header}
          titleStyle={styles.headerTitle}
        />
        <View style={styles.content}>
          <Image source={images.onboarding1} />
          <TitleText style={styles.onboardingText}>
            Please update{'\n'} the app to {'\n'}continue using {'\n'}Dashboard Earth
          </TitleText>
          <View style={styles.bottomContent}>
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

const styles = StyleSheet.create({
  header: {
    marginTop: 25,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.lightGround400,
  },
  headerTitle: {
    fontSize: 24,
    color: Colors.onboardingTitle,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
  },
  bottomContent: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
    paddingHorizontal: 25,
  },
  onboardingText: {
    textAlign: 'center',
    fontSize: 32,
    padding: 15,
    fontWeight: 'bold',
    color: Colors.textColor,
    textTransform: 'none',
  },
});
export default AppUpdateScreen;
