import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import React, { useEffect, useState, useRef } from "react";
import * as Localization from "expo-localization";
import Typography from "constants/Typography";
import { TouchableOpacity } from "react-native-gesture-handler";
import { EsTermsURI, termsURI } from "services/links";
import { styles, verticalOffset } from "./styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, afterAuthDataState } from "services/state";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import SearchableDropdown from "../../components/Searchable_dropdown";
import Icon from "react-native-vector-icons/EvilIcons";
import Colors from "constants/Colors";
import { LA } from "../../components/Neighborhood";
import { KeyboardAvoidingView } from "react-native";
import Button from "components/Button";
interface Props {
  navigation: any;
}
const AnonymousLogin: React.FC<Props> = ({ navigation }) => {
  const [defaultLanguage, setDefaultLanguage] = useState();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isDropdownActive, setIsDropdownActive] = useState(false);
  const [locationItem, setLocationItem] = useState("");

  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();

  useEffect(() => {
    (async () => {
      let selectedLanguage = await AsyncStorage.getItem("Language");
      setDefaultLanguage(selectedLanguage);
    })();
  }, []);

  const handleSignin = (item: any) => {
    setLocationItem("");
    setIsDropdownActive(true);
    setSelectedLocation(item);
    (async () => {
      let neighbourhood_name = item?.neighborhood;
      let location = {
        lat: item?.coords?.lat,
        lng: item?.coords?.lng,
      };
      await AsyncStorage.setItem("neighbourhood_name", neighbourhood_name);
      await AsyncStorage.setItem("LOCATION", JSON.stringify(location));
      Segment?.cio?.trackAnonymous({
        name: "user_neighborhood",
        data: {
          neighborhood: item?.neighborhood,
        },
      });
      analytics.track("user_neighborhood", {
        neighborhood: item?.neighborhood,
      });
      analytics.getPeople().set({
        neighborhood: item?.neighborhood,
      });
      navigation.navigate("UserInterests");
    })();
    setSelectedLocation(null);
  };

  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem("Language").then(async (data) => {
      if (isMounted) {
        if (data) {
          if (data === "en" || data.toLocaleLowerCase() === "en-us") {
            await AsyncStorage.setItem("Language", "en-us");
          } else {
            await AsyncStorage.setItem("Language", "es-mx");
          }
        } else {
          Localization.getLocalizationAsync()?.then(async (response) => {
            const spanish = response?.locale?.substring(0, 2);
            if (spanish === "es") {
              await AsyncStorage.setItem("Language", "es-mx");
            } else {
              await AsyncStorage.setItem("Language", "en-us");
            }
          });
        }
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };

  const handleScreenPress = () => {
    Keyboard.dismiss();
    setSelectedLocation(null);
    setIsDropdownActive(false);
  };


  useEffect(() => {
    if (!isDropdownActive) {
      setLocationItem("");
    }
  }, [isDropdownActive]);

  return (
    <ImageBackground
      source={require("../../assets/images/Neighborhood_background.png")}
      style={{ flex: 1 }}
      resizeMode="stretch"
    >
      <View style={{flex:1}}>
        <Image
          source={require("../../assets/images/DBE_Logo.png")}
          style={styles.LogoDefault}
        />
        <View>
          <View style={[styles.textView, { marginTop: "7%" }]}>
            <Text style={styles.WelcomeText}>
              {LanguageTranslation("ONBOARDING_WELCOME_TITLE", language) ||
                "Climate Solutions\n for Angelenos"}
            </Text>
            <Text
              style={[styles.findText, styles.findInertext]}
              numberOfLines={3}
            >
              {LanguageTranslation("ONBOARDING_WELCOME_SUBTITLE", language) ||
                "Find local climate actions you can take to make LA cooler, greener, and more abundant."}
            </Text>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, paddingVertical: "7%" }}>
          <Button
            onPress={() => navigation.navigate("UserInterests")}
            style={styles.button_getStaeted}
            label={LanguageTranslation("ONBOARDING_GET_STARTED", language)|| "Get Started"}
          />
          <TouchableOpacity style={styles.notLaFlow} onPress={()=>navigation.navigate("SignIn")}>
            <Text style={styles.notLaText}>
              {LanguageTranslation("ONBOARDING_LOG_IN", language) ||
                "Already have an account? Login"}
            </Text>
            {/* <TouchableOpacity onPress={()=>navigation.navigate("SignIn")}>
              <Text
                style={[styles.notLaText, { textDecorationLine: "underline" }]}
              >
                {" "}
                {LanguageTranslation(
                  "",
                  language
                ) || "Log in"}
              </Text>
            </TouchableOpacity> */}
          </TouchableOpacity>
        </View>
        <View style={styles.bottomBackgroundLayera}>
          <View
            style={{
              paddingHorizontal: 20,
              flex: 1,
              justifyContent: "center",
              alignSelf: "center",
            }}
          >
            <TouchableOpacity style={styles.notLaFlow} onPress={handleNonResident}>
              <Text style={[styles.notLaText ,{textDecorationLine:'underline'}]}>
                {LanguageTranslation(
                  "ONBOARDING_NOT_AN_LA_RESIDENT",
                  language
                ) || "Don't live in LA ?"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default AnonymousLogin;
