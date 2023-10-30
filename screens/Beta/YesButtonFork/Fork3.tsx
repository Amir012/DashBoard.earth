import { Animated, Image, Text, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import {
  composttrack,
  LanguageData,
  LoggedInUserEmail,
  LoggedInUserId,
} from "services/state";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../../assets/svg/ProgressBarBeta_4.svg";
import NextIcon from "../../../assets/svg/NextIcon.svg";
import Plus from "../../../assets/svg/Plus.svg";
import Minus from "../../../assets/svg/Minus.svg";
import Colors from "constants/Colors";
import { analyticsService } from "services/analytics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@apollo/client";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { storageService } from "services/storage";
import MarkDown from "components/MarkDown";
interface Props {
  navigation: any;
  route: any;
}
const YesForkScreen_3: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const data = route?.params?.data;
  const [text1, setText1] = useState(true);
  const [text2, setText2] = useState(true);
  const [text3, setText3] = useState(true);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const opacity1 = useRef(new Animated.Value(0)).current;
  const opacity2 = useRef(new Animated.Value(0)).current;
  const opacity3 = useRef(new Animated.Value(0)).current;
  const compostTrack = useRecoilValue(composttrack);
  useEffect(() => {
    const animation1 = Animated.timing(opacity1, {
      toValue: text1 ? 0 : 1, // Toggle opacity based on text1 state
      duration: 700, // Duration in milliseconds
      useNativeDriver: false, // Set to true for better performance on real devices
    });
    const animation2 = Animated.timing(opacity2, {
      toValue: text2 ? 0 : 1,
      duration: 700,
      useNativeDriver: false,
    });

    const animation3 = Animated.timing(opacity3, {
      toValue: text3 ? 0 : 1,
      duration: 700,
      useNativeDriver: false,
    });
    Animated.parallel([animation1, animation2, animation3]).start();
  }, [text1, text2, text3]);

  const handleText1 = () => {
    analyticsService.track({
      event: "MVP_no_flow_get_started_1_expanded",
      userId: loggedInUserId,
    });
    setText1(!text1);
  };

  const handleText2 = () => {
    analyticsService.track({
      event: "MVP_no_flow_get_started_2_expanded",
      userId: loggedInUserId,
    });
    setText2(!text2);
  };

  const handleText3 = () => {
    analyticsService.track({
      event: "MVP_no_flow_get_started_3_expanded",
      userId: loggedInUserId,
    });
    setText3(!text3);
  };
  const handleNext = () => {
    analyticsService.track({
      event: "MVP_no_flow_arrow_3_clicked",
      userId: loggedInUserId,
    });
    if (compostTrack?.tracks?.nodes?.length > 0) {
      createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
    } else {
      navigation.navigate("BetaSocialSignUp");
    }
  };
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const [createUserMembershipForComposttrack] =
    useMutation(ADD_USER_TO_PROGRAM);

  const createTrackMembership = async (trackId: any) => {
    await storageService.setCompostMVP("true");
    createUserMembershipForComposttrack({
      variables: {
        trackId,
        userId: loggedInUserId,
        joinedAt: new Date(),
      },
      refetchQueries: [GET_USER_JOINED_TRACKS],
    }).then((response: any) => {
      analyticsService.setMxpanelUserProfile({
        enrolled_in_MVP: true,
      });
      analyticsService.setCioUserProfile(loggedInUserId, {
        enrolled_in_MVP: true,
        email: loggedInUserEmail,
      });
      analyticsService.track({
        event: "enrolled_in_MVP",
        userId: loggedInUserId,
      });
      navigation.reset({
        index: 0,
        routes: [{ name: "CompostRoot" }],
      });
    });
  };

  return (
    <View style={{ flexGrow: 1, backgroundColor: Colors.white }}>
      <ScrollView style={styles.main_container_fork3}>
        <View style={{ marginTop: "10%", flexDirection: "row" }}>
          <View>
            <TouchableOpacity
              style={styles.back_button_touch}
              onPress={() => navigation.goBack()}
            >
              <BackIcon />
            </TouchableOpacity>
          </View>
          <View style={styles.progrssBar}>
            <ProgressBar width={"94%"} />
          </View>
        </View>
        <View style={styles.text_main_container}>
          <Image
            style={styles.ForkImage}
            resizeMode={"stretch"}
            source={require("../../../assets/images/Fork_Image4.png")}
          />
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <Text style={[styles.fork_body_3, styles.main_text_fork2]}>
            {LanguageTranslation("ONBOARDING_NO_3_HEADER", language)}
          </Text>
          <View style={styles.margin}>
            <TouchableOpacity
              style={styles.main_view}
              onPress={() => handleText1()}
            >
              <Text style={styles.fork3_text1}>
                {LanguageTranslation("ONBOARDING_NO_3_LIST_1", language)}
              </Text>
              {text1 === true ? (
                <Plus style={styles.IconMargin} />
              ) : (
                <Minus style={styles.IconMargin} />
              )}
            </TouchableOpacity>
            {text1 === false ? (
              <Animated.View style={{ opacity: opacity1 }}>
                <View style={styles.margin}>
                  <MarkDown
                    description={LanguageTranslation(
                      "ONBOARDING_NO_3_QUESTION_1",
                      language
                    )}
                  />
                  <MarkDown
                    description={LanguageTranslation(
                      "ONBOARDING_NO_3_ANSWER_1",
                      language
                    )}
                  />
                </View>
              </Animated.View>
            ) : null}
            <View style={styles.bottomLine}></View>
          </View>
        </View>
        <View style={styles.margin}>
          <TouchableOpacity
            style={styles.main_view}
            onPress={() => handleText2()}
          >
            <Text style={styles.fork3_text1}>
              {LanguageTranslation("ONBOARDING_NO_3_LIST_2", language)}
            </Text>
            {text2 === true ? (
              <Plus style={styles.IconMargin} />
            ) : (
              <Minus style={styles.IconMargin} />
            )}
          </TouchableOpacity>
          {text2 === false ? (
            <Animated.View style={{ opacity: opacity2 }}>
              <View style={styles.margin}>
                <MarkDown
                  description={LanguageTranslation(
                    "ONBOARDING_NO_3_QUESTION_2",
                    language
                  )}
                />
                <MarkDown
                  description={LanguageTranslation(
                    "ONBOARDING_NO_3_ANSWER_2",
                    language
                  )}
                />
              </View>
            </Animated.View>
          ) : null}
          <View style={styles.bottomLine}></View>
        </View>
        <View style={styles.margin}>
          <TouchableOpacity
            style={styles.main_view}
            onPress={() => handleText3()}
          >
            <Text style={styles.fork3_text1}>
              {LanguageTranslation("ONBOARDING_NO_3_LIST_3", language)}
            </Text>
            {text3 === true ? (
              <Plus style={styles.IconMargin} />
            ) : (
              <Minus style={styles.IconMargin} />
            )}
          </TouchableOpacity>
          {text3 === false ? (
            <Animated.View style={{ opacity: opacity3 }}>
              <View style={styles.margin}>
                <MarkDown
                  description={LanguageTranslation(
                    "ONBOARDING_NO_3_ANSWER_3",
                    language
                  )}
                />
                <Text style={styles.textDisplay_2}></Text>
              </View>
            </Animated.View>
          ) : null}
          <View style={[{ marginBottom: 30 }]}></View>
        </View>
      </ScrollView>
      <View style={styles.Next_button_fork3}>
        <TouchableOpacity style={styles.next_Icon} onPress={handleNext}>
          <NextIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default YesForkScreen_3;
