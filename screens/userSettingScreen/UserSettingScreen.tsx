import React, { useEffect, useState} from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  ScrollView,
  Image,
} from "react-native";
import { default as ProgressImage } from "react-native-image-progress";
import { styles } from "./styles";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
  UserInfo,
} from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import CustomBackButton from "screens/youScreen/components/CustomBackButton";
import SettingButton from "./components/SettingButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import CustomLanguageButton from "./components/CustomLanguageButton";
import CustomNotificationPreferenceButton from "./components/CustomNotificationPreferenceButton";
import LogoutModal from "components/LogoutModal";
import Colors from "constants/Colors";
import { CURRENT_USER_DATA } from "modules/Auth";
import { useQuery } from "@apollo/client";
import TitleText from "components/TitleText";
import { ActivityIndicator } from "react-native-paper";

interface Props {
  navigation: any;
}

const UserSettingScreen: React.FC<Props> = ({ navigation }) => {
  const setUserInfo = useSetRecoilState(UserInfo);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const { Segment } = useSegment();
  const [handlePopUp, setHandlePopUp] = useState(false);
  const languages = useRecoilValue(LanguageData);
  const [language, setLanguage] = useState("");
  const [meTabModal, setmeTabModal] = useState(false);
  const [firstLetter, setFirstLetter] = useState();
  const [secondLetter, setSecondLetter] = useState();
  useEffect(() => {
    (async () => {
      const localStoreLanguage = await AsyncStorage.getItem("Language");
      if (localStoreLanguage) {
        setLanguage(localStoreLanguage);
      } else {
        const { locale } = await Localization.getLocalizationAsync();
        const spanish = locale.substring(0, 2);
        if (spanish === "es") {
          await AsyncStorage.setItem("Language", "es-mx");
          setLanguage("es-mx");
        } else {
          await AsyncStorage.setItem("Language", "en-us");
          setLanguage("en-us");
        }
      }
    })();
  }, []);

  const handleEnglish = () => {
    (async () => {
      await AsyncStorage.setItem("Language", "en-us");
      analytics.track("language_selected_settings", {
        language_code: "en-us",
      });
      analytics.getPeople()?.set({
        language_code: "en-us",
      });
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "en-us",
        email: loggedInUserEmail,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "en-us",
        },
      });
      setLanguage("en-us");
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };
  const handleSpenish = () => {
    (async () => {
      await AsyncStorage.setItem("Language", "es-mx");
      analytics.track("language_selected_settings", {
        language_code: "es-mx",
      });
      analytics.getPeople().set({
        language_code: "es-mx",
      });
      Segment?.cio?.identify(loggedInUserId, {
        language_code: "es-mx",
        email: loggedInUserEmail,
      });
      Segment?.cio?.track(loggedInUserId, {
        name: "language_selected_settings",
        data: {
          language_code: "es-mx",
        },
      });
      setLanguage("es-mx");
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    })();
  };

  const handleBackNavigation = () => {
    navigation.goBack();
  };
  const handleNeigbhorhoodNavigation = () => {
    navigation.navigate("NeighborhoodScreen", { data: "meTab" });
  };
  const handleResetPasswordNavigation = () => {
    navigation.navigate("ResetPasswordScreen");
  };
  const handleDeleteAccountNavigation = () => {
    navigation.navigate("AccountDeletionScreen");
  };
  const handleFormDownload = () => {
    navigation.navigate("FormDownload");
  };
  const handleNotNow = () => {
    setHandlePopUp(false);
  };
  const handleGoToSetting = () => {
    Linking.openSettings();
    setHandlePopUp(false);
  };

  const Close = () => {
    setmeTabModal(false);
    // setmeTabScreen(false);
  };
  const { data: userImpactData } = useQuery(CURRENT_USER_DATA, {
    fetchPolicy: "network-only",
  });
  const handleProfilePicture = () => {
    navigation.navigate("userAvatarScreen", {
      userImpactData,
      loggedInUserId,
    });
  };
  useEffect(() => {
    if (userImpactData?.getCurrentUser?.displayName) {
      const array = userImpactData?.getCurrentUser?.displayName?.split(" ");
      setFirstLetter(array[0]?.charAt(0)?.toUpperCase());
      setSecondLetter(array[1]?.charAt(0)?.toUpperCase());
    }
    setUserInfo(userImpactData)
  }, [userImpactData]);
  return (
    <View style={styles.settingMain}>
      <ScrollView
        style={styles.userSettingScroll}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <CustomBackButton
          containerStyle={styles.backButton}
          disable
          onPress={handleBackNavigation}
        />
        <Text style={styles.youScreenUserName}>
          {userImpactData?.getCurrentUser?.displayName
            ? `${LanguageTranslation("HEY", languages)} ${
                userImpactData?.getCurrentUser?.displayName
              }`
            : null}
        </Text>

        <TouchableOpacity
          style={{ alignSelf: "center", width: 90, height: 90 }}
          onPress={handleProfilePicture}
        >
          {userImpactData?.getCurrentUser?.profilePicture?.url ? (
            <ProgressImage
              renderIndicator={() => (
                <ActivityIndicator color={Colors.boldGreenGround} />
              )}
              resizeMode="cover"
              style={styles.youScreenUserProfile}
              borderRadius={100}
              source={{
                uri: userImpactData?.getCurrentUser?.profilePicture?.url,
              }}
            />
          ) : (
            <View style={styles.youScreenNameView}>
              <TitleText style={styles.nameTitle}>
                {firstLetter || secondLetter
                  ? `${firstLetter}${secondLetter}`
                  : null}
              </TitleText>
            </View>
          )}
           <Image
            style={styles.plusButton}
            source={require("../../assets/images/plusButton.png")}
          />
        </TouchableOpacity>
        <View style={{ marginTop: 20 }}>
          <CustomLanguageButton
            language={language}
            onPressEnglish={() => handleEnglish()}
            onPressSpanish={() => handleSpenish()}
          />
        </View>
        <CustomNotificationPreferenceButton
          handlePopUp={handlePopUp}
          onPressHandelNotNow={handleNotNow}
          onPressHandlePopup={() => setHandlePopUp(true)}
          onPressHandleGoToSetting={handleGoToSetting}
        />
        <SettingButton
          onPress={handleNeigbhorhoodNavigation}
          title={LanguageTranslation("EDIT_NEIGHBORHOOD", languages) || "Edit"}
          description={LanguageTranslation(
            "EDIT_NEIGHBORHOOD_SUBTITLE",
            languages
          )}
        />
        <SettingButton
          onPress={handleResetPasswordNavigation}
          title={LanguageTranslation("RESET_PASSWORD", languages)}
          description={LanguageTranslation(
            "RESET_YOUR_PASSWORD_TEXT",
            languages
          )}
        />
        <SettingButton
          onPress={handleFormDownload}
          title={LanguageTranslation("FORMS_DOWNLOAD_CAP", languages)}
          description={LanguageTranslation("FORM_DOWNLOAD_TEXT", languages)}
        />
        <View style={{paddingHorizontal: 40, paddingVertical: 30}}>
          <TouchableOpacity
            style={{
              width: "85%",
              borderRadius: 30,
              height: 45,
              backgroundColor: Colors.primaryGround900,
              alignSelf: "center",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() => setmeTabModal(true)}
          >
            <Text
              style={styles.logout_text}
            >
              {LanguageTranslation("LOGOUT", language) || "LOGOUT"}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.deleteOpacity]}
          onPress={() => {
            handleDeleteAccountNavigation();
          }}
        >
          <Text style={styles.deleteText}>
            {LanguageTranslation("DELETE_ACCOUNT", languages)}
          </Text>
        </TouchableOpacity>
        <LogoutModal
          navigation={navigation}
          hide={() => Close()}
          isVisible={meTabModal}
          // meTabClick={meTabScreen}
        />
      </ScrollView>
    </View>
  );
};
export default UserSettingScreen;
