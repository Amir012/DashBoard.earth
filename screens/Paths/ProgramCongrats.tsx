import Colors from "constants/Colors";
import Typography from "constants/Typography";
import React from "react";
import { View, Text, Image } from "react-native";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { LanguageData, OwnerID, TrackId } from "services/state";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./styles";

interface Props {
  route: any
}

const ProgramCongrats: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation();
  const language = useRecoilValue(LanguageData);
  const setOwnerId = useSetRecoilState(OwnerID);
  const setTrackId = useSetRecoilState(TrackId);
  setOwnerId(route?.params?.data?.ownerId);
  setTrackId(route?.params?.data?.id);
  const mainScreen = LanguageTranslation("PROGRAMS", language);
  return (
    <View style={{ flex: 1, backgroundColor: Colors.boldBlue }}>
      <View style={styles.congratsMain}>
        <View>
          <Text style={[styles.congratsHeaderTitle, Typography.Headinglarge]}>
            {LanguageTranslation("SUCCESS", language)}
          </Text>
          <Text style={[styles.congratsDescription, Typography.HeadingSmall]}>
            {LanguageTranslation("YOU_JOINED", language)} {route?.params?.data?.localeStrings?.name}
            {'.'} {LanguageTranslation("JOIN_PROGRAM_CONFIRMATION", language)}
          </Text>
        </View>
        <Image
          style={styles.congratsImage}
          resizeMode="cover"
          source={require("../../assets/images/PlantWatering1.5.png")}
        />
        <Button
          style={styles.congratsBtn}
          label={LanguageTranslation("GET_STARTED", language)}
          onPress={() => {
            navigation.replace("Root", {
              screen: mainScreen ? mainScreen : "Programs",
              params: {
                child: {
                  trackNameWithoutLocale: route?.params?.data?.localeStrings?.name,
                  ownerName: route?.params?.data?.owner?.displayName,
                  trackName: route?.params?.data?.localeStrings?.name,
                  ownerId: route?.params?.data?.ownerId,
                  trackId: route?.params?.data?.id,
                  trackItem: route?.params?.data,
                  previousScreen: "ProgramCongrats",
                },
              },
            });
          }}
        />
      </View>
    </View>
  );
};
export default ProgramCongrats;
