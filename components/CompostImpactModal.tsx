import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import { LanguageTranslation } from "utils/LanguageData";
import {  useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

import Plant from "../assets/svg/PottedPlant.svg";
interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
  customstyle: any;
  actionSelected: any;
  route: any;
  meTabClick: any;
  viewall: any;
  onButtonPress:any;
}
const CompostImpactModal: React.FC<Props> = ({
  isVisible,
  hide,
  navigation,
  customstyle,
  actionSelected,
  route,
  meTabClick,
  viewall,
  onButtonPress
}) => {
  const language = useRecoilValue(LanguageData);

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={hide}
      style={{ justifyContent: "flex-end", margin: 0 }}
    >
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={require("../assets/images/eco-recycle_360.gif")}
          resizeMode={"contain"}
        />
        <Text style={styles.textHeading}>
          {LanguageTranslation("REWARDS_SHEET_HEADER", language)}
        </Text>
        <View style={styles.spout_view}>
          <Plant />
          <Text style={styles.sprout_text}>
            {LanguageTranslation("REWARDS_SHEET_POINT_EARNED", language)}
          </Text>
        </View>
        <Text style={styles.text}>{LanguageTranslation("REWARDS_SHEET_BODY",language)}</Text>
        <TouchableOpacity style={styles.button_view} onPress={()=> onButtonPress(true)}>
          <Text style={styles.modal_button}>{LanguageTranslation("REWARDS_SHEET_CTA",language)}</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default CompostImpactModal;

const styles = StyleSheet.create({
  container:{
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: "center",
    paddingTop:"5%",
    padding: 16,
  },
  image:{
    height: 170,
    width: 160,
    marginBottom:20 
  },
  textHeading:{ 
    ...Typography.Nice_work,
    color:Colors.primaryGround900 
  },
  title: {
    color: Colors.warmNeutralGround,
    ...Typography.Notifications,
    textAlign: "center",
    paddingHorizontal: 15,
    marginHorizontal: 20,
  },
  text:{
    textAlign:'center',
    marginBottom: '32%',
    marginTop: '9%',
    width:"90%",
    ...Typography.gilroy_medium,
    color:Colors.primaryGround900
  },
  spout_view: {
    marginTop:"3%",
    flexDirection: "row",
    width: 114,
    height: 34,
    borderWidth: 1.24,
    borderRadius: 100,
    justifyContent: "center",
    borderColor: "#EEEFEF",
    alignItems: "center",
  },
  button_view:{
    justifyContent:'center',
    position:'absolute',
    bottom: "8%",
    width:"90%",
    ...Typography.gilroy_medium,
    backgroundColor:Colors.primaryGround900,
    height:56,
    borderRadius:100,
    alignItems:'center'
  },
  modal_button:{
    color:Colors.white,
    ...Typography.Actiontitles
  },
  sprout_text:{
    ...Typography.sprout_Text,
    color:Colors.primaryGround900,  
    marginLeft:6
  }
});
