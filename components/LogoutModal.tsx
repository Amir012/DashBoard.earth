import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Typography from "constants/Typography";
import Colors from "constants/Colors";
import Modal from "react-native-modal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageTranslation } from "utils/LanguageData";
import { useRecoilValue, useResetRecoilState, useSetRecoilState } from "recoil";
import { LanguageData, LoggedInUserId, BranchParamsList, compostTrackData, compostTrackExist } from "services/state";
import { storageService } from "services/storage";
import { analytics } from "services/analytics";
import { useSegment } from "hooks/useSegment";
import { useApolloClient } from "@apollo/client";
import { CustomerIO } from "customerio-reactnative";
import { IS_LOGGED_IN } from "modules/Auth";
import { useUserSettings } from "context/UserProvider";
import { useNotifications } from "context/NotificationsProvider";
interface Props {
  isVisible: any;
  hide: any;
  navigation: any;
  homeScreen?: any;
  setNotificationModal?: any;
  allow?: any
}
const LogoutModal: React.FC<Props> = ({
  isVisible,
  hide,
  navigation,
  homeScreen,
  setNotificationModal,
  allow
}) => {
  const [anonymousUser, setanonymousUser] = useState<any>();
  const client = useApolloClient();
  const language = useRecoilValue(LanguageData);
  const resetList: any = useResetRecoilState(LoggedInUserId);
  const loggedInUserId = useRecoilValue(LoggedInUserId);
  const BranchParams = useResetRecoilState(BranchParamsList);
  const setCompostTrack = useSetRecoilState(compostTrackExist);
  const setCompostTrackData: any = useSetRecoilState(compostTrackData);
  const { reset } = useUserSettings();
  const { Segment } = useSegment();
  const { deviceToken } = useNotifications();

  useEffect(() => {
    (async () => {
      const userInfo = await AsyncStorage.getItem("USER_INFO");
      setanonymousUser(userInfo);
    })();
  }, [anonymousUser]);
  const handleLogout = async () => {
    if(homeScreen){
      let extra = [
        {
          key: "android.provider.extra.APP_PACKAGE",
          value: "com.dbe.dashboardearth.v2",
        },
      ];
      allow();
      setNotificationModal(false);
      await Linking.sendIntent(
        "android.settings.APP_NOTIFICATION_SETTINGS",
        extra
      )
      return;
    }
    analytics.track("logout", { "logged in": false });
    if (loggedInUserId) {
      Segment?.cio?.track(loggedInUserId, {
        name: "logout",
        data: { "logged in": false },
      });
    }
    CustomerIO?.clearIdentify();
    try{
      if(!__DEV__){
        if (deviceToken && deviceToken !== "" && loggedInUserId) {
          Segment?.cio?.deleteDevice(loggedInUserId, deviceToken);
        }
      }
    }
    catch(error){}
    AsyncStorage.removeItem("pagination");
    AsyncStorage.removeItem("ADDRESS");
    AsyncStorage.removeItem('currentDateForTransit');
    AsyncStorage.removeItem('currentDateForCompost');
    AsyncStorage.removeItem('currentDate');
    setCompostTrack(false);
    setCompostTrackData(null)
    reset();
    storageService.removeUserId();
    storageService.removeUserNeighborhood();
    storageService.removeAccessToken().then(() => {
      client.writeQuery({
        query: IS_LOGGED_IN,
        data: {
          isLoggedIn: false,
        },
      });
      client.resetStore();
      resetList();
      BranchParams();
      // Bounds();
      analytics.reset();
      
      navigation.reset({
        index: 0,
        routes: [{ name: "Loading" }],
      });
    });
  };
  return (
    <Modal animationIn={homeScreen ? 'fadeIn': 'bounceInUp'} animationOut={homeScreen ? 'fadeOut': 'bounceOutDown'} isVisible={isVisible}>
      <View style={styles.container}>
        
        {homeScreen ? 
        <Text style={styles.title}>
        {LanguageTranslation("ANDROID_FIRST_NOTIFICATION_PROMPT_TITLE", language)||"Notification Alert!"}
        </Text>
        :
        <Text style={styles.title}>
        {LanguageTranslation("LOGOUT_HEADER", language)||"Are you sure you want to logout?"}
        </Text>}

        
        {homeScreen ? 
             <Text style={styles.buttonTitle}>
             {LanguageTranslation("ANDROID_FIRST_NOTIFICATION_PROMPT_SUB_TITLE", language)||"Allow Dashboard.Earth to send you notifications?"}
             </Text>:
           <Text style={styles.buttonTitle}>
        {LanguageTranslation("LOGOUT_SUBHEADER", language)||"You’ll have to log back in to access your actions, paths, and track your climate action."}
        </Text>}
        <View
          style={[
            {
              // justifyContent: "center",
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "space-around",
              flex: 1,
              height: 50,
              borderTopWidth: 1.07,
              borderTopColor: Colors.lightGround400,
            },
          ]}
        >
          <TouchableOpacity style={styles.cancelButton} onPress={hide}>
            {homeScreen ? 
             <Text style={styles.loginbutton}>
             {`${LanguageTranslation("ANDROID_FIRST_NOTIFICATION_PROMPT_DISAGREE", language)||"Don't allow"}`}
           </Text>:
            <Text style={styles.loginbutton}>
            {`${LanguageTranslation("CANCEL_LOGOUT", language)||"Cancel"}`}
          </Text>}
          </TouchableOpacity>
          <TouchableOpacity style={styles.login_link_AnonymousUser_modal} onPress={()=>handleLogout()}>
            {homeScreen ? 
             <Text style={styles.logoutbutton}>
             {LanguageTranslation("ANDROID_FIRST_NOTIFICATION_PROMPT_AGREE", language)||"Allow"}
           </Text>:
            <Text style={styles.logoutbutton}>
              {LanguageTranslation("LOGOUT", language)||"Logout"}
            </Text>}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default LogoutModal;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.waterGreen,
    position: "absolute",
    top: "35%",
    width: "80%",
    alignSelf: "center",
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    ...Typography.Notifications,
    textAlign: "center",
    paddingHorizontal: 15,
    paddingTop: 15,
    marginHorizontal: 20,
  },
  buttonTitle: {
    ...Typography.TagsText,
    textAlign: "center",
    paddingHorizontal: 38,
    paddingVertical: 15,
  },
  cancelButton: {
    flex: 1,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  loginbutton: {
    ...Typography.ActionExplore,
    color: Colors.primaryGround900,
  },
  logoutbutton: {
    ...Typography.Bodybold,
    color: Colors.primaryGround900,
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
