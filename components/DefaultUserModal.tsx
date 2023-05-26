import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import { LanguageTranslation } from "utils/LanguageData";
import { LanguageData } from "services/state";
import { useApolloClient, useLazyQuery, useQuery } from "@apollo/client";
import { GET_LANGUAGE_VARIABLES } from "modules/Actions";
import { useRecoilValue, useSetRecoilState } from "recoil";
import AsyncStorage from "@react-native-async-storage/async-storage";
interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
}
const DefaultUserModal: React.FC<Props> = ({ isVisible, hide, navigation }) => {
  const [anonymousUser, setanonymousUser] = useState<any>();
  const language = useRecoilValue(LanguageData);
  const setLanguageData = useSetRecoilState(LanguageData);

  const [userLanguage, { data: languageData, loading: languageLoading }] =
    useLazyQuery(GET_LANGUAGE_VARIABLES, {
      fetchPolicy: "network-only",
    });
  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);

  useEffect(() => {
    if (LanguageData && !languageLoading) {
      setLanguageData(LanguageData);
    }
  }, [languageData, languageLoading]);

  const handleNavigate = async () => {
    await AsyncStorage.removeItem("USER_INFO");
    navigation.replace("SignUpSocialScreen");
  };

  return (
    <View>
      <Modal isVisible={isVisible}>
        <View style={styles.container}>
          <TouchableOpacity onPress={hide} style={styles.ActionClose}>
            <Text style={styles.Cross}>X</Text>
          </TouchableOpacity>
          <Text style={styles.title}>
            {LanguageTranslation("LOGIN_POP_UP_TITLE", language)}
          </Text>
          <TouchableOpacity
            onPress={handleNavigate}
            activeOpacity={0.6}
            style={styles.getstartedButton}
          >
            <Text style={styles.buttonTitle}>
              {LanguageTranslation("LOGIN_POP_UP_CTA", language)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => alert("1")}
            activeOpacity={0.6}
            style={{ marginTop: 15 }}
          >
            <Text style={styles.loginbutton}>
              {LanguageTranslation("LOGIN_POP_UP_SUB_TEXT", language)}
              <Text style={{ textDecorationLine: "underline" }}>
                {LanguageTranslation("LOGIN_POP_UP_LOG_IN", language)}
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default DefaultUserModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    bottom: 50,
    width: "100%",
    height: 216,
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  ActionClose: { alignSelf: "flex-end", margin: 15 },
  Cross: {
    paddingHorizontal: 15,
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.text,
  },
  title: {
    color: Colors.warmNeutralGround,
    ...Typography.Notifications,
    textAlign: "center",
  },
  getstartedButton: {
    backgroundColor: Colors.lightGreen,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    height: 50,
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
});
