import React, { useEffect, useState } from "react";
import { ImageBackground, Platform, Text, TouchableOpacity, View } from "react-native";
import { LanguageTranslation } from "utils/LanguageData";
import {LanguageData} from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { styles } from "./styles";
import ContinueButton from "./components/ContinueButton";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import * as Notifications from "expo-notifications";
import { useLazyQuery } from "@apollo/client";
import { GET_LANGUAGE_VARIABLES } from "modules/Actions";
import global from '../../../services/global'

// Templorary solution for Android 13+ for setting the channel before we get notification permission.
// This is because setNotificationChannelAsync resolves immediately after triggering the notification popup.
// https://github.com/expo/expo/issues/19735
if (Platform.OS === 'android'){
  Notifications.setNotificationChannelAsync('default', {
    name: 'default',
    importance: Notifications.AndroidImportance.MAX,
  });
}

interface Props {
  navigation: any;
}

const OnboardingGetStarted: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const [languageSelection, setLanguageSelection] = useState(false);
  const handleLanguage = () => {
    setLanguageSelection(true);
  };
  const { Segment } = useSegment();

  useEffect(() => {
    analytics.track("splash_screen_viewed");
    Segment?.cio?.trackAnonymous({ name: "splash_screen_viewed" });
  }, []);

  const setLanguageData = useSetRecoilState(LanguageData);
  const [loading, setLoading] = useState(true);
  const [userLanguage, { data, loading: langugaeLoading }] = useLazyQuery(
    GET_LANGUAGE_VARIABLES,
    {
      fetchPolicy: "network-only",
    }
  );

  const callLanguageApi = (languageCode: string) => {
    userLanguage({
      variables: { langCode: languageCode },
    });
  };

  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem("Language").then(async (data) => {
      if (isMounted) {
        if (data) {
          if (data === "en" || data.toLocaleLowerCase() === "en-us") {
            await AsyncStorage.setItem("Language", "en-us");
            callLanguageApi("en-us");
          } else {
            await AsyncStorage.setItem("Language", "es-mx");
            callLanguageApi("es-mx");
          }
        } else {
          Localization.getLocalizationAsync()?.then((response) => {
            const spanish = response?.locale?.substring(0, 2);
            if (spanish === "es") {
              callLanguageApi("es-mx");
            } else {
              callLanguageApi("en-us");
            }
          });
        }
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (data && !langugaeLoading) {
      setLanguageData(data);
      setLoading(false);
    }
  }, [data, langugaeLoading]);

  return (
    <View style={styles.Container}>
      <ImageBackground
        source={require("../../../assets/images/Vector_Onboarding.png")}
        style={styles.background}
      >
        <View style={styles.LanguageModalContainer}>
          <HeaderLanguage
            right
            title={"DASHBOARD.EARTH"}
            onPressLangugae={handleLanguage}
            onPressBack={() => {}}
          />
          <SelectLanguageModal
            Visibility={languageSelection}
            Navigation={navigation}
            onPressBack={() => {
              setLanguageSelection(false);
            }}
          />
        </View>

        <Text style={styles.HeadingTitle}>
          {LanguageTranslation("ONBOARDING_SCREEN_YOUR_GUIDE", language)}
        </Text>
      </ImageBackground>
      <View style={styles.bottomAreaContainer}>
        <TouchableOpacity
          onPress={() => {
            global.onBoardingFlow = true;
            global.onBoardingNotification = true;
            analytics.track("onboarding_sign_in_clicked");
            Segment?.cio?.trackAnonymous({
              name: "onboarding_sign_in_clicked",
            });
            navigation.navigate("SignIn");
          }}
        >
          <Text style={styles.alreadyLoginButton}>
            {LanguageTranslation("SIGN_UP_ALREADY_LOG_IN", language) ||
              "Already have an account? Log in"}
          </Text>
        </TouchableOpacity>
        <ContinueButton
          onPress={() => {
            global.onBoardingFlow = true;
            global.onBoardingNotification = true;
            analytics.track("get_started_clicked");
            Segment?.cio?.trackAnonymous({
              name: "get_started_clicked",
            });
            navigation.navigate("SignUpSocialScreen");
          }}
          label={
            LanguageTranslation(
              "ONBOARDING_SCREEN_CONTINUE_BUTTON",
              language
            ) || "Continue"
          }
        />
      </View>
    </View>
  );
};

export default OnboardingGetStarted;