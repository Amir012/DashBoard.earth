import Colors from "constants/Colors";
import Typography from "constants/Typography";
import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import { useRecoilState, useSetRecoilState } from "recoil";
import { JoinNewPath, LanguageData, OwnerID, TrackId } from "services/state";
import { useNavigation } from "@react-navigation/native";

const ProgramCongrats: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation();
  const { ProgramDetails } = route?.params;
  const language = useRecoilState(LanguageData);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setJoinNewPath = useSetRecoilState(JoinNewPath);
  const setTrackId = useSetRecoilState(TrackId);
  setOwnerId(route?.params?.data?.ownerId);
  setTrackId(route?.params?.data?.id);
  const mainScreen = LanguageTranslation("PROGRAMS", language[0]);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.boldBlue }}>
      <View style={styles.congratsMain}>
        <View>
          <Text style={[styles.congratsHeaderTitle, Typography.Headinglarge]}>
            {LanguageTranslation("SUCCESS", language[0])}
          </Text>
          <Text style={[styles.congratsDescription, Typography.HeadingSmall]}>
            {LanguageTranslation(
              "ONBOARDING_SCREEN_TEN_DESCRIPTION",
              language[0]
            )}
          </Text>
        </View>
        <Image
          style={styles.congratsImage}
          resizeMode="cover"
          source={require("../../assets/images/PlantWatering1.5.png")}
        />
        <Button
          style={styles.congratsBtn}
          label={LanguageTranslation("GET_STARTED", language[0])}
          onPress={() => {
            setJoinNewPath(true);
            if (ProgramDetails) {
              navigation.navigate("ProgramDiscoveryList");
            }
            if (!ProgramDetails) {
              navigation.navigate("Root", {
                screen: mainScreen ? mainScreen : "Programs",
                params: {
                  child: {
                    trackName: route?.params?.data?.localeStrings?.name,
                    ownerId: route?.params?.data?.ownerId,
                    trackId: route?.params?.data?.id,
                    trackItem: route?.params?.data,
                    previousScreen: "ProgramCongrats",
                  },
                },
              });
            }
          }}
        />
      </View>
    </View>
  );
};
export default ProgramCongrats;
