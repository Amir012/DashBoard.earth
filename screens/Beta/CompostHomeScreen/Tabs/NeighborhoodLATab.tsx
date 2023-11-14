import InviteUsers from "components/InviteUsers";
import React from "react";
import { View, Image, StyleSheet, ImageBackground, Text } from "react-native";
import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";
import Typography from "constants/Typography";
const NeighborhoodLATab: React.FC = ({}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onInvitePress = () => {
    analyticsService.track({
      event: "MVP_city_tab_invite_clicked",
      userId: loggedInUserId,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <ImageBackground
          source={require("../../../../assets/images/LOS_ANGELOS.png")}
          style={styles.backgroundImage}
          borderRadius={16}
        />
        <View style={styles.cardContent}>
          <Text style={styles.cardValueText}>74%</Text>
          <Text style={styles.cardDescriptionText}>
            of waste diverted from the LA landfill
          </Text>
        </View>
      </View>
      <View style={styles.invite}>
        <InviteUsers
          buttonText={LanguageTranslation("COMPOST_MVP_INVITE_CTA", language)}
          headerText={LanguageTranslation(
            "COMPOST_MVP_INVITE_HEADER",
            language
          )}
          subHeaderText={LanguageTranslation(
            "COMPOST_MVP_INVITE_BODY",
            language
          )}
          onInvitePress={onInvitePress}
        />
      </View>
    </View>
  );
};

export default NeighborhoodLATab;

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16 },
  imageContainer: { paddingBottom: 12 },
  image: {
    width: "100%",
    aspectRatio: 361 / 460,
    height: undefined,
  },
  cardDescriptionText: {
    paddingHorizontal: "15%",
    color: "#FFFF",
    paddingTop: 2,
    ...Typography.giloryBold_16_line19,
    textAlign: "center",
  },
  cardValueText: {
    color: "#FFFF",
    fontSize: 116,
    fontWeight: "700",
    fontFamily: "gilroy-bold",
    lineHeight: 116,
  },
  cardContent: {
    flex: 1,
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundImage: {
    width: "100%",
    height: undefined,
    aspectRatio: 1,
  },
  card: {
    paddingTop: 12,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  invite: {
    width: "100%",
    backgroundColor: "#F6F7F7",
    marginTop: 7,
    marginBottom: 18,
    borderRadius: 8,
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
