import { Image, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native-gesture-handler";
import { styles } from "../styles";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import BackIcon from "../../../assets/svg/BackIconBeta.svg";
import ProgressBar from "../../../assets/svg/ProgressBarBeta_2.svg";
import NextIcon from '../../../assets/svg/NextIcon.svg'
interface Props {
  navigation: any;
}
const YesForkScreen_1: React.FC<Props> = ({ navigation }) => {
  const language = useRecoilValue(LanguageData);

  return (
    <View style={styles.main_container_fork}>
      <View style={{ marginTop: "10%", flexDirection: "row" }}>
        <View>
          <TouchableOpacity
            style={styles.back_button_touch}
            onPress={() => navigation.goBack()}
          >
            <BackIcon />
          </TouchableOpacity>
        </View>
        <View style={styles.progrssBar}>
          <ProgressBar width={"94%"} />
        </View>
      </View>
      <View style={{ paddingVertical: 20 }}>
        <Image
          style={styles.ForkImage}
          source={require("../../../assets/images/Fork_Image2.png")}
        />
      </View>
      <View style={{ flex: 1}}>
        <Text style={[styles.list_text, styles.main_text]}>
          {LanguageTranslation("ONBOARDING_YES_1_HEADER", language)}
        </Text>
        <Text numberOfLines={4} style={[styles.fork_body, styles.main_text]}>
          {LanguageTranslation("ONBOARDING_YES_1_BODY", language)}
        </Text>
      </View>
      <View style={{flex:1}}>
        <View style={styles.Next_button}>
            <TouchableOpacity style={styles.next_Icon}   onPress={()=>{navigation.navigate("YesForkScreen_2")}}>
            <NextIcon/>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default YesForkScreen_1;