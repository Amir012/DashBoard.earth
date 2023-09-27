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
      <View
        style={{
          backgroundColor: "white",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          minHeight: "65%",
          alignItems: "center",
          paddingTop:"3%",
          padding: 16,
        }}
      >
        <Image
          style={{ height: 170, width: 160,marginBottom:20 }}
          source={require("../assets/images/eco-recycle_360.gif")}
          resizeMode={"contain"}
        />
        <Text style={{ ...Typography.Nice_work,color:Colors.primaryGround900 }}>
          {LanguageTranslation("REWARDS_SHEET_HEADER", language)}
        </Text>
        <View style={styles.spout_view}>
          <Plant />
          <Text style={styles.sprout_text}>
            {LanguageTranslation("REWARDS_SHEET_POINT_EARNED", language)}
          </Text>
        </View>
        <Text style={styles.text}>{LanguageTranslation("REWARDS_SHEET_BODY",language)}</Text>
        <TouchableOpacity style={styles.button_view} onPress={()=>{onButtonPress(true);}}>
          <Text style={styles.modal_button}>{LanguageTranslation("REWARDS_SHEET_CTA",language)}</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default CompostImpactModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    position: "absolute",
    width: "100%",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  action_container: {
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    display: "flex",
    alignSelf: "center",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  ActionClose: { alignSelf: "flex-end", marginTop: 8 },
  Cross: {
    paddingHorizontal: 20,
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.text,
  },
  title: {
    color: Colors.warmNeutralGround,
    ...Typography.Notifications,
    textAlign: "center",
    paddingHorizontal: 15,
    marginHorizontal: 20,
  },
  getstartedButton: {
    backgroundColor: Colors.lightGreen,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    height: 44,
    borderRadius: 30,
    marginTop: 20,
  },
  buttonTitle: {
    ...Typography.ButtonCopy,
    color: Colors.primaryGround900,
  },
  loginbutton: {
    textAlign: "center",
    ...Typography.MeTabModal,
    color: Colors.warmNeutralGround,
  },
  login_link_AnonymousUser_modal: {
    borderBottomWidth: 1,
    paddingBottom: 1,
    borderBottomColor: Colors.warmNaturalType,
  },
  text:{textAlign:'center',width:"90%",marginTop:15,...Typography.gilroy_medium,paddingVertical:"5%",color:Colors.primaryGround900},
  spout_view: {
    marginTop:"5%",
    flexDirection: "row",
    width: 114,
    height: 34,
    borderWidth: 1.24,
    borderRadius: 100,
    justifyContent: "center",
    borderColor: "#EEEFEF",
    alignItems: "center",
  },
  button_view:{justifyContent:'center',width:"90%",marginTop:"5%",...Typography.gilroy_medium,backgroundColor:Colors.primaryGround900,height:56,borderRadius:100,alignItems:'center'},
  modal_button:{color:Colors.white,...Typography.Actiontitles},
  sprout_text:{
    ...Typography.sprout_Text,
    color:Colors.primaryGround900,  
    marginLeft:6
  }
});
