import Colors from "constants/Colors";
import Typography from "constants/Typography";
import React, { useEffect } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import Button from "components/Button";
import { LanguageTranslation } from "utils/LanguageData";
import { styles } from "./styles";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { FromYouTab, LanguageData, userActionState } from "services/state";
import global from "../../services/global";
interface Props {
  route: any;
  navigation: any;
}

const DefaultCongratsScreen: React.FC<Props> = ({ route, navigation }) => {
  let trackId: any, orgId: any;
  if (route?.params) {
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  const fromYouTab = useRecoilValue(FromYouTab);
  const setUserAction = useSetRecoilState(userActionState);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const language = useRecoilState(LanguageData);

  const handleSubmit = () => {
    if (fromYouTab === true || trackId) {
      setUserAction(true);
      if (fromYouTab === true) {
        navigation.pop();
        setFromYouTab(false);
      } else {
        global.meTabClicked = true;
        if (global.navigation_tap === "HomeScreen") {
          navigation.replace("Root", {
            screen: global.navigation_tap,
          });
        } else if (global.navigation_tap === "LocalPartners" && global.Programsdetail_navigation==="") {
          navigation.navigate(global.navigation_tap);
          global.meTabClicked = true;
        } else if (global.navigation_tap === "ActionFirstScreen") {
          if(global.Programsdetail_navigation==="ProgramsDetail"){
            global.Programsdetail_navigation = "";
            navigation.replace("Root", {
              screen: "Me",
              params: {
                screen: "ProgramsDetail",
                params: {
                  trackId: trackId,
                  ownerId: orgId,
                  trackItem: "",
                },
              },
            });
          }
         else{
          navigation.navigate(global.navigation_tap);
          global.meTabClicked = true;
         }
        } else if (
          global.navigation_tap === "PathDiscoverScreen" ||
          global.Programsdetail_navigation === "ProgramsDetail"
        ) {
          global.Programsdetail_navigation = "";
          navigation.replace("Root", {
            screen: "Me",
            params: {
              screen: "ProgramsDetail",
              params: {
                trackId: trackId,
                ownerId: orgId,
                trackItem: "",
              },
            },
          });
        } else {
          navigation.navigate(global.navigation_tap);
        }
      }
    } else {
      setUserAction(true);
      navigation.navigate("ProgramDiscoveryList");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.warmNeutralGround,
        paddingTop: 10,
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
