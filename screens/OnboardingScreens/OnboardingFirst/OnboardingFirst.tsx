import React from "react";
import { Text, View, StyleSheet, Platform } from "react-native";
import { OnboardingBackground } from "../components/OnboardingBackground";
import { PrimaryButton } from "../components/PrimaryButton";
import { LinkPrimaryButton } from "../components/LinkPrimaryButton";
import { DashboardLogo } from "../components/Dashboard-logo";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import OnboardingHeading from "../components/OnboardingHeading";
interface Props {
  naviagtion:any;
}

const OnboardingFirst = ({ navigation }: Props) => {
  const language = useRecoilValue(LanguageData);
  return (
      <View style={styles.main_container}>
        <DashboardLogo LogoStyle={styles.LogoDefault} />
        <OnboardingHeading
        container_style={styles.text_Container}
          title_style={styles.Welcome_heading}
          des_style={styles.Description}
          title={LanguageTranslation("SPLASH_SCREEN_HEADER",language)}
          description={ LanguageTranslation("SPLASH_SCREEN_BODY",language)}
        />
       <View style={{zIndex:1}}>
       <PrimaryButton onPress={
      ()=>navigation.navigate("Onboarding2")
        } buttonStyle={styles.get_started} title={
          LanguageTranslation("SPLASH_SCREEN_CTA",language)} />
       </View>
        <LinkPrimaryButton
          onPress={()=>{navigation.navigate("BetaSocialSignUp");}}
          text={LanguageTranslation("ENTRY_LOG_IN",language)}
          first_text={LanguageTranslation("ENTRY_ALREADY_HAVE_AN_ACCOUNT",language)}
        />
         <Text style={styles.notLA} numberOfLines={4}>
            {LanguageTranslation("ENTRY_NOT_AN_LA_RESIDENT", language)}
          </Text>
        <OnboardingBackground/>
      </View>
  );
};
const styles = StyleSheet.create({
  main_container:{flex:1,backgroundColor: Colors.white},
  loginButton: {
    flexDirection: "row",
    alignSelf: "center",
    alignItems: "center",
    marginHorizontal: 26,
    marginBottom: 20,
    marginTop: "4%",
  },
  text_Container:{
    marginTop:'15%',
    paddingHorizontal:39,
  },
  LogoDefault: {
    marginTop: Platform.OS === "ios" ? "25%" : "10%",
    height: 80,
    width: 80,
    justifyContent: "center",
    alignSelf: "center",
  },
  Welcome_heading:{
    ...Typography.giloryBold_55_line60,
    letterSpacing:0.25,
    color:Colors.primaryGround900,
  },
  Description:{
    ...Typography.gilroy_semibold_32_384,
    color:Colors.primaryGround900,
    paddingVertical:"8%",
    paddingRight:10,
  },
  get_started:{
    backgroundColor:Colors.compost_green,
    justifyContent: "center",
    alignItems: "center",
    alignSelf:'center',
    width: 335,
    height:60,
    paddingVertical: 15,
    borderRadius: 40,
    marginTop:10,
  },
  notLA:{
    position:'absolute',
    bottom:22,
    zIndex:1,
    color:Colors.white,
    opacity:0.9,
    textDecorationLine:'underline',
    ...Typography.gilroyBold_16_line21,
    letterSpacing:0.48,
    textAlign:'center',
    alignSelf:'center',
  }
});
export { OnboardingFirst };
