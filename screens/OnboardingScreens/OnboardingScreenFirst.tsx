import { ScrollView, Text, TouchableOpacity, View, Image } from "react-native";
import React, { useEffect, useState } from "react";
import Takeaction from "../../assets/svg/Takeaction.svg";
import Mobile from "../../assets/svg/Mobile.svg";
import Flower from "../../assets/svg/flower.svg";
import { styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import Constants from "expo-constants";
import Arrow from "../../assets/svg/Arrow.svg";
import global from "services/global";
import { useLazyQuery } from "@apollo/client";
import { GET_LANGUAGE_VARIABLES } from "modules/Actions";
import * as Localization from "expo-localization";
import AsyncStorage from "@react-native-async-storage/async-storage";
import HeaderLanguage from "components/HeaderLanguage";
import SelectLanguageModal from "components/SelectLanguageModal";
interface Props {
  navigation: any;
}

const OnboardingScreenFirst: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);
  const [languageSelection, setLanguageSelection] = useState(false);
  const { Segment } = useSegment();

  useEffect(() => {
    analytics.track("splash_screen_viewed");
    Segment?.cio?.trackAnonymous({ name: "splash_screen_viewed" });
  }, []);

  const setLanguageData = useSetRecoilState(LanguageData);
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
    }
  }, [data, langugaeLoading]);

  const handleLanguage = () => {
    setLanguageSelection(true);
  };

  return (
    <View style={styles.onboardingContainer}>
      <ScrollView>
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
        <TouchableOpacity style={styles.logo}>
          <Image
            style={{ height: 75, width: 75 }}
            source={require("../../assets/images/DBE_Logo.png")}
          />
        </TouchableOpacity>
        <View>
          {Constants?.manifest2?.extra?.expoClient?.extra?.API_URL ===
            "https://api.stage.dbe.la/graphql" ||
          Constants?.manifest?.extra?.API_URL ===
            "https://api.stage.dbe.la/graphql" ? (
            <Text style={styles.titleText}>Stage-DB Sprint33 (3 Feb)</Text>
          ) : null}
        </View>
        <View style={styles.inerContainer}>
          <Text style={styles.actionTrack}>
            {LanguageTranslation("ONBOARDING_SCREEN_TAKE_ACTION", language) ||
              "Take action."}
          </Text>
          <Takeaction />
        </View>
        <View style={styles.inerContainer}>
          <Mobile />
          <Text style={[styles.actionTrack, { paddingLeft: 30 }]}>
            {LanguageTranslation("ONBOARDING_SCREEN_TRACK_IMPACT", language) ||
              "Track impact."}
          </Text>
        </View>
        <View style={styles.inerContainer1}>
          <Text style={styles.actionTrack}>
            {LanguageTranslation("ONBOARDING_SCREEN_GET_REWARDED", language) ||
              "Get rewarded."}
          </Text>
          <Flower />
        </View>
        <View style={styles.continueBtnContainer}>
          <TouchableOpacity
            style={styles.Continue_Button}
            onPress={() => {
              global.onBoardingNotification = true;
              analytics.track("onboarding_take_action_complete");
              Segment?.cio?.trackAnonymous({
                name: "onboarding_take_action_complete",
              });
              navigation.navigate("OnboardingScreenSecond");
            }}
          >
            <Text style={styles.Continuetext1}>
              {LanguageTranslation(
                "ONBOARDING_SCREEN_CONTINUE_BUTTON",
                language
              ) || "Continue"}
            </Text>
            <Arrow style={styles.arrowButton1} />
          </TouchableOpacity>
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
            <Text style={styles.Login} numberOfLines={2}>
              {LanguageTranslation("SIGN_UP_ALREADY_LOG_IN", language) ||
                "Already have an account? Log in"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default OnboardingScreenFirst;
