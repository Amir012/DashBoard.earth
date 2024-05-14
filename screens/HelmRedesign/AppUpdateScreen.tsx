import React from "react";

import NetInfo from "@react-native-community/netinfo";
import { StackScreenProps } from "@react-navigation/stack";
import Constants from "expo-constants";
import * as Linking from "expo-linking";
import * as Updates from "expo-updates";
import { fetchUpdateAsync, reloadAsync } from "expo-updates";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import { ProgressBar } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRecoilValue } from "recoil";

import Button from "components/Button";
import Header from "components/Header";
import TitleText from "components/TitleText";
import Colors from "constants/Colors";
import Typography from "constants/Typography";
import { RootStackParamList } from "navigation/HelmRedesign/types";
import { LanguageData } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import SplashImage from "assets/svg/splash_image.svg";

type Props = StackScreenProps<RootStackParamList, "AppUpdateScreen">;

export function AppUpdateScreen({ navigation }: Props) {
  const [progress, setProgress] = React.useState(0);
  const [isUpdating, setUpdating] = React.useState(true);

  const language = useRecoilValue(LanguageData);

  const getUpdates = async () => {
    try {
      await fetchUpdateAsync();
      await reloadAsync();
    } catch (e) {
      setUpdating(false);
    }
  };

  const checkAppUpdates = async () => {
    if (!__DEV__) {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();

        if (isAvailable) {
          getUpdates();
        } else {
          navigation.replace("LoadingScreen");
        }
      } catch (error) {}
    } else {
      navigation.replace("LoadingScreen");
    }
  };

  React.useEffect(() => {
    const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
      if (!state.isConnected) {
        navigation.navigate("NetworkErrorScreen");
      }
    });

    const timer = setInterval(() => {
      if (progress <= 1) {
        setProgress((prevProgress) => prevProgress + 0.1);
      } else {
        clearInterval(timer);
        navigation.replace("LoadingScreen");
      }
    }, 1000);

    checkAppUpdates();

    return () => {
      clearInterval(timer);
      unsubscribeNetInfo();
    };
  }, []);

  const updateHandler = React.useCallback(() => {
    if (Platform.OS === "ios") {
      const APPLE_PACKAGE_NAME = "1444355623"; //APPLE ID HERE
      Linking.openURL(
        `https://apps.apple.com/us/app/apple-store/id${APPLE_PACKAGE_NAME}`
      );
    } else {
      const GOOGLE_PACKAGE_NAME =
        Constants?.manifest2?.extra?.expoClient?.android?.package;
      Linking.openURL(`market://details?id=${GOOGLE_PACKAGE_NAME}`);
    }
  }, []);

  if (isUpdating) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.warmNeutralGround }}>
        <View
          style={{
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            position: "absolute",
            borderRadius: 30,
          }}
        >
          <SplashImage />
        </View>
        <View
          style={{ position: "absolute", bottom: "10%", alignSelf: "center" }}
        >
          <ProgressBar
            progress={progress}
            color={Colors.BottomGreen} // You can change the color as needed
            style={{
              width: 317,
              height: 10,
              borderRadius: 10,
              borderColor: "black",
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.updateContainer}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        <Header
          title="DASHBOARD.EARTH"
          containerStyle={styles.updateHeader}
          titleStyle={styles.updateHeaderTitle}
        />
        <View style={styles.updateContent}>
          {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language) ? (
            <TitleText style={styles.updateOnboardingText}>
              {LanguageTranslation("APPBUILD_UPDATE_MESSAGE", language)}
            </TitleText>
          ) : (
            <TitleText style={styles.updateOnboardingText}>
              Please update the app{"\n"} to continue using {"\n"}Dashboard.
              earth
            </TitleText>
          )}
          <View style={styles.updateBottomContent}>
            <Button
              style={{ backgroundColor: Colors.lightGreen }}
              type="primary"
              label={
                LanguageTranslation("APPBUILD_UPDATE_BUTTON", language) ||
                "Update"
              }
              onPress={updateHandler}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  updateHeader: {
    marginTop: 71,
  },
  updateContainer: {
    flex: 1,
    backgroundColor: Colors.warmNeutralGround,
  },
  updateHeaderTitle: {
    ...Typography.SubHeader1,
    color: Colors.primaryGround900,
  },
  updateContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 15,
    marginTop: 65,
  },
  updateBottomContent: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 25,
    marginBottom: 58,
  },
  updateOnboardingText: {
    ...Typography.SubHeader1,
    textAlign: "center",
    color: Colors.primaryGround900,
    marginHorizontal: 26,
    textTransform: "none",
  },
});
