// import React, { useEffect, useState } from "react";
// import { Text, View, Image, TouchableOpacity } from "react-native";
// import Header from "components/Header";
// import HeaderLanguage from "components/HeaderLanguage";
// import TitleText from "components/TitleText";
// import Button from "components/Button";
// import Colors from "constants/Colors";
// import SelectLanguageModal from "components/SelectLanguageModal";
// import { LanguageTranslation } from "utils/LanguageData";
// import { useRecoilValue, useSetRecoilState } from "recoil";
// import { ActivityIndicator } from "react-native-paper";
// import * as Localization from "expo-localization";
// import { analytics } from "services/analytics";
// import { useSegment } from "hooks/useSegment";
// import { styles } from "./styles";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useLazyQuery, useQuery } from "@apollo/client";
// import { LanguageData, TrackTypeData, BranchParamsList } from "services/state";
// import { GET_LANGUAGE_VARIABLES, GET_TRACK_TYPES } from "modules/Actions";

// interface Props {
//   navigation: any;
// }

// const OnboardingWelcome: React.FC<Props> = ({ navigation }) => {
//   const [languageSelection, setLanguageSelection] = useState(false);
//   const setTrackTypeData = useSetRecoilState(TrackTypeData);
//   const setLanguageData = useSetRecoilState(LanguageData);
//   const language = useRecoilValue(LanguageData);
//   const { Segment } = useSegment();
//   const [loading, setLoading] = useState(true);
//   const ParamsList: any = useRecoilValue(BranchParamsList);
//   const [userLanguage, { data, loading: langugaeLoading }] = useLazyQuery(
//     GET_LANGUAGE_VARIABLES,
//     {
//       fetchPolicy: "network-only",
//     }
//   );

//   const { data: trackhTypeData, loading: trackhTypeLoading } = useQuery(
//     GET_TRACK_TYPES,
//     {
//       fetchPolicy: "network-only",
//     }
//   );

//   const callLanguageApi = (languageCode: string) => {
//     userLanguage({
//       variables: { langCode: languageCode },
//     });
//   };

//   useEffect(() => {
//     if (trackhTypeData && !trackhTypeLoading) {
//       setTrackTypeData(trackhTypeData?.trackTypes);
//     }
//   }, [trackhTypeData, trackhTypeLoading]);

//   useEffect(() => {
//     let isMounted = true;
//     AsyncStorage.getItem("Language").then(async (data) => {
//       if (isMounted) {
//         if (data) {
//           if (data === "en" || data.toLocaleLowerCase() === "en-us") {
//             await AsyncStorage.setItem("Language", "en-us");
//             callLanguageApi("en-us");
//           } else {
//             await AsyncStorage.setItem("Language", "es-mx");
//             callLanguageApi("es-mx");
//           }
//         } else {
//           Localization.getLocalizationAsync()?.then((response) => {
//             const spanish = response?.locale?.substring(0, 2);
//             if (spanish === "es") {
//               callLanguageApi("es-mx");
//             } else {
//               callLanguageApi("en-us");
//             }
//           });
//         }
//       }
//     });
//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (data && !langugaeLoading) {
//       setLanguageData(data);
//       setLoading(false);
//     }
//   }, [data, langugaeLoading]);

//   const handleLanguage = () => {
//     setLanguageSelection(true);
//   };

//   const handlePress = () => {
//     analytics.track("get_started_clicked");
//     Segment?.cio?.trackAnonymous({
//       name: "get_started_clicked",
//     });
//     if (ParamsList?.orgHomePage || ParamsList?.trackId || ParamsList?.actionId) {
//       navigation.navigate("SignUpSocialScreen");
//     } else {
//       navigation.navigate("Onboarding1");
//     }
//   };

//   const handleNonResident = () => {
//     analytics.track("onboarding_not_an_LA_resident_clicked");
//     Segment?.cio?.trackAnonymous({
//       name: "onboarding_not_an_LA_resident_clicked",
//     });
//     navigation.navigate("OnboardingCityScreen", { key: "NonLA" });
//   };

//   return (
//     <View style={styles.LaGetStartedMain}>
//       {loading ? (
//         <ActivityIndicator
//           color={Colors.boldGreenGround}
//           size="small"
//           style={{ flex: 1 }}
//         />
//       ) : (
//         <>
//           <View
//             style={{
//               marginHorizontal: 26,
//               marginTop: 52,
//             }}
//           >
//             <HeaderLanguage
//               right
//               title={"DASHBOARD.EARTH"}
//               onPressLangugae={handleLanguage}
//               onPressBack={() => {}}
//             />
//             <SelectLanguageModal
//               Visibility={languageSelection}
//               Navigation={navigation}
//               onPressBack={() => {
//                 setLanguageSelection(false);
//               }}
//             />
//             <Header
//               title="DASHBOARD.EARTH"
//               titleStyle={styles.LaGetStartedHeader}
//             />
//           </View>
//           <Image
//             style={styles.LaGetStartedImg}
//             resizeMode="cover"
//             source={require("../../assets/images/OnboardingFirst.png")}
//           />
//           <TitleText style={styles.LaGetStartedDes}>
//             {LanguageTranslation("ONBOARDING_SCREEN_ONE", language)}
//           </TitleText>
//           <Button
//             style={styles.LaGetStartedButton}
//             type="primary"
//             label={LanguageTranslation(
//               "onboarding_screen_one_button",
//               language
//             )}
//             onPress={() => handlePress()}
//           />
//           <TouchableOpacity
//             style={styles.LaGetStartedBtn}
//             onPress={handleNonResident}
//           >
//             <Text style={styles.LaGetStartedSubTitle}>
//               {LanguageTranslation("NOT_AN_LA_RESIDENT", language)}
//             </Text>
//           </TouchableOpacity>
//         </>
//       )}
//     </View>
//   );
// };
// export default OnboardingWelcome;

import React, { useEffect, useState } from "react";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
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
import { useLazyQuery } from "@apollo/client";
import { GET_LANGUAGE_VARIABLES } from "modules/Actions";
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



// /////////adding
 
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

///////Ending


  return (
    <View style={styles.Container}>
      <ImageBackground
        source={require("../../assets/images/Vector_Onboarding.png")}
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
          {LanguageTranslation("ONBOARDING_SCREEN_YOUR_GUIDE", language) ||
            "Your guide to climate resilience in Los Angeles"}
        </Text>
      </ImageBackground>
      <View style={styles.bottomAreaContainer}>
        <TouchableOpacity
          onPress={() => {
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
            analytics.track("get_started_clicked");
            Segment?.cio?.trackAnonymous({
              name: "get_started_clicked",
            });
            navigation.navigate("OnboardingScreenFirst");
          }}
          lable={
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