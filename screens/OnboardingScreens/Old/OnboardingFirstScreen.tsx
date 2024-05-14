// import React, { useCallback, useState } from "react";
// import {
//   ScrollView,
//   View,
//   ImageBackground,
//   Dimensions,
//   Platform,
// } from "react-native";
// import Header from "components/Header";
// import HeaderLanguage from "components/HeaderLanguage";
// import TitleText from "components/TitleText";
// import Button from "components/Button";
// import { analytics } from "services/analytics";
// import { useSegment } from "hooks/useSegment";
// import { sharedStyles } from "./shared";
// import SelectLanguageModal from "components/SelectLanguageModal";
// import { LanguageTranslation } from "utils/LanguageData";
// import { useRecoilValue } from "recoil";
// import { LanguageData } from "services/state";
// import { styles } from "./styles";

// interface Props {
//   navigation: any;
// }

// const OnboardingFirstScreen: React.FC<Props> = ({ navigation }) => {
//   const { Segment } = useSegment();
//   const [languageSelection, setLanguageSelection] = useState(false);
//   const language = useRecoilValue(LanguageData);

//   const handleGetStarted = useCallback(() => {
//     analytics.track("onboarding_sign_up_clicked");
//     Segment?.cio?.trackAnonymous({
//       name: "onboarding_sign_up_clicked",
//     });
//     analytics.track("onboarding_started");
//     Segment?.cio?.trackAnonymous({
//       name: "onboarding_started",
//     });
//     navigation.navigate("Loading");
//   }, []);

//   const handleSignIn = useCallback(() => {
//     analytics.track("onboarding_sign_in_clicked");
//     Segment?.cio?.trackAnonymous({
//       name: "onboarding_sign_in_clicked"
//     });
//     navigation.navigate("SignIn");
//   }, []);

//   const handleLanguage = () => {
//     setLanguageSelection(true);
//   };

//   return (
//     <ImageBackground
//       style={styles.LaFirstScreenBackImg}
//       resizeMode={"cover"}
//       source={require("../../../assets/images/getStartedBackground.png")}
//     >
//       <ScrollView bounces={false} style={{ marginTop: 32 }}>
//         <View style={{ marginHorizontal: 26, marginTop: 20 }}>
//           <HeaderLanguage
//             right
//             title={"DASHBOARD.EARTH"}
//             onPressLangugae={handleLanguage}
//           />
//           <SelectLanguageModal
//             Visibility={languageSelection}
//             Navigation={navigation}
//             onPressBack={() => {
//               setLanguageSelection(false);
//             }}
//           />
//         </View>
//         <Header
//           title="DASHBOARD.EARTH"
//           titleStyle={styles.LaFirstScreenHeader}
//         />
//         <View
//           style={{
//             justifyContent: "flex-end",
//             height: Dimensions.get("screen").height - 130,
//           }}
//         >
//           <TitleText style={styles.LaFirstScreenTitle}>
//             {LanguageTranslation("ONBOARDING_SCREEN_TWO", language)}
//           </TitleText>
//           <View style={styles.LaFirstScreenButtonView}>
//             <Button
//               type="primary"
//               label={LanguageTranslation("SIGN_UP", language)}
//               style={sharedStyles.btn}
//               labelStyle={sharedStyles.btnLabel}
//               onPress={handleGetStarted}
//             />
//             <Button
//               label={LanguageTranslation("SIGN_IN", language)}
//               style={sharedStyles.onboardingFirstSignInBtn}
//               labelStyle={sharedStyles.btnLabel}
//               onPress={handleSignIn}
//             />
//           </View>
//         </View>
//       </ScrollView>
//     </ImageBackground>
//   );
// };
// export default OnboardingFirstScreen;
