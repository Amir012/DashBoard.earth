import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React, { useEffect, useState } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilState, useRecoilValue } from "recoil";
import { LanguageData, afterAuthDataState } from "services/state";
import { ACCESS_TOKEN } from "services/storage";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import global from "../services/global";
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
          style={{ height: 216, width: 216 }}
          source={require("../assets/images/CompostImpact.png")}
        />
        <Text style={{ ...Typography.Nice_work }}>
          {LanguageTranslation("REWARDS_SHEET_HEADER", language)}
        </Text>
        <View style={styles.spout_view}>
          <Plant />
          <Text>
            {LanguageTranslation("REWARDS_SHEET_POINT_EARNED", language)}
          </Text>
        </View>
        <Text style={styles.text}>{LanguageTranslation("REWARDS_SHEET_BODY",language)}</Text>
        <TouchableOpacity style={styles.button_view}>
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
    // bottom: 1,
    // height: "85%",
    width: "100%",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  action_container: {
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    // bottom: "1%",
    // width: "100%",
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
  text:{textAlign:'center',width:"90%",marginTop:15,...Typography.gilroy_medium,paddingVertical:"5%"},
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
  modal_button:{color:Colors.white,...Typography.Actiontitles}
});
