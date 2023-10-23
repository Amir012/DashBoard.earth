import { Image, ScrollView, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { composttrack, LanguageData, LoggedInUserEmail, LoggedInUserId } from "services/state";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../../assets/svg/ProgressBarBeta_3.svg";
import NextIcon from "../../../assets/svg/NextIcon.svg";
import { analyticsService } from "services/analytics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation } from "@apollo/client";
import { ADD_USER_TO_PROGRAM, GET_USER_JOINED_TRACKS } from "modules/Program";
import { storageService } from "services/storage";
interface Props {
  navigation: any;
  route: any;
}
const YesForkScreen_2: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const loggedInUserEmail = useRecoilValue(LoggedInUserEmail);
  const compostTrack=useRecoilValue(composttrack);
  const data = route?.params?.data;
  const handleNavigation = () => {
    if (data === "yes") {
        if (compostTrack?.tracks?.nodes?.length > 0) {
          createTrackMembership(compostTrack?.tracks?.nodes[0]?.id);
        }else{
          navigation.navigate("BetaSocialSignUp")
        }
      analyticsService.track({
        event: "MVP_yes_flow_arrow_2_clicked",
        userId: loggedInUserId,
      });
    } else {
      analyticsService.track({
        event: "MVP_no_flow_arrow_2_clicked",
        userId: loggedInUserId,
      });
      navigation.navigate("YesForkScreen_3");
    }
  };
  const [createUserMembershipForComposttrack] =
  useMutation(ADD_USER_TO_PROGRAM);

  const createTrackMembership = async(trackId: any) => {
    await storageService.setCompostMVP("true")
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
    <View style={styles.main_container_fork}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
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
          source={require("../../../assets/images/Fork_Image3.png")}
        />
      </View>
      <View style={{ flex: 1, marginTop: 10 }}>
        <Text style={[styles.fork_body_2, styles.main_text_fork2]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_2_BODY_P1", language)
            : LanguageTranslation("ONBOARDING_NO_BODY_1", language)}
        </Text>
        <Text style={[styles.fork_body_2, styles.main_text_fork2]}>
          {data === "yes"
            ? LanguageTranslation("ONBOARDING_YES_2_BODY_P2", language)
            : LanguageTranslation("ONBOARDING_NO_BODY_2", language)}
        </Text>
      </View>
      </ScrollView>
      <View style={styles.Next_button_fork3}>
        <TouchableOpacity
          style={styles.next_Icon}
          onPress={handleNavigation}
        >
          <NextIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default YesForkScreen_2;
