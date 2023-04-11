import React, { useCallback } from "react";
import { ScrollView, View, Image,Text } from "react-native";
import Header from "components/Header";
import Button from "components/Button";
import Colors from "constants/Colors";
import { images } from "assets/images";
import Markdown from "react-native-markdown-display";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  FromYouTab,
  LanguageData,
  userActionState,
} from "../../services/state";
import Screen from "components/Screen";
import { GreatJobOverlayMdStyles, styles } from "./styles";
import { LanguageTranslation } from "utils/LanguageData";
import global from "services/global";
interface Props {
  route: any;
  navigation: any;
}

const GreatJobOverlay: React.FC<Props> = ({ navigation, route }) => {
  const setUserAction = useSetRecoilState(userActionState);
  const setFromYouTab = useSetRecoilState(FromYouTab);
  const language = useRecoilValue(LanguageData);
  const fromYouTab = useRecoilValue(FromYouTab);
  let data, trackId: any, orgId: any;
  if (route?.params) {
    data = route?.params?.actionData;
    trackId = route?.params?.trackId;
    orgId = route?.params?.orgId;
  }

  const handleGetStarted = useCallback(() => {
    if (trackId || fromYouTab) {
      setUserAction(true);
      if (fromYouTab) {
        navigation.goBack();
        setFromYouTab(false);
      } else {
        global.meTabClicked = true;
        if(global.navigation_tap==="HomeScreen" ){
        navigation.replace("Root", {
          screen: global.navigation_tap,
        });
      }
      else if(global.navigation_tap==="PathDiscoverScreen"||global.Programsdetail_navigation==="ProgramsDetail"){
        global.Programsdetail_navigation="";
        navigation.replace("Root", {
          screen: LanguageTranslation("NAVBAR_ME_BUTTON", language) || "Me",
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
      else if(global.navigation_tap==="LocalPartners"){
        navigation.navigate(global.navigation_tap)
        global.meTabClicked=true;
      }
      else if(global.navigation_tap==="ActionFirstScreen"){
        navigation.navigate(global.navigation_tap)
        global.meTabClicked=true;
      }
      else{
        navigation.navigate(global.navigation_tap)
      } 
  }  
    } else {
      setUserAction(true);
      navigation.navigate("ProgramDiscoveryList");
    }
  }, []);

  return (
    // <Screen style={styles.greatJobOverlayBackground}>
    //   <ScrollView
    //     showsVerticalScrollIndicator={false}
    //     alwaysBounceVertical={false}
    //     contentContainerStyle={styles.greatJobOverlayContainer}
    //   >
    //     {/* <Header
    //       title={LanguageTranslation("ACTION_COMPLETION_TITLE", language)}
    //       containerStyle={styles.greatJobOverlayHeader}
    //       titleStyle={styles.greatJobOverlayHeaderTitle}
    //     />
    //     <View style={styles.greatJobOverlayContent}>
    //       <Image style={{width:'100%',height:350,resizeMode:'cover',}} source={images.graetJob} />
    //       <Markdown style={GreatJobOverlayMdStyles}>
    //         {data?.localeStrings?.completionRichText ||
    //           `1.Making LA seven degrees cooler
    //         \n2.Securing a safe and abundant local water supply
    //         \n3.Safeguarding LA’s status as a biodiversity hotspot
    //         \n4.Diverting 95% of all landfill waste`}
    //       </Markdown>
    //       <View style={styles.greatJobOverlayBottomContent}>
    //         <Button
    //           labelStyle={{ textTransform: "none" }}
    //           style={{ backgroundColor: Colors.lightGreen }}
    //           label={LanguageTranslation("TAKE_ANOTHER_ACTION", language)}
    //           onPress={handleGetStarted}
    //         />
    //       </View>
    //     </View> */}
    //      <Image style={{width:'100%',height:350,resizeMode:'cover',}} source={images.graetJob} />
    //   </ScrollView>
    // </Screen>

    <ScrollView style={styles.greatJobOverlayBackground}>
      <View style={styles.greatJobOverlay}>
        <Text style={styles.greatJobOverlayHeaderTitle}>
          {LanguageTranslation("COMPLETED_ACTION_SCREEN_TITLE", language)}
        </Text>
        <Text style={styles.did_You_Know}>
          {LanguageTranslation("ACTION_COMPLETION_TITLE", language)}
        </Text>
        <Markdown style={GreatJobOverlayMdStyles}>
          {data?.localeStrings?.completionRichText ||
            `1.Making LA seven degrees cooler
            \n2.Securing a safe and abundant local water supply
            \n3.Safeguarding LA’s status as a biodiversity hotspot
            \n4.Diverting 95% of all landfill waste`}
        </Markdown>
        <View style={styles.greatJobOverlayBottomContent}>
          <Button
            labelStyle={{ textTransform: "none" }}
            style={{ backgroundColor: Colors.lightGreen }}
            label={LanguageTranslation(
              "COMPLETED_ACTION_SCREEN_BUTTON",
              language
            )}
            onPress={handleGetStarted}
          />
        </View>
      </View>
      <Image style={styles.Overlay_Image} source={images.graetJob} />
    </ScrollView>
  );
};

export default GreatJobOverlay;
