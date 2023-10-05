import { Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Modal from "react-native-modal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue } from "recoil";
import { LanguageData } from "services/state";
import { styles } from "./styles";
interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
  FirstModal?: any;
  setCompostSwapModal?: any;
  allow?: any;
  CompostSwap?: any;
  title?:any;
  text?:any;
  Cancel?:any;
  Continue?:any;
  setCompostModal2?: any;
}
const LogoutCompostModal: React.FC<Props> = ({
  isVisible,
  hide,
  title,
  text,
  Cancel,
  Continue,
  navigation,
  FirstModal,
  CompostSwap,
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
              {LanguageTranslation(title, language)}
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
              {LanguageTranslation(text, language)}
            </Text>
        ) : (
          <Text style={styles.Modal_buttonTitle}>
            {LanguageTranslation(
              "SWITCH_TO_MVP_POPUP_CONFIRMATION_BODY",
              language
            )}
          </Text>
        )}
        <View style={styles.sub_container}>
          <TouchableOpacity style={styles.cancelButton} onPress={hide}>
            {FirstModal ? (
                <Text style={styles.loginbutton}>
                {`${LanguageTranslation(Cancel
                 ,
                  language
                )}`}
              </Text>
            ) : (
              <Text style={styles.loginbutton}>
                {`${LanguageTranslation(
                  "SWITCH_TO_MVP_POPUP_CONFIRMATION_CANCEL",
                  language
                )}`}
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.login_link_AnonymousUser_modal}
            onPress={() => handleLogout()}
          >
            {FirstModal ? (
                <Text style={styles.logoutbutton}>
                {LanguageTranslation(Continue, language)}
              </Text>
            ) : (
              <Text style={styles.logoutbutton}>
                {LanguageTranslation(
                  "SWITCH_TO_MVP_POPUP_CONFIRMATION_CONTINUE",
                  language
                )}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutCompostModal;
