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

  const handleTermsPress = () => {
    navigation.navigate("WebView", {
      uri: defaultLanguage == "es-mx" ? EsTermsURI : termsURI,
    });
  };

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

  const setPadding = () => {
    let paddingHorizontal = 0;
    if (locationItem?.length <= 0) {
      if (!isDropdownActive && selectedLocation) {
        paddingHorizontal = 35;
        return;
      }
      paddingHorizontal = 35;
    } else if (selectedLocation) {
      paddingHorizontal = 35;
    } else if (!isDropdownActive && locationItem?.length > 0) {
      paddingHorizontal = 35;
    }
    return paddingHorizontal;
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
      <TouchableWithoutFeedback onPress={handleScreenPress}>
        <KeyboardAvoidingView
          behavior={"position"}
          keyboardVerticalOffset={verticalOffset}
          enabled
        >
          <View>
            <Image
              source={require("../../assets/images/DBE_Logo.png")}
              style={styles.LogoDefault}
            />
            <View>
              <View style={[styles.textView, { marginTop: 25 }]}>
                <Text style={styles.WelcomeText}>
                  {LanguageTranslation("ONBOARDING_WELCOME_TITLE", language) ||
                    "You've got the wills.\nWe've got the ways."}
                </Text>
                <Text
                  style={[styles.findText, styles.findInertext]}
                  numberOfLines={3}
                >
                  {LanguageTranslation(
                    "ONBOARDING_WELCOME_SUBTITLE",
                    language
                  ) ||
                    "Find climate actions with rewards and incentives in your area."}
                </Text>
              </View>
            </View>
            <View
              style={[
                styles.dropdownContainer,
                {
                  backgroundColor: isDropdownActive
                    ? Colors.warmNaturalType
                    : Colors.warmNaturalType,
                },
              ]}
            >
              {!isDropdownActive && (
                <View
                  style={{
                    position: "absolute",
                    start: 0,
                    paddingTop:  Platform.OS ==='android' ? 15 : 22,
                    paddingBottom: 20,
                    paddingHorizontal: 20,
                    alignSelf: "flex-start",
                  }}
                >
                  <Icon name="search" size={24} color={Colors.black} />
                </View>
              )}

              {isDropdownActive && locationItem?.length <= 0 && (
                <View
                  style={{
                    position: "absolute",
                    start: 0,
                    paddingTop:  Platform.OS ==='android' ? 15 : 22,
                    paddingHorizontal: 20,
                    alignSelf: "flex-start",
                  }}
                >
                  <Icon name="search" size={24} color={Colors.black} />
                </View>
              )}

              <SearchableDropdown
                onItemSelect={(item: any) => handleSignin(item)}
                containerStyle={{
                  paddingHorizontal: 20,
                  paddingVertical: Platform.OS ==='android' ? 0 : 5,
                  flex: isDropdownActive ? 1 : 0,
                }}
                selectedItems={selectedLocation}
                itemTextStyle={styles.itemText}
                items={LA}
                textInputStyle={styles.textInputContainer}
                itemsContainerStyle={styles.itemContainer}
                itemStyle={{
                  paddingVertical: 5,
                  paddingHorizontal: 0,
                }}
                resetValue={false}
                placeholderTextColor={Colors.black}
                textInputProps={{
                  placeholder: !isDropdownActive
                    ? LanguageTranslation(
                        "ONBOARDING_FIND_YOUR_NEIGHBOURHOOD",
                        language
                      ) + "  "
                    : "",
                  underlineColorAndroid: "transparent",
                  style: {
                    paddingVertical: Platform.OS === 'android' ? 8 : 15,
                    color: Colors.black,
                    ...Typography.ButtonCopy,
                    borderBottomWidth: isDropdownActive ? 0.3 : 0,
                    width: "100%",
                    paddingHorizontal: setPadding(),
                  },
                }}
                underlineColorAndroid="transparent"
                onBlur={() => {
                  setSelectedLocation(null);
                  setLocationItem("");
                  setIsDropdownActive(false);
                }}
                onFocus={() => {
                  setIsDropdownActive(true);
                }}
                onChangeText={(text: any) => setLocationItem(text)}
                listProps={{
                  nestedScrollEnabled: true,
                }}
              />
            </View>
          </View>
          <View style={styles.bottomBackgroundLayera}>
            <View
              style={{
                paddingHorizontal: 20,
                marginTop: 60,
                flex: 1,
                justifyContent: "center",
                alignSelf: "center",
              }}
            >
              <View style={styles.notLaFlow}>
                <Text style={styles.notLaText}>
                  {LanguageTranslation(
                    "ONBOARDING_NOT_AN_LA_RESIDENT",
                    language
                  ) || "Don't live in LA ?"}
                </Text>
                <TouchableOpacity onPress={handleNonResident}>
                  <Text
                    style={[
                      styles.notLaText,
                      { textDecorationLine: "underline" },
                    ]}
                  >
                    {" "}
                    {LanguageTranslation(
                      "ONBOARDING_NOT_AN_LA_RESIDENT_CLICK_HERE",
                      language
                    ) || "Click here"}
                  </Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={{ marginTop: 10 }}
                onPress={handleTermsPress}
              >
                <Text
                  numberOfLines={2}
                  style={[
                    styles.termCondition,
                    { textDecorationLine: "underline" },
                  ]}
                >
                  {LanguageTranslation("Email_password_terms", language) ||
                    "By using the app, you agree to our Terms and Conditions"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </ImageBackground>
  );
};

export default AnonymousLogin;
