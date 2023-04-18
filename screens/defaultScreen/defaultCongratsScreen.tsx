import Colors from "constants/Colors";
import Typography from "constants/Typography";
import React from "react";
import { View, Text, Image, ScrollView } from "react-native";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import { useRecoilState, useRecoilValue } from "recoil";
import { FromYouTab, LanguageData } from "services/state";
import global from "../../services/global";
interface Props {
  route: any;
  navigation: any;
}

const DefaultCongratsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { trackId } = route?.params;
  const fromYouTab = useRecoilValue(FromYouTab);
  const language = useRecoilState(LanguageData);
  const handleSubmit = () => {
    if (fromYouTab) {
      navigation.goBack();
    } else {
      if (global.navigation_tap === "HomeScreen") {
        navigation.replace("Root", {
          screen: global.navigation_tap,
          params: {
            screen: global.navigation_tap,
          },
        });
      }
      else if (global.navigation_tap === "ActionFirstScreen") {
        alert(global.navigation_tap)
        navigation.replace("Root", {
          screen: LanguageTranslation("NAVBAR_ACTIONS_BUTTON", language) || "Actions",
          params: {
            screen: "ActionFirstScreen",
          },
        });
      }
      else if (
        global.navigation_tap === "PathDiscoverScreen" ||
        global.Programsdetail_navigation === "ProgramsDetail"
      ) {
        global.Programsdetail_navigation = "";
        navigation.replace("Root", {
          screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
          params: {
            screen: "ProgramsDetail",
            params: {
              trackId: trackId,
              // ownerId: orgId,
              trackItem: "",
            },
          },
        });
      } else if (global.navigation_tap === "LocalPartners") {
        global.meTabClicked = true;
        navigation.navigate(global.navigation_tap);
      } else {
        navigation.navigate(global.navigation_tap);
      }
    }
  };

  return (
    // <View style={{ flex: 1, backgroundColor: Colors.boldBlue }}>
    //   <ScrollView style={styles.congratsMain} showsVerticalScrollIndicator={false}>
    //     <Text style={[styles.congratsHeaderTitle, Typography.Headinglarge]}>
    //       {LanguageTranslation('ACTION_COMPLETION_TITLE', language[0])}
    //     </Text>
    //     <Text style={[styles.congratsDescription, Typography.HeadingSmall]}>
    //     {LanguageTranslation('ACTION_COMPLETION_SUBTITLE', language[0])}
    //     </Text>
    //     <Image
    //       style={styles.congratsImage}
    //       resizeMode="cover"
    //       source={require('../../assets/images/PlantWatering1.5.png')}
    //     />
    //     <Button
    //       style={styles.congratsBtn}
    //       label={LanguageTranslation('ACTION_COMPLETION_BUTTON', language[0])}
    //       onPress={handleSubmit}
    //     />
    //   </ScrollView>
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.warmNeutralGround,
        marginTop: 30,
      }}
    >
      <ScrollView
        style={styles.congratsMaindefault}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.congratsHeaderTitle1, Typography.Headinglarge]}>
          {LanguageTranslation("ACTION_COMPLETION_TITLE", language[0])}
        </Text>
        <View
          style={{ alignSelf: "center", marginHorizontal: 30, marginTop: 20 }}
        >
          <Text style={[styles.congratsDescription1, Typography.HeadingSmall]}>
            {LanguageTranslation("ACTION_COMPLETION_SUBTITLE", language[0])}
          </Text>
        </View>
        <Button
          style={styles.congratsBtn}
          label={LanguageTranslation("ACTION_COMPLETION_BUTTON", language[0])}
          onPress={handleSubmit}
        />
        <Image
          style={styles.congratsImage1}
          resizeMode="contain"
          source={require("../../assets/images/TreeDefault.png")}
        />

      </ScrollView>
    </View>
  );
};
export default DefaultCongratsScreen;
