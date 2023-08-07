import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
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
interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
  customstyle: any;
  actionSelected: any;
  route: any;
  meTabClick:any;
  viewall:any;
}
const DefaultUserModal: React.FC<Props> = ({
  isVisible,
  hide,
  navigation,
  customstyle,
  actionSelected,
  route,
  meTabClick,
  viewall,
}) => {
  const [anonymousUser, setanonymousUser] = useState<any>();
  const language = useRecoilValue(LanguageData);
  const { Segment } = useSegment();
  const [AfterAuthData, setAfterAuthData] = useRecoilState(afterAuthDataState);
  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);
  const handleNavigate = async () => {
    global.onBoardingNotification = true;
    analytics.track("sign_up_modal_create_account_tapped", {
      previous_screen: global.modal_previous_screen,
    });
    // Segment?.cio?.track(UserInfo, {
    //   name: 'sign_up_modal_create_account_tapped', data: {
    //     previous_screen:previoustab
    //   }
    // });
    await AsyncStorage.removeItem("USER_INFO");
    await AsyncStorage.removeItem(ACCESS_TOKEN);
    handleAfterAuthData();
    navigation.replace("SignUpSocialScreen");
  };
  const handleAfterAuthData = () => {
    if(meTabClick===true){
      setAfterAuthData({
        orgId:"",
        actionId:"",
        trackId:"",
        screenName:"MyDashboard"
      })
    }
    else{
      if(viewall===true){
        setAfterAuthData({
          orgId:"",
          actionId:"",
          trackId:"",
          screenName:"PathDiscoverScreen",
        })
      }
      else{
        if (global.navigation_tap === "LocalPartners") {
          setAfterAuthData({
            orgId: route?.params?.param?.ownerId|| route?.params?.org_Id,
            actionId: "",
            trackId: route?.params?.trackId || route?.params?.param?.id,
            screenName: "LocalPartners",
          });
        } else if (global.navigation_tap === "ActionFirstScreen") {
          setAfterAuthData({
            orgId: route?.params?.param?.ownerId,
            actionId: route?.params?.id,
            trackId: route?.params?.trackId || route?.params?.param?.id,
            screenName: "ActionFirstScreen",
          });
        } else if (global.navigation_tap === "HomeScreen") {
          setAfterAuthData({
            orgId: route?.params?.orgId || "",
            actionId: route?.params?.id,
            trackId: route?.params?.trackId || route?.params?.param?.id,
            screenName: "HomeScreen",
          });
        }
      }
      
    }
  };

  const handlesubmit = async () => {
    global.onBoardingNotification = true;
    await AsyncStorage.removeItem("USER_INFO");
    await AsyncStorage.removeItem(ACCESS_TOKEN);
    handleAfterAuthData();
    navigation.replace("SignIn");
  };

  return (
    <Modal isVisible={isVisible}>
      <View
        style={
          customstyle
            ? customstyle
            : actionSelected
            ? styles.action_container
            : styles.container
        }
      >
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
          onPress={handlesubmit}
          activeOpacity={0.6}
          style={{
            paddingVertical: 15,
          }}
        >
          <View
            style={[
              {
                justifyContent: "center",
                alignItems: "center",
              },
              {
                flexDirection:
                  language?.languageDictionaries?.nodes[0]?.langCode === "en-us"
                    ? "row"
                    : "column",
              },
            ]}
          >
            <View>
              <Text style={styles.loginbutton}>
                {`${LanguageTranslation("LOGIN_POP_UP_SUB_TEXT", language)}  `}
              </Text>
            </View>
            <View style={styles.login_link_AnonymousUser_modal}>
              <Text style={styles.loginbutton}>
                {LanguageTranslation("LOGIN_POP_UP_LOG_IN", language)}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default DefaultUserModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    bottom: 5,
    width: "100%",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  action_container: {
    backgroundColor: Colors.mainlyBlue,
    position: "absolute",
    bottom: 130,
    width: "100%",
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
});
