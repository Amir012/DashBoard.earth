import InviteUsers from "components/InviteUsers";
import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { useRecoilValue } from "recoil";
import { analyticsService } from "services/analytics";
import { LanguageData, LoggedInUserId } from "services/state";
import { LanguageTranslation } from "utils/LanguageData";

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
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require("../../../../assets/images/LosAngelesGraph.png")}
        />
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
  invite: {
    width: "100%",
    backgroundColor: "#F6F7F7",
    borderRadius: 8,
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
