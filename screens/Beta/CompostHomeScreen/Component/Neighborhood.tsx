import React from "react";
import { View, Text, Image } from "react-native";
import { styles } from "../styles";
import { useRecoilValue } from "recoil";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData, LoggedInUserId } from "services/state";
import InviteUsers from "components/InviteUsers";
import { analyticsService } from "services/analytics";

const NeighborhoodCard: React.FC = ({}) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const onInvitePress = () => {
    analyticsService.track({
      event: "MVP_neighborhood_tab_invite_clicked",
      userId: loggedInUserId,
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.mainContainer}>
        <Image
          style={{
            height: 47,
            width: 47,
            alignSelf: "center",
            justifyContent: "center",
          }}
          source={require("../../../../assets/images/Wrench.png")}
        />
        <View style={{ marginTop: 20 }}>
          <Text style={styles.YourImpact_card_Text}>
            {LanguageTranslation(
              "NEIGHBORHOOD_UNDER_CONSTRUCTION_HEADER",
              language
            )}
          </Text>
          <Text style={styles.NeighborHood_text}>
            {LanguageTranslation(
              "NEIGHBORHOOD_UNDER_CONSTRUCTION_BODY",
              language
            )}
          </Text>
        </View>
      </View>
      <View style={styles.mainContainer}>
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
export default NeighborhoodCard;
