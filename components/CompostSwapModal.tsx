import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";

interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
  FirstModal?: any;
  setCompostSwapModal?: any;
  allow?: any;
  setCompostModal2?:any;
}
const LogoutCompostModal: React.FC<Props> = ({
  isVisible,
  hide,
  navigation,
  FirstModal,
  setCompostSwapModal,
  setCompostModal2,
  allow,
}) => {
  const [anonymousUser, setanonymousUser] = useState<any>();
  const language = useRecoilValue(LanguageData);
  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);
  const handleLogout = async () => {
    allow();
  };
  return (
    <Modal
      animationIn={FirstModal ? "fadeIn" : "bounceInUp"}
      animationOut={FirstModal ? "fadeOut" : "bounceOutDown"}
      isVisible={isVisible}
    >
      <View style={styles.container}>
        {FirstModal ? (
          <Text style={styles.title}>
            {LanguageTranslation("SWITCH_TO_MVP_POPUP_HEADER", language)}
          </Text>
        ) : (
          <Text style={styles.Modal_title}>
            {LanguageTranslation(
              "SWITCH_TO_MVP_POPUP_CONFIRMATION_HEADER",
              language
            )}
          </Text>
        )}

        {FirstModal ? (
          <Text style={styles.buttonTitle}>
            {LanguageTranslation("SWITCH_TO_MVP_POPUP_BODY", language)}
          </Text>
        ) : (
          <Text style={styles.Modal_buttonTitle}>
            {LanguageTranslation(
              "SWITCH_TO_MVP_POPUP_CONFIRMATION_BODY",
              language
            )}
          </Text>
        )}
        <View
          style={styles.sub_container}
        >
          <TouchableOpacity style={styles.cancelButton} onPress={hide}>
            {FirstModal ? (
              <Text style={styles.loginbutton}>
                {`${LanguageTranslation(
                  "SWITCH_TO_MVP_POPUP_CANCEL",
                  language
                )}`}
              </Text>
            ) : (
              <Text style={styles.loginbutton}>
                {`${
                  LanguageTranslation("SWITCH_TO_MVP_POPUP_CONFIRMATION_CANCEL", language)
                }`}
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.login_link_AnonymousUser_modal}
            onPress={() => handleLogout()}
          >
            {FirstModal ? (
              <Text style={styles.logoutbutton}>
                {LanguageTranslation("SWITCH_TO_MVP_POPUP_CONTINUE", language)}
              </Text>
            ) : (
              <Text style={styles.logoutbutton}>
                {LanguageTranslation("SWITCH_TO_MVP_POPUP_CONFIRMATION_CONTINUE", language)}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutCompostModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.compostModal,
    position: "absolute",
    top: "35%",
    width: "87%",
    alignSelf: "center",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    color:Colors.black,
    ...Typography.compost_modal_title,
    textAlign: "center",
    paddingHorizontal: 15,
    paddingTop: 15,
    marginHorizontal: 20,
  },
  Modal_title: {
    ...Typography.compost_modal_title,
    textAlign: "center",
    paddingTop: 15,
    paddingHorizontal:20,
    color:Colors.black,
  },
  buttonTitle: {
    ...Typography.compost_Text,
    textAlign: "center",
    alignSelf:'center',
    width:"75%",
    paddingVertical: 16,
    color:Colors.black,
  },
  Modal_buttonTitle:{
    ...Typography.compost_Text,
    textAlign: "center",
    alignSelf:'center',
    // paddingHorizontal: 26,
    width:"80%",
    paddingVertical: 14,
    color:Colors.black,
  },
  sub_container:{
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-around",
    flex: 1,
    height: 50,
    borderTopWidth: 1.07,
    borderTopColor: Colors.lightGround400,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  loginbutton: {
    ...Typography.compost_heading_2,
    color: Colors.CompostModalButton,
  },
  logoutbutton: {
    ...Typography.compost_modal_title,
    color: Colors.CompostModalButton,
  },
  login_link_AnonymousUser_modal: {
    height: 50,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderStartWidth: 1.07,
    borderStartColor: Colors.lightGround400,
  },
});
