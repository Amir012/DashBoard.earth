import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React, { useCallback } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import ShareCircle from "assets/svg/ShareCircle.svg";

import Plant from "../assets/svg/PottedPlant.svg";
import Streak from "../assets/svg/Streak.svg";
import { useQuery } from "@apollo/client";
import { GET_IMPACT_BY_TAG } from "modules/Objects";
import { getDataTags } from "utils/impact";
import { sharingService } from "services/sharing";
import { imageUrlToBase64 } from "utils/image";
import { analyticsService } from "services/analytics";
import { useSprouts } from "context/SproutsProvider";

interface Props {
  isVisible: any;
  hide: any;
  userActionWeek: number;
  onButtonPress: (value: any) => void;
}
const CompostImpactModal: React.FC<Props> = ({
  isVisible,
  hide,
  userActionWeek,
  onButtonPress,
}) => {
  const { currentStreak } = useSprouts();
  const dataTags = getDataTags(userActionWeek);
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const { data: impactData } = useQuery(GET_IMPACT_BY_TAG, {
    variables: { tags: dataTags ?? [] },
    fetchPolicy: "no-cache",
  });

  const onSharePress = useCallback(async () => {
    if (impactData && impactData?.impacts?.nodes?.length > 0) {
      const impact = impactData?.impacts?.nodes[0];
      const description = LanguageTranslation("MVP_IMPACT_SHARE", language);
      const response = await imageUrlToBase64(impact?.image?.url);
      sharingService.share(response, description, description);
    }
    analyticsService.track({
      event: "clicked_social_media_share",
      userId: loggedInUserId,
    });
  }, [impactData]);

  return (
    <Modal
      hasBackdrop={false}
      isVisible={isVisible}
      onBackdropPress={hide}
      style={{
        justifyContent: "flex-end",
        margin: 0,
        backgroundColor: "#25383788",
      }}
    >
      <View style={styles.container}>
        <View>
          <Image
            style={styles.image}
            source={require("../assets/images/eco-recycle_360.gif")}
            resizeMode={"contain"}
          />
        </View>
        <View>
          <Text style={styles.textHeading}>
            {LanguageTranslation("REWARDS_SHEET_HEADER", language)}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {currentStreak ?
            <View style={styles.leftBadge}>

              <View style={styles.spout_view}>
                <Streak />
                <Text style={styles.sprout_text}>
                  {`${currentStreak} ${LanguageTranslation("MVP_STREAK_COUNTER", language)}`}
                </Text>
              </View>
            </View>
            : null}
          <View style={styles.spout_view}>
            <Plant />
            <Text style={styles.sprout_text}>
              {LanguageTranslation("REWARDS_SHEET_POINT_EARNED", language)}
            </Text>
          </View>
        </View>

        <View>
          <Text style={styles.text}>
            {LanguageTranslation("REWARDS_SHEET_BODY", language)}
          </Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.button_view}
            onPress={() => onButtonPress(true)}
          >
            <Text style={styles.modal_button}>
              {LanguageTranslation("REWARDS_SHEET_CTA", language)}
            </Text>
          </TouchableOpacity>
          {impactData ? (
            <TouchableOpacity onPress={onSharePress} style={styles.share}>
              <ShareCircle />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </Modal>
  );
};

export default CompostImpactModal;

const styles = StyleSheet.create({
  share: { paddingLeft: 11 },
  actions: { flexDirection: "row", paddingBottom: 50 },
  container: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    paddingTop: 13,
    padding: 16,
    paddingHorizontal: 32,
  },
  image: {
    height: 170,
    width: 160,
    marginBottom: 20,
  },
  textHeading: {
    ...Typography.Nice_work,
    color: Colors.primaryGround900,
  },
  title: {
    color: Colors.warmNeutralGround,
    ...Typography.Notifications,
    textAlign: "center",
    marginHorizontal: 20,
  },
  text: {
    textAlign: "center",
    paddingTop: 32,
    paddingBottom: 40,
    paddingHorizontal: 4,
    ...Typography.gilroy_medium,
    color: Colors.primaryGround900,
  },
  badges: { flexDirection: 'row' },
  leftBadge: {
    paddingRight: 4,
  },
  spout_view: {
    flexDirection: "row",
    paddingHorizontal: 10,
    height: 34,
    borderWidth: 1.24,
    borderRadius: 100,
    justifyContent: "center",
    borderColor: "#EEEFEF",
    alignItems: "center",
  },
  button_view: {
    flex: 1,
    ...Typography.gilroy_medium,
    backgroundColor: Colors.primaryGround900,
    height: 56,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  modal_button: {
    color: Colors.white,
    ...Typography.Actiontitles,
  },
  sprout_text: {
    ...Typography.sprout_Text,
    color: Colors.primaryGround900,
    paddingLeft: 10,
  },
});
