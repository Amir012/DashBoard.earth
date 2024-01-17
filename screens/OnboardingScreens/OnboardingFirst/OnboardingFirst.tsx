import React from "react";
import {Text,View} from "react-native";
import { OnboardingBackground } from "../components/OnboardingBackground";
import { PrimaryButton } from "../components/PrimaryButton";
import { LinkPrimaryButton } from "../components/LinkPrimaryButton";
import { DashboardLogo } from "../components/Dashboard-logo";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import OnboardingHeading from "../components/OnboardingHeading";
import { analytics, analyticsService } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { TouchableOpacity } from "react-native-gesture-handler";
import styles from "./styles";
import useScreenHeight from "components/UserscreenHeight";
import { remoteConfigService } from "services/remoteConfig";
interface Props {
  naviagtion: any;
}

const OnboardingFirst = ({ navigation }: Props) => {
  const language = useRecoilValue(LanguageData);
  const isScreenHeightLessThan700 = useScreenHeight();
  const firstExperiment = remoteConfigService.getBoolean("experiment_1");
  const { Segment } = useSegment();
  const handleNavigation = () => {
    analyticsService.track({
      event: "get_started_clicked",
    });
    navigation.navigate("Onboarding2");
  };
  const handleNonResident = () => {
    analytics.track("onboarding_not_an_LA_resident_clicked");
    Segment?.cio?.trackAnonymous({
      name: "onboarding_not_an_LA_resident_clicked",
    });
    navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
  };
  const handleSignIn=()=>{
    analyticsService.track({ event: "onboarding_sign_in_clicked",userId:'' });
    navigation.navigate("CompostSignInScreen");
  }
  return (
    <View style={styles.main_container}>
      <DashboardLogo
        LogoStyle={isScreenHeightLessThan700 ? styles.logostyle : null}
      />
      <OnboardingHeading
        container_style={
          isScreenHeightLessThan700
            ? styles.smallDeviceTextContainer
            : styles.text_Container
        }
        title_style={styles.Welcome_heading}
        des_style={
          isScreenHeightLessThan700
            ? styles.Descriptionforsmalldevice
            : styles.Description
        }
        des_line={isScreenHeightLessThan700 ? 3 : 4}
        title={LanguageTranslation("SPLASH_SCREEN_HEADER", language)}
        description={firstExperiment?LanguageTranslation("SPLASH_SCREEN_BODY", language):LanguageTranslation("SPLASH_SCREENBODYB",language)}
      />
      <View style={{ zIndex: 1 }}>
        <PrimaryButton
          onPress={handleNavigation}
          buttonStyle={
            isScreenHeightLessThan700
              ? styles.smallScreenget_started
              : styles.get_started
          }
          title={LanguageTranslation("SPLASH_SCREEN_CTA", language)}
        />
      </View>
      <LinkPrimaryButton
        button_conatiner={
          isScreenHeightLessThan700 ? styles.button_container : null
        }
        onPress={handleSignIn}
        text={LanguageTranslation("ENTRY_LOG_IN", language)}
        first_text={LanguageTranslation(
          "ENTRY_ALREADY_HAVE_AN_ACCOUNT",
          language
        )}
      />
      <View style={styles.notLAContainer}>
        <TouchableOpacity style={styles.notLaFlow} onPress={handleNonResident}>
          <Text style={[firstExperiment?styles.notLaText:styles.notLAText_2]}>
            {LanguageTranslation("ENTRY_NOT_AN_LA_RESIDENT", language)}
          </Text>
        </TouchableOpacity>
      </View>
      {firstExperiment?
      <OnboardingBackground />:null}
    </View>
  );
};
export { OnboardingFirst };
