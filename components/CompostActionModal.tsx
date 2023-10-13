import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  Pressable,
} from "react-native";
import React from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import MarkDown from "components/MarkDown";
import Plant from "../assets/svg/PottedPlant.svg";
interface Props {
  isVisible: any;
  hide: any;
  onButtonPress: any;
  data:any;
}
const CompostActionModal: React.FC<Props> = ({
  isVisible,
  hide,
  onButtonPress,
  data
}) => {
  const language = useRecoilValue(LanguageData);
  console.log(data?.richDescription,"aaa")
  return (
    <Modal
      hasBackdrop={false}
      isVisible={isVisible}
      onBackdropPress={hide}
      style={styles.modal_container}
    >
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable style={styles.sub_container} onPress={onButtonPress}></Pressable>
          {data?.richDescription  ?
          <MarkDown description={data?.richDescription}/>:
          <>
          <Text style={styles.title}>How did we get this number?</Text>
          <Text style={styles.textHeading}>
            {
              "The average American throws out 6lbs of food scraps per week.\n\nIf you’ve generally separated your food scraps every day this week, you’ve helped divert those 6 lbs of food scraps from going to the LA County landfill."
            }
          </Text>
          <Text style={[styles.title, { marginTop: 32 }]}>
            Why do we use averages?
          </Text>
          <Text style={[styles.textHeading, { paddingBottom: 20 }]}>
            {
              "We’re starting with averages to help make it easier to build a habit around tracking. In the future we may explore adding ways to track your impact more precisely."
            }
          </Text></>}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default CompostActionModal;

const styles = StyleSheet.create({
  modal_container: {
    justifyContent: "flex-end",
    margin: 0,
    backgroundColor: "#41414133",
  },
  container: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 30,
    height: "50%",
  },
  sub_container: {
    height: 3,
    width: 40,
    borderRadius: 94,
    backgroundColor: Colors.border_color_1,
    marginBottom: 50,
    alignSelf: "center",
    marginTop:10,
  },
  textHeading: {
    ...Typography.giloryMed_16_line22,
    color: Colors.primaryGround900,
  },
  title: {
    color: Colors.primaryGround900,
    ...Typography.giloryBold_20_line26,
    marginBottom: 10,
  },
});
