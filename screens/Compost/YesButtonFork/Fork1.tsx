import { Image, ScrollView, Text, View } from "react-native";
import React from "react";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData, LoggedInUserId } from "services/state";
import { analyticsService } from "services/analytics";
import CustomHeader, { Progress } from "../Component/HeaderComponent";
import { PrimaryButton } from "screens/OnboardingScreens/components/PrimaryButton";
import { SafeAreaView } from "react-native-safe-area-context";
interface Props {
  navigation: any;
  route: any;
}
const YesForkScreen_1: React.FC<Props> = ({ navigation, route }) => {
  const language = useRecoilValue(LanguageData);
  const loggedInUserId = useRecoilValue(LoggedInUserId);

  const data = route?.params?.data;

  const handleNext = () => {
    if (data === "yes") {
      analyticsService.track({
        event: "MVP_yes_flow_arrow_1_clicked",
        userId: loggedInUserId,
      });
    } else {
      analyticsService.track({
        event: "MVP_no_flow_arrow_1_clicked",
        userId: loggedInUserId,
      });
    }
    navigation.navigate("YesForkScreen_2", { data: data });
  };

  return (
    <SafeAreaView style={[styles.main_conatiner_Fork_1]}>
      <CustomHeader
        onBackPress={() => {
          navigation.goBack();
        }}
        headerProgress={Progress.firstStep}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ paddingHorizontal: 20 }}
      >
        <View style={styles.text_main_container}>
          <Image
            style={styles.ForkImage}
            resizeMode={"stretch"}
            source={require("../../../assets/images/Fork_Image2.png")}
          />
        </View>
        <View style={{ flex: 1, marginTop: 10 }}>
          <Text style={[styles.list_text_fork_1, styles.main_text]}>
            {data === "yes"
              ? LanguageTranslation("ONBOARDING_YES_1_HEADER", language)
              : LanguageTranslation("ONBOARDING_NO_1_HEADER", language)}
          </Text>
          <Text style={[styles.fork_body_main, styles.main_text]}>
            {data === "yes"
              ? LanguageTranslation("ONBOARDING_YES_1_BODY", language)
              : LanguageTranslation("ONBOARDING_NO_1_BODY", language)}
          </Text>
        </View>
        <View style={styles.Button_conatiner}></View>
      
      </ScrollView>
      <PrimaryButton svg={true} onPress={handleNext} />
    </SafeAreaView>
  );
};

export default YesForkScreen_1;
